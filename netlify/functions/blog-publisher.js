import { getUser } from "@netlify/identity";
import { Buffer } from "node:buffer";
import process from "node:process";
import { MAX_DRAFT_BYTES, MAX_HERO_BYTES, toArticle } from "../../src/publisher/draft.js";
import { checkImage, publishArticle, PublisherError } from "../lib/publishArticle.js";

function json(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export function createPublisherHandler({ verifyUser, getSettings, publish }) {
  return async function handler(request) {
    const method = request.method;
    if (method !== "GET" && method !== "POST") return json({ error: "Method not allowed." }, 405);
    if (method === "POST" && request.headers.get("origin") !== new URL(request.url).origin) {
      return json({ error: "Open the dashboard on its own website to publish." }, 403);
    }
    try {
      const user = await verifyUser();
      if (!user) return json({ error: "Sign in to publish." }, 401);
      if (!user.roles.includes("blog-publisher")) {
        return json({ error: "Your account needs the blog-publisher role." }, 403);
      }
      const { token, branch } = getSettings();
      const settings = { token: token?.trim(), branch: branch?.trim() };
      const missing = [
        !settings.branch && "BLOG_PUBLISH_BRANCH",
        !settings.token && "BLOG_PUBLISH_GITHUB_TOKEN",
      ].filter(Boolean);
      if (missing.length) {
        return json({ error: "Missing on this Netlify deployment: " + missing.join(", ") + "." }, 503);
      }
      if (method === "GET") return json({ email: user.email, branch: settings.branch });
      if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) {
        return json({ error: "Submit the article using the dashboard form." }, 415);
      }
      if (Number(request.headers.get("content-length")) > MAX_DRAFT_BYTES + MAX_HERO_BYTES + 8192) {
        return json({ error: "This upload is too large." }, 413);
      }

      let form;
      try {
        form = await request.formData();
      } catch {
        return json({ error: "Could not read the article upload." }, 400);
      }
      const draft = form.get("draft");
      if (typeof draft !== "string" || Buffer.byteLength(draft) > MAX_DRAFT_BYTES) {
        return json({ error: "The article is missing or too large." }, 400);
      }
      const image = form.get("hero");
      if (image !== null && (typeof image === "string" || !image.size || image.size > MAX_HERO_BYTES)) {
        return json({ error: "Choose a hero image up to 4 MiB." }, 400);
      }
      let data;
      try {
        data = JSON.parse(draft);
      } catch {
        return json({ error: "Could not read the article details." }, 400);
      }
      let article;
      try {
        article = toArticle(data, image?.type);
      } catch (error) {
        return json({ error: error.message }, 400);
      }
      const bytes = image && Buffer.from(await image.arrayBuffer());
      if (bytes) checkImage(bytes, image.type);
      const sha = await publish(settings, article, bytes);
      return json({
        commitUrl: "https://github.com/Amar-Chaudhary2002/ZegenX/commit/" + sha,
        branch: settings.branch,
        articlePath: "/insights/" + article.slug,
      }, 201);
    } catch (error) {
      if (error instanceof PublisherError) return json({ error: error.message }, error.status);
      return json({ error: "The dashboard could not complete this request. Check the publishing setup or try again." }, 500);
    }
  };
}

export default createPublisherHandler({
  verifyUser: getUser,
  getSettings: () => ({
    token: process.env.BLOG_PUBLISH_GITHUB_TOKEN,
    branch: process.env.BLOG_PUBLISH_BRANCH,
  }),
  publish: publishArticle,
});
