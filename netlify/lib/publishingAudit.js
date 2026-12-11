import { getStore } from "@netlify/blobs";
import { randomUUID } from "node:crypto";
import { auditDate } from "../../src/publisher/auditDate.js";

const store = () => getStore({ name: "blog-publishing-audit", consistency: "strong" });
const prefix = (branch, day) => encodeURIComponent(branch) + "/" + day + "/";

export const publishingAudit = {
  async start(branch) {
    const now = new Date();
    const id = randomUUID();
    const attempt = {
      id, key: prefix(branch, auditDate(now)) + id,
      attemptedAt: now.toISOString(), status: "unconfirmed",
    };
    await store().setJSON(attempt.key, attempt);
    return attempt;
  },

  async finish(attempt) {
    await store().setJSON(attempt.key, attempt);
  },

  async list(branch, day) {
    const entries = store();
    const { blobs } = await entries.list({ prefix: prefix(branch, day) });
    const records = [];
    for (let i = 0; i < blobs.length; i += 25) {
      const group = await Promise.all(blobs.slice(i, i + 25).map(({ key }) => entries.get(key, { type: "json" })));
      for (const record of group) {
        if (!record) continue;
        const { id, attemptedAt, status, title, slug, error, commitUrl } = record;
        records.push({ id, attemptedAt, status, title, slug, error, commitUrl });
      }
    }
    return records.sort((first, second) => second.attemptedAt.localeCompare(first.attemptedAt));
  },
};
