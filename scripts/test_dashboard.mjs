import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { createPublisherHandler as createHandler } from "../netlify/functions/blog-publisher.js";
import { publishArticle } from "../netlify/lib/publishArticle.js";
import { toArticle } from "../src/publisher/draft.js";
import { auditDate } from "../src/publisher/auditDate.js";
import { draftsFromPages, suggestPageStarts } from "../src/publisher/pdfDrafts.js";

const origin = "https://dashboard.example";
const endpoint = origin + "/.netlify/functions/blog-publisher";
const settings = { token: "private-test-credential", branch: "test/blogs" };
const publisher = { roles: ["blog-publisher"], email: "publisher@example.test" };
const draft = {
  title: "Fixture Café", body: "First paragraph.\nSecond paragraph.\n\n## Fixture\n- first\n- second",
  tag: "Fixture", author: "Fixture", date: "2026-12-06", imgAlt: "Fixture hero",
};
const image = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aWZkAAAAASUVORK5CYII=", "base64",
);

function createPublisherHandler(options) {
  return createHandler({ audit: { start: async () => ({}), finish: async () => {} }, ...options });
}

function post({ useOrigin = origin, input = draft, hero = new File([image], "fixture.png", { type: "image/png" }) } = {}) {
  const form = new FormData();
  form.set("draft", JSON.stringify(input));
  if (hero) form.set("hero", hero);
  return new Request(endpoint, { method: "POST", headers: { origin: useOrigin }, body: form });
}

test("pasted text becomes article blocks with its original wording", () => {
  const article = toArticle(draft, "image/png");
  assert.equal(article.date, "December 6, 2026");
  assert.equal(article.img, "/blogs/fixture-cafe.png");
  assert.equal(article.excerpt, "First paragraph.");
  assert.deepEqual(article.content, [
    { type: "p", text: "First paragraph." }, { type: "p", text: "Second paragraph." },
    { type: "h2", text: "Fixture" }, { type: "ul", items: ["first", "second"] },
  ]);
  assert.throws(() => toArticle({ ...draft, date: "2026-02-30" }), /valid publication date/);
});

test("category, author, publication date, and hero description can all be omitted", () => {
  const article = toArticle({ title: draft.title, body: draft.body }, "image/png");
  assert.equal(article.author, null);
  assert.equal(article.imgAlt, "");
  assert.equal(article.tag, undefined);
  assert.equal(article.date, undefined);
  assert.equal(article.datePublished, undefined);
});

test("drafts retain their own page range, text and candidate image", () => {
  const first = new File([image], "first.png", { type: "image/png" });
  const second = new File([image], "second.png", { type: "image/png" });
  const line = (text, y, size = 12) => ({ text, x: 35, y, size, pageHeight: 800 });
  const page = (number, lines, file) => ({ number, lines, height: 800, images: file ? [{ file }] : [] });
  const pages = [
    page(1, [line("First fixture", 60, 28), line("First fixture body content appears here.", 150)], first),
    page(2, [line("The first fixture continues on this page.", 70)]),
    page(3, [line("Second fixture", 60, 27), line("Second fixture body content appears here.", 150)], second),
  ];
  const starts = suggestPageStarts(pages);
  assert.deepEqual(starts, [1, 3]);
  const drafts = draftsFromPages(pages, starts);
  assert.deepEqual(drafts.map(({ title, first, last, hero }) => [title, first, last, hero]), [
    ["First fixture", 1, 2, first], ["Second fixture", 3, 3, second],
  ]);
  assert.match(drafts[0].body, /continues/);
  assert.doesNotMatch(drafts[1].body, /First fixture/);
});

