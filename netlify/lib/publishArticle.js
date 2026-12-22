import { Buffer } from "node:buffer";

const CATALOG = "src/data/generatedArticles.json";
const LEGACY = "src/data/articles.js";
const LEGACY_SLUGS = /^\s*slug\s*:\s*(['"])([^'"\r\n]+)\1\s*,/gm;

export class PublisherError extends Error {
  constructor(status, message, unconfirmed = false) {
    super(message);
    this.status = status;
    this.unconfirmed = unconfirmed;
  }
}

export function checkImage(bytes, type) {
  const ascii = (start, end) => bytes.toString("ascii", start, end);
  const valid = {
    "image/jpeg": bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255])),
    "image/png": bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
    "image/webp": ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP",
    "image/gif": ["GIF87a", "GIF89a"].includes(ascii(0, 6)),
    "image/avif": ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12)),
  };
  if (!Object.hasOwn(valid, type) || !valid[type]) {
    throw new PublisherError(400, "The image content does not match its file type.");
  }
}

export async function publishArticle({ branch, token }, article, image, fetchGitHub = fetch) {
  const base = "https://api.github.com/repos/Amar-Chaudhary2002/ZegenX";
  const signal = AbortSignal.timeout(45_000);
  async function request(path, { method = "GET", body, raw, allowMissing } = {}) {
    let response;
    try {
      response = await fetchGitHub(base + path, {
        method, signal, redirect: "error",
        headers: {
          Authorization: "Bearer " + token,
          Accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json",
          "Content-Type": "application/json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      throw new PublisherError(502, "GitHub could not be reached. Check the target branch before retrying.", method === "PATCH");
    }
    if (response.status === 404 && allowMissing) return null;
    if (response.status === 409 || response.status === 422) {
      throw new PublisherError(409, "GitHub rejected the update. Check the branch for changes or publishing restrictions before retrying.");
    }
    if (!response.ok) {
      const message = response.status === 404
        ? "GitHub could not find the branch or its article files. Ask an administrator to check the target branch."
        : "GitHub rejected the request (HTTP " + response.status + "). Ask an administrator to check publishing access.";
      throw new PublisherError(502, message, method === "PATCH" && response.status >= 500);
    }
    if (allowMissing) return true;
    if (method === "PATCH") return;
    try {
      return await (raw ? response.text() : response.json());
    } catch {
      throw new PublisherError(502, "GitHub returned an incomplete response. Check the target branch before retrying.");
    }
  }

  const branchPath = "heads/" + branch.split("/").map(encodeURIComponent).join("/");
  const head = (await request("/git/ref/" + branchPath))?.object?.sha;
  if (!head) throw new PublisherError(502, "GitHub did not return the target branch commit.");
  const contents = (path) => "/contents/" + path + "?ref=" + encodeURIComponent(head);
  const [rawCatalog, source] = await Promise.all([
    request(contents(CATALOG), { raw: true }),
    request(contents(LEGACY), { raw: true }),
  ]);
  const legacySlugs = Array.from(source.matchAll(LEGACY_SLUGS), (match) => match[2]);
  let catalog;
  try {
    catalog = JSON.parse(rawCatalog);
  } catch {
    throw new PublisherError(502, "The target branch has invalid article data.");
  }
  if (!legacySlugs.length || !Array.isArray(catalog) ||
      catalog.some((entry) => typeof entry?.slug !== "string")) {
    throw new PublisherError(502, "The target branch has unrecognized article data.");
  }
  if (legacySlugs.includes(article.slug) || catalog.some((entry) => entry.slug === article.slug)) {
    throw new PublisherError(409, "An article already uses this URL slug. Choose another slug.");
  }
  const imagePath = image && "public" + article.img;
  if (imagePath && await request(contents(imagePath), { allowMissing: true }) !== null) {
    throw new PublisherError(409, "A hero image already uses the filename for this slug. Choose another slug.");
  }

  const tree = [{ path: CATALOG, mode: "100644", type: "blob",
    content: JSON.stringify([...catalog, article], null, 2) + "\n" }];
  const baseTree = (await request("/git/commits/" + head))?.tree?.sha;
  if (!baseTree) throw new PublisherError(502, "GitHub did not return the branch tree.");
  if (image) {
    const blob = await request("/git/blobs", {
      method: "POST", body: { encoding: "base64", content: image.toString("base64") },
    });
    if (!blob?.sha) throw new PublisherError(502, "GitHub did not return the uploaded image reference.");
    tree.push({ path: imagePath, mode: "100644", type: "blob", sha: blob.sha });
  }
  const updatedTree = await request("/git/trees", { method: "POST", body: { base_tree: baseTree, tree } });
  if (!updatedTree?.sha) throw new PublisherError(502, "GitHub did not return the updated tree.");
  const commit = await request("/git/commits", { method: "POST", body: {
    message: "Publish article: " + article.slug,
    parents: [head],
    tree: updatedTree.sha,
  } });
  if (!commit?.sha) throw new PublisherError(502, "GitHub did not return the new article commit.");
  await request("/git/refs/" + branchPath, { method: "PATCH", body: { sha: commit.sha, force: false } });
  return commit.sha;
}
