import base64
import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import Mock
from urllib.error import HTTPError

from publish_blog import (
    ARTICLES, LEGACY_ARTICLES, GitHub, PublishError, append_article, parse_json,
    validate_article,
)


LEGACY_SOURCE = 'export const articles = [{\n  slug: "legacy-slug",\n}];'
HEAD = "current-commit"


def supplied(**changes):
    return {
        "title": "Fixture Café",
        "tag": "Fixture",
        "date": "December 6, 2026",
        "read": "5 min",
        "excerpt": "Fixture",
        "datePublished": "2026-12-06",
        "author": "Fixture",
        "content": [{"type": "p", "text": "  Café\n✓  "}],
        **changes,
    }


class ValidationTests(unittest.TestCase):
    def test_preserves_supplied_text_and_appends_utf8(self):
        original = supplied()
        article, references, upload = validate_article(original)
        output = append_article('[{"slug": "older", "title": "Older"}]', LEGACY_SOURCE, article)
        self.assertIn("Café".encode(), output)
        self.assertEqual(json.loads(output), [
            {"slug": "older", "title": "Older"},
            {**original, "slug": "fixture-cafe"},
        ])
        self.assertFalse(references)
        self.assertIsNone(upload)

    def test_rejects_invalid_json(self):
        for data in ("{", '{"key": true, "key": false}', '{"key": NaN}'):
            with self.subTest(data=data), self.assertRaises(PublishError):
                parse_json(data, "Article")

    def test_rejects_invalid_metadata_and_blocks(self):
        invalid = [
            ({"slug": "../invalid"}, "article.slug"),
            ({"author": 3}, "article.author"),
            ({"datePublished": "2026-02-30"}, "article.datePublished"),
            ({"indexable": "true"}, "article.indexable"),
            ({"content": []}, "article.content"),
            ({"content": [{"type": "video"}]}, "unsupported"),
            ({"content": [{"type": "ul", "items": [False]}]}, "non-empty strings"),
            ({"content": [{"type": "faq", "items": [{"q": "Fixture"}]}]}, "items.*a"),
            ({"content": [{"type": "image", "src": "/blogs/../hero.webp", "alt": "Fixture"}]}, "filename"),
            ({"content": [{"type": "cta", "heading": "Fixture", "text": "Fixture",
                           "buttonText": "Fixture", "buttonLink": "//example.org"}]}, "site-relative"),
            ({"img": "/blogs/hero.webp", "imgAlt": 3}, "imgAlt"),
        ]
        for changes, message in invalid:
            with self.subTest(changes=changes), self.assertRaisesRegex(PublishError, message):
                validate_article(supplied(**changes))

    def test_validates_hero_signature_and_derives_destination(self):
        with TemporaryDirectory() as directory:
            hero = Path(directory) / "image.png"
            hero.write_bytes(base64.b64decode(
                "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWZkAAAAASUVORK5CYII="
            ))
            article, references, upload = validate_article(supplied(imgAlt="Fixture"), hero)
            self.assertEqual(article["img"], "/blogs/fixture-cafe.png")
            self.assertEqual(references, {"public/blogs/fixture-cafe.png"})
            self.assertEqual(upload, ("public/blogs/fixture-cafe.png", hero.read_bytes()))
            hero.write_bytes(b"Not an image")
            with self.assertRaisesRegex(PublishError, "bytes"):
                validate_article(supplied(imgAlt="Fixture"), hero)

    def test_rejects_duplicate_slugs_from_either_source(self):
        for slug in ("legacy-slug", "generated-slug"):
            with self.subTest(slug=slug), self.assertRaisesRegex(PublishError, "already exists"):
                append_article('[{"slug": "generated-slug"}]', LEGACY_SOURCE, {"slug": slug})

    def test_allows_optional_details_to_be_omitted(self):
        draft = supplied(img="/blogs/hero.webp")
        for field in ("tag", "date", "datePublished", "author"):
            draft.pop(field)
        article, references, upload = validate_article(draft)
        self.assertIsNone(article["author"])
        self.assertEqual(article["imgAlt"], "")
        self.assertNotIn("datePublished", article)
        self.assertNotIn("tag", article)
        self.assertEqual(references, {"public/blogs/hero.webp"})
        self.assertIsNone(upload)


class GitHubTests(unittest.TestCase):
    def client(self, image=None):
        client = GitHub("owner", "repo", "test/blog", "private-test-token")
        client.content = Mock(side_effect=lambda path, head, **kw: {
            ARTICLES: "[]", LEGACY_ARTICLES: LEGACY_SOURCE,
        }.get(path, image))
        client.request = Mock(side_effect=[
            {"object": {"sha": HEAD}}, {"tree": {"sha": "base-tree"}},
            {"sha": "article-blob"}, {"sha": "image-blob"},
            {"sha": "new-tree"}, {"sha": "new-commit"}, {},
        ])
        return client

    def test_publishes_article_and_image_in_one_fast_forward_commit(self):
        client = self.client()
        article, _, _ = validate_article(supplied(img="/blogs/hero.png", imgAlt="Fixture"))
        hero = "public/blogs/hero.png"
        self.assertEqual(client.publish(article, {hero}, (hero, b"image")), "new-commit")
        self.assertEqual([call.args[1] for call in client.content.call_args_list], [HEAD] * 3)
        calls = [call.args for call in client.request.call_args_list]
        self.assertEqual(json.loads(base64.b64decode(calls[2][3]["content"])), [article])
        self.assertEqual(base64.b64decode(calls[3][3]["content"]), b"image")
        self.assertEqual(calls[4][3], {"base_tree": "base-tree", "tree": [
            {"path": ARTICLES, "mode": "100644", "type": "blob", "sha": "article-blob"},
            {"path": hero, "mode": "100644", "type": "blob", "sha": "image-blob"},
        ]})
        self.assertEqual(calls[5][3]["parents"], [HEAD])
        self.assertEqual(calls[6][:2], ("PATCH", "/git/refs/heads/test/blog"))
        self.assertEqual(calls[6][3], {"sha": "new-commit", "force": False})

    def test_does_not_write_on_duplicate_or_image_errors(self):
        hero = "public/blogs/hero.png"
        for entry, slug, upload, message in (
            (None, "legacy-slug", None, "already exists"),
            (None, "unique", None, "Referenced image is missing"),
            ({"type": "file"}, "unique", (hero, b"image"), "Hero image already exists"),
        ):
            with self.subTest(message=message):
                client = self.client(entry)
                with self.assertRaisesRegex(PublishError, message):
                    client.publish({"slug": slug}, {hero}, upload)
                self.assertEqual(client.request.call_count, 1)

    def test_http_error_sanitizes_details(self):
        client = GitHub("owner", "repo", "test", "private-test-token")
        client.opener = Mock()
        client.opener.open.side_effect = HTTPError(
            "https://api.github.com/", 409, "private-test-token", {}, None,
        )
        with self.assertRaises(PublishError) as raised:
            client.request("PATCH", "/git/refs/heads/test", "update the target branch")
        self.assertIn("HTTP 409", str(raised.exception))
        self.assertIn("before retrying", str(raised.exception))
        self.assertNotIn("private-test-token", str(raised.exception))


if __name__ == "__main__":
    unittest.main()