test("ZeGenX batch metadata is kept apart from article prose and filenames match only unambiguous titles", () => {
  const lines = [
    "ZEGENX / BLOG", "Fixture: A Title", "SEO title: Fixture SEO title",
    "Meta description: The exact description spans", "two lines.",
    "Suggested URL: /blogs/fixture-slug", "Primary keyword: Fixture",
    "Secondary keywords: Related terms", "Introduction",
    "The original article text remains in the draft.",
  ].map((text, index) => ({ text, x: 35, y: 30 + index * 18, size: 12, pageHeight: 800 }));
  const pages = [{ number: 1, height: 800, lines, images: [] }];
  const hero = new File([image], "11_fixture_a_title.png", { type: "image/png" });
  const [record] = draftsFromPages(pages, [1], [{ file: hero }]);
  assert.equal(record.title, "Fixture: A Title");
  assert.equal(record.slug, "fixture-slug");
  assert.equal(record.metaTitle, "Fixture SEO title");
  assert.equal(record.metaDescription, "The exact description spans two lines.");
  assert.doesNotMatch(record.body, /SEO title|Primary keyword|ZEGENX \/ BLOG/);
  assert.match(record.body, /The original article text remains in the draft/);
  assert.equal(record.hero, hero);
  assert.equal(toArticle(record).metaTitle, record.metaTitle);
  const duplicate = new File([image], "12_fixture_a_title.png", { type: "image/png" });
  const [unmatched] = draftsFromPages(pages, [1], [{ file: hero }, { file: duplicate }]);
  assert.equal(unmatched.hero, null);
});

test("the audit log keeps branch-specific outcomes and handles the India date boundary", async () => {
  assert.equal(auditDate(new Date("2026-12-10T18:30:00Z")), "2026-12-11");
  const stored = [];
  const handler = createPublisherHandler({
    verifyUser: async () => publisher,
    getSettings: () => settings,
    publish: async () => "audit-commit",
    audit: {
      start: async (branch) => ({ branch }),
      finish: async (item) => stored.push(item),
      list: async (branch, date) => { assert.equal(date, "2026-12-11"); return stored.filter((item) => item.branch === branch); },
    },
  });
  assert.equal((await handler(post({ hero: null }))).status, 201);
  assert.equal((await handler(post({ hero: null, input: { ...draft, body: "" } }))).status, 400);
  const { records } = await (await handler(new Request(endpoint + "?audit=2026-12-11"))).json();
  assert.deepEqual(records.map(({ title, status }) => [title, status]), [
    [draft.title, "committed"], [draft.title, "failed"],
  ]);
});

test("publishing rejects unauthenticated, unprivileged, and off-origin requests", async () => {
  for (const [user, status, useOrigin] of [
    [null, 401, origin], [{ roles: [] }, 403, origin], [publisher, 403, "https://other.example"],
  ]) {
    const handler = createPublisherHandler({
      verifyUser: async () => user,
      getSettings: () => settings,
      publish: () => assert.fail("A denied request must never publish"),
    });
    assert.equal((await handler(post({ useOrigin }))).status, status);
  }
});

test("the session exposes the destination, while an invalid image prevents GitHub writes", async () => {
  const handler = createPublisherHandler({
    verifyUser: async () => publisher, getSettings: () => settings,
    publish: () => assert.fail("An invalid image must never publish"),
  });
  assert.deepEqual(await (await handler(new Request(endpoint))).json(), {
    email: publisher.email, branch: settings.branch,
  });
  const response = await handler(post({ hero: new File(["Fixture"], "fixture.png", { type: "image/png" }) }));
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /does not match/);
});

test("configuration errors identify only the variable names missing from the deployment", async () => {
  for (const [config, expected] of [
    [{ token: settings.token }, "BLOG_PUBLISH_BRANCH"],
    [{ branch: settings.branch, token: "  " }, "BLOG_PUBLISH_GITHUB_TOKEN"],
    [{}, "BLOG_PUBLISH_BRANCH, BLOG_PUBLISH_GITHUB_TOKEN"],
  ]) {
    const handler = createPublisherHandler({
      verifyUser: async () => publisher, getSettings: () => config,
      publish: () => assert.fail("An unconfigured dashboard must never publish"),
    });
    const response = await handler(post());
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), { error: "Missing on this Netlify deployment: " + expected + "." });
  }
});

