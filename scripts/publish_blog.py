"""Validate and publish a supplied ZeGenX article to GitHub."""

import argparse
import base64
import json
import os
import re
import sys
import unicodedata
from datetime import date
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import HTTPRedirectHandler, Request, build_opener


ARTICLES = "src/data/generatedArticles.json"
LEGACY_ARTICLES = "src/data/articles.js"
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
LEGACY_SLUG = re.compile(r"""^\s*slug\s*:\s*(['"])([^'"\r\n]+)\1\s*,""", re.M)
IMAGE_PATH = re.compile(r"/blogs/[a-zA-Z0-9][a-zA-Z0-9_-]*\.(?:png|jpe?g|webp|gif|avif)", re.I)
MAX_IMAGE_BYTES = 10 * 1024 * 1024
SETTINGS = ("GITHUB_OWNER", "GITHUB_REPO", "GITHUB_BRANCH", "GITHUB_TOKEN")


class PublishError(Exception):
    pass


def parse_json(text, label):
    def invalid_constant(value):
        raise PublishError(f"{label}: JSON does not permit {value}.")

    def unique_keys(pairs):
        result = dict(pairs)
        if len(result) != len(pairs):
            raise PublishError(f"{label}: JSON contains a duplicate object key.")
        return result

    try:
        return json.loads(text, parse_constant=invalid_constant, object_pairs_hook=unique_keys)
    except json.JSONDecodeError as exc:
        raise PublishError(f"{label}: {exc.msg} (line {exc.lineno}, column {exc.colno}).") from None


def require_text(obj, fields, label):
    for field in fields.split():
        value = obj.get(field)
        if not isinstance(value, str) or not value.strip():
            raise PublishError(f"{label}.{field} must be a non-empty string.")


def require_list(value, label):
    if not isinstance(value, list) or not value:
        raise PublishError(f"{label} must be a non-empty array.")


def validate_block(block, label):
    if not isinstance(block, dict):
        raise PublishError(f"{label} must be an object.")
    kind = block.get("type")
    if kind in ("h2", "h3", "p", "quote"):
        require_text(block, "text", label)
    elif kind in ("ul", "ol"):
        require_list(block.get("items"), f"{label}.items")
        if any(not isinstance(item, str) or not item.strip() for item in block["items"]):
            raise PublishError(f"{label}.items must contain non-empty strings.")
    elif kind == "faq":
        require_list(block.get("items"), f"{label}.items")
        for index, item in enumerate(block["items"]):
            item_label = f"{label}.items[{index}]"
            if not isinstance(item, dict):
                raise PublishError(f"{item_label} must be an object.")
            require_text(item, "q a", item_label)
    elif kind == "image":
        require_text(block, "src alt", label)
        return image_path(block["src"], f"{label}.src")
    elif kind == "cta":
        require_text(block, "heading text buttonText buttonLink", label)
        link = block["buttonLink"]
        if not re.fullmatch(r"/(?!/)[^\s\\]*", link):
            raise PublishError(f"{label}.buttonLink must be a site-relative path such as /contact.")
    else:
        raise PublishError(f"{label}.type is unsupported. Use h2, h3, p, ul, ol, quote, image, faq or cta.")
    return None


def image_path(value, label):
    if not isinstance(value, str) or not IMAGE_PATH.fullmatch(value):
        raise PublishError(f"{label} must be a /blogs/ image path with a simple raster filename.")
    return f"public{value}"


def validate_article(article, hero_file=None):
    if not isinstance(article, dict):
        raise PublishError("Article JSON must contain one object.")
    article = dict(article)
    require_text(article, "title read excerpt", "article")
    for field in ("tag", "date", "datePublished", "author", "imgAlt"):
        value = article.get(field)
        if value is not None and not isinstance(value, str):
            raise PublishError(f"article.{field} must be text when supplied.")
        if not value or not value.strip():
            article.pop(field, None)
    article.setdefault("author", None)
    if "slug" not in article:
        title = unicodedata.normalize("NFKD", article["title"]).encode("ascii", "ignore").decode()
        article["slug"] = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    slug = article["slug"]
    if not isinstance(slug, str) or not SLUG.fullmatch(slug):
        raise PublishError("article.slug must contain lowercase letters or digits separated by single hyphens.")

    for field in ("datePublished", "dateModified"):
        if field in article:
            value = article[field]
            try:
                if not isinstance(value, str) or date.fromisoformat(value).isoformat() != value:
                    raise ValueError
            except ValueError:
                raise PublishError(f"article.{field} must be a calendar date in YYYY-MM-DD format.") from None
    for field in ("featured", "indexable"):
        if field in article and not isinstance(article[field], bool):
            raise PublishError(f"article.{field} must be a boolean.")
    for field in ("metaTitle", "metaDescription", "category", "authorUrl"):
        if field in article:
            require_text(article, field, "article")
    if "authorType" in article and article["authorType"] not in ("Person", "Organization"):
        raise PublishError("article.authorType must be Person or Organization.")

    require_list(article.get("content"), "article.content")
    references = set()
    for index, block in enumerate(article["content"]):
        reference = validate_block(block, f"article.content[{index}]")
        if reference:
            references.add(reference)

    if hero_file and "img" not in article:
        article["img"] = f"/blogs/{slug}{hero_file.suffix.lower()}"
    if "img" in article:
        article.setdefault("imgAlt", "")
        references.add(image_path(article["img"], "article.img"))
    upload = None
    if hero_file:
        destination = image_path(article["img"], "article.img")
        if image_type(hero_file.suffix) != image_type(Path(destination).suffix):
            raise PublishError("Hero image filename extensions must match the local file type.")
        upload = (destination, read_image(hero_file))
    return article, references, upload


