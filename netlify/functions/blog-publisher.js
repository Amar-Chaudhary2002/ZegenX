import { getUser } from "@netlify/identity";
import { Buffer } from "node:buffer";
import process from "node:process";
import { MAX_DRAFT_BYTES, MAX_HERO_BYTES, toArticle } from "../../src/publisher/draft.js";
import { checkImage, publishArticle, PublisherError } from "../lib/publishArticle.js";
import { publishingAudit } from "../lib/publishingAudit.js";

function json(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

async function processSubmission(request, settings, publish, attempt) {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) {
    throw new PublisherError(415, "Submit the article using the dashboard form.");
  }
  if (Number(request.headers.get("content-length")) > MAX_DRAFT_BYTES + MAX_HERO_BYTES + 8192) {
    throw new PublisherError(413, "This upload is too large.");
  }
  let form;
  try {
    form = await request.formData();
  } catch {
    throw new PublisherError(400, "Could not read the article upload.");
  }
  const draft = form.get("draft");
  if (typeof draft !== "string" || Buffer.byteLength(draft) > MAX_DRAFT_BYTES) {
    throw new PublisherError(400, "The article is missing or too large.");
  }
  let data;
  try {
    data = JSON.parse(draft);
  } catch {
    throw new PublisherError(400, "Could not read the article details.");
  }
  if (typeof data?.title === "string") attempt.title = data.title.trim().slice(0, 250);
  const image = form.get("hero");
  if (image !== null && (typeof image === "string" || !image.size || image.size > MAX_HERO_BYTES)) {
    throw new PublisherError(400, "Choose a hero image up to 4 MiB.");
  }
  let article;
  try {
    article = toArticle(data, image?.type);
  } catch (error) {
    throw new PublisherError(400, error.message);
  }
  attempt.slug = article.slug;
  const bytes = image && Buffer.from(await image.arrayBuffer());
  if (bytes) checkImage(bytes, image.type);
  const sha = await publish(settings, article, bytes);
  return {
    commitUrl: "https://github.com/Amar-Chaudhary2002/ZegenX/commit/" + sha,
    branch: settings.branch,
    articlePath: "/insights/" + article.slug,
  };
}

export function createPublisherHandler({ verifyUser, getSettings, publish, audit }) {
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
      if (method === "GET") {
        const day = new URL(request.url).searchParams.get("audit");
        if (day === null) return json({ email: user.email, branch: settings.branch });
        if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return json({ error: "Choose a day for the audit log." }, 400);
        return json({ records: await audit.list(settings.branch, day) });
      }
      let attempt;
      try {
        attempt = await audit.start(settings.branch);
      } catch {
        return json({ error: "The audit log could not start this attempt. No article was submitted to GitHub." }, 503);
      }
      let outcome;
      let status = 201;
      try {
        outcome = await processSubmission(request, settings, publish, attempt);
        Object.assign(attempt, { status: "committed", commitUrl: outcome.commitUrl });
      } catch (error) {
        const known = error instanceof PublisherError;
        status = known ? error.status : 500;
        outcome = {
          error: known ? error.message : "The publishing attempt could not be completed.",
          unconfirmed: known ? error.unconfirmed : true,
        };
        Object.assign(attempt, { status: outcome.unconfirmed ? "unconfirmed" : "failed", error: outcome.error });
      }
      try {
        await audit.finish(attempt);
      } catch {
        outcome.auditWarning = "The audit log could not save the result. Check GitHub before retrying.";
      }
      return json(outcome, status);
    } catch {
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
  audit: publishingAudit,
});