function gitHubMock({ generated = [], updateStatus = 200, existingImage = false } = {}) {
  const calls = [];
  const mock = async (url, opts) => {
    const path = new URL(url).pathname.replace("/repos/Amar-Chaudhary2002/ZegenX", "");
    calls.push([opts.method, path, opts.body && JSON.parse(opts.body), new URL(url).search]);
    switch (path) {
      case "/git/ref/heads/test/blogs": return Response.json({ object: { sha: "head" } });
      case "/contents/src/data/generatedArticles.json": return new Response(JSON.stringify(generated));
      case "/contents/src/data/articles.js":
        return new Response(await readFile(new URL("../src/data/articles.js", import.meta.url), "utf8"));
      case "/contents/public/blogs/fixture-cafe.png": return new Response(null, { status: existingImage ? 200 : 404 });
      case "/git/commits/head": return Response.json({ tree: { sha: "base-tree" } });
      case "/git/blobs": return Response.json({ sha: "image" }, { status: 201 });
      case "/git/trees": return Response.json({ sha: "updated-tree" }, { status: 201 });
      case "/git/commits": return Response.json({ sha: "commit" }, { status: 201 });
      case "/git/refs/heads/test/blogs": return Response.json({ message: settings.token }, { status: updateStatus });
      default: assert.fail("Unexpected URL " + path);
    }
  };
  return { mock, calls };
}

test("an authenticated publish commits the image and article atomically", async () => {
  const { mock, calls } = gitHubMock({ generated: [{ slug: "existing-post" }] });
  const handler = createPublisherHandler({
    verifyUser: async () => publisher, getSettings: () => settings,
    publish: (config, article, bytes) => publishArticle(config, article, bytes, mock),
  });
  const response = await handler(post());
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), {
    branch: settings.branch, articlePath: "/insights/fixture-cafe",
    commitUrl: "https://github.com/Amar-Chaudhary2002/ZegenX/commit/commit",
  });
  assert.ok(calls.filter(([, path]) => path.startsWith("/contents/")).every(([, , , query]) => query === "?ref=head"));
  const tree = calls.find(([, path]) => path === "/git/trees")[2];
  assert.equal(tree.base_tree, "base-tree");
  assert.deepEqual(JSON.parse(tree.tree[0].content), [{ slug: "existing-post" }, toArticle(draft, "image/png")]);
  assert.deepEqual(tree.tree[1], { path: "public/blogs/fixture-cafe.png", mode: "100644", type: "blob", sha: "image" });
  assert.deepEqual(calls.at(-2)[2].parents, ["head"]);
  assert.deepEqual(calls.at(-1).slice(0, 3), ["PATCH", "/git/refs/heads/test/blogs", { sha: "commit", force: false }]);
});

test("existing articles and hero paths are rejected before any writes", async () => {
  for (const [config, slug] of [
    [{ generated: [{ slug: "fixture-cafe" }] }, "fixture-cafe"],
    [{}, "why-your-business-needs-seo"],
    [{ existingImage: true }, "fixture-cafe"],
  ]) {
    const { mock, calls } = gitHubMock(config);
    const article = toArticle({ ...draft, slug }, "image/png");
    await assert.rejects(() => publishArticle(settings, article, image, mock), { status: 409 });
    assert.ok(calls.every(([method]) => method === "GET"));
  }
});

test("the image-free flow handles a branch conflict without exposing upstream response details", async () => {
  const { mock, calls } = gitHubMock({ updateStatus: 409 });
  const handler = createPublisherHandler({
    verifyUser: async () => publisher, getSettings: () => settings,
    publish: (config, article, bytes) => publishArticle(config, article, bytes, mock),
  });
  const response = await handler(post({ hero: null }));
  assert.equal(response.status, 409);
  assert.doesNotMatch(await response.text(), /private-test-credential/);
  assert.equal(calls.find(([, path]) => path === "/git/trees")[2].tree.length, 1);
});