def image_type(suffix):
    return suffix.lower().replace(".jpeg", ".jpg")


def read_image(path):
    try:
        with path.open("rb") as file:
            data = file.read(MAX_IMAGE_BYTES + 1)
    except OSError:
        raise PublishError("Cannot read the supplied hero image file.") from None
    if len(data) > MAX_IMAGE_BYTES:
        raise PublishError("Hero image exceeds 10 MiB.")
    signatures = {
        ".png": data.startswith(b"\x89PNG\r\n\x1a\n"),
        ".jpg": data.startswith(b"\xff\xd8\xff"),
        ".gif": data.startswith((b"GIF87a", b"GIF89a")),
        ".webp": data.startswith(b"RIFF") and data[8:12] == b"WEBP",
        ".avif": data[4:8] == b"ftyp" and data[8:12] in (b"avif", b"avis"),
    }
    if not signatures.get(image_type(path.suffix)):
        raise PublishError("Hero image bytes do not match its supported raster file extension.")
    return data


def serialize(articles):
    try:
        return (json.dumps(articles, indent=2, ensure_ascii=False, allow_nan=False) + "\n").encode("utf-8")
    except (UnicodeError, ValueError):
        raise PublishError("Article data must contain valid UTF-8 text and finite JSON numbers.") from None


def append_article(existing, legacy_source, article):
    articles = parse_json(existing, ARTICLES)
    if not isinstance(articles, list) or any(
        not isinstance(entry, dict) or not isinstance(entry.get("slug"), str) for entry in articles
    ):
        raise PublishError(f"{ARTICLES} must be an array of article objects with slugs.")
    legacy_slugs = {match[2] for match in LEGACY_SLUG.finditer(legacy_source)}
    if not legacy_slugs:
        raise PublishError(f"Cannot identify existing slugs in {LEGACY_ARTICLES}.")
    if article["slug"] in legacy_slugs or any(entry["slug"] == article["slug"] for entry in articles):
        raise PublishError(f"Article slug already exists: {article['slug']}.")
    return serialize([*articles, article])


def read_settings(path):
    values = {}
    if path.exists():
        for number, line in enumerate(path.read_text(encoding="utf-8-sig").splitlines(), 1):
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            key, separator, value = line.partition("=")
            if not separator:
                raise PublishError(f"Invalid .env setting on line {number}.")
            value = value.strip()
            if len(value) >= 2 and value[0] in "\"'" and value[-1] == value[0]:
                value = value[1:-1]
            values[key.strip()] = value
    settings = {key: os.environ.get(key, values.get(key, "")) for key in SETTINGS}
    missing = [key for key, value in settings.items() if not value]
    if missing:
        raise PublishError(f"Set {', '.join(missing)} in the local .env file or environment.")
    return [settings[key] for key in SETTINGS]


class NoRedirects(HTTPRedirectHandler):
    # Keep the Authorization header on the configured HTTPS API host.
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class GitHub:
    def __init__(self, owner, repo, branch, token):
        self.base = f"https://api.github.com/repos/{quote(owner, safe='')}/{quote(repo, safe='')}"
        self.branch_path = quote(f"heads/{branch}", safe="/")
        self.headers = {
            "Authorization": f"Bearer {token}",
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "ZeGenX-blog-publisher",
        }
        self.opener = build_opener(NoRedirects())

    def request(self, method, path, action, payload=None, allow_missing=False, accept=None):
        headers = self.headers.copy()
        if accept:
            headers["Accept"] = accept
        body = json.dumps(payload).encode() if payload is not None else None
        request = Request(self.base + path, data=body, headers=headers, method=method)
        try:
            with self.opener.open(request, timeout=30) as response:
                data = response.read()
            return data.decode("utf-8") if accept else json.loads(data)
        except HTTPError as exc:
            exc.close()
            if exc.code == 404 and allow_missing:
                return None
            advice = {
                401: "Check the local GitHub token.",
                403: "Check repository access, branch rules and API rate limits.",
                404: "Check the repository, branch and token access. The integration must be on the target branch.",
                409: "Check the target branch for changes before retrying.",
                422: "Check the target branch for changes or rules before retrying.",
                429: "GitHub rate limited this request. Wait before retrying.",
            }
            raise PublishError(f"GitHub could not {action} (HTTP {exc.code}). {advice.get(exc.code, '')}".rstrip()) from None
        except (URLError, TimeoutError, OSError):
            raise PublishError(f"GitHub connection failed while trying to {action}. Check the target branch before retrying.") from None
        except ValueError:
            raise PublishError(f"GitHub returned an invalid response while trying to {action}.") from None

    def content(self, path, head, *, allow_missing=False, raw=False):
        query = urlencode({"ref": head})
        return self.request(
            "GET", f"/contents/{quote(path, safe='/')}?{query}", f"read {path}",
            allow_missing=allow_missing, accept="application/vnd.github.raw+json" if raw else None,
        )

    def publish(self, article, references, upload):
        try:
            return self._publish(article, references, upload)
        except (KeyError, TypeError, IndexError):
            raise PublishError("GitHub returned an unexpected response while publishing.") from None

    def _publish(self, article, references, upload):
        head = self.request("GET", f"/git/ref/{self.branch_path}", "read the target branch")["object"]["sha"]
        existing = self.content(ARTICLES, head, raw=True)
        legacy = self.content(LEGACY_ARTICLES, head, raw=True)
        updated = append_article(existing, legacy, article)
        for reference in sorted(references):
            entry = self.content(reference, head, allow_missing=True)
            if upload and reference == upload[0]:
                if entry is not None:
                    raise PublishError(f"Hero image already exists at {reference}. Reuse it without --hero or choose another name.")
            elif not isinstance(entry, dict) or entry.get("type") != "file":
                raise PublishError(f"Referenced image is missing on the target branch: {reference}.")

        # Read and validate against one commit. Publish the entire change by moving
        # the branch only after both files are in the same new commit.
        base_tree = self.request("GET", f"/git/commits/{head}", "read the target commit")["tree"]["sha"]
        files = [(ARTICLES, updated)]
        if upload:
            files.append(upload)
        tree = []
        for path, data in files:
            blob = self.request("POST", "/git/blobs", f"stage {path}", {
                "content": base64.b64encode(data).decode("ascii"),
                "encoding": "base64",
            })
            tree.append({"path": path, "mode": "100644", "type": "blob", "sha": blob["sha"]})
        new_tree = self.request("POST", "/git/trees", "create the article tree", {
            "base_tree": base_tree, "tree": tree,
        })
        commit = self.request("POST", "/git/commits", "create the article commit", {
            "message": f"Publish article: {article['slug']}",
            "parents": [head],
            "tree": new_tree["sha"],
        })
        self.request("PATCH", f"/git/refs/{self.branch_path}", "update the target branch", {
            "sha": commit["sha"], "force": False,
        })
        return commit["sha"]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("article", type=Path, help="UTF-8 article JSON file")
    parser.add_argument("--hero", type=Path, help="local hero image to upload")
    parser.add_argument("--validate-only", action="store_true", help="validate local inputs without GitHub access")
    args = parser.parse_args()
    try:
        supplied = parse_json(args.article.read_text(encoding="utf-8-sig"), "Article file")
        article, references, upload = validate_article(supplied, args.hero)
        serialize([article])
        if args.validate_only:
            print(f"Local validation passed for {article['slug']}. Branch slugs and image references are checked during publishing.")
            return 0
        owner, repo, branch, token = read_settings(Path(__file__).resolve().parents[1] / ".env")
        sha = GitHub(owner, repo, branch, token).publish(article, references, upload)
        print(f"Published {article['slug']} to {branch}: https://github.com/{owner}/{repo}/commit/{sha}")
        print("GitHub accepted the commit. Check Netlify for the deployment result and open the article at /insights/" + article["slug"])
        return 0
    except PublishError as exc:
        print(f"Error: {exc}", file=sys.stderr)
    except (OSError, UnicodeError):
        print("Error: Cannot read the article or local settings as UTF-8.", file=sys.stderr)
    return 1


if __name__ == "__main__":
    sys.exit(main())
