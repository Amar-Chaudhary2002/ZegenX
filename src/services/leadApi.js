// src/services/leadApi.js

const LEAD_FORM_ENDPOINT = "https://aryan-007.app.n8n.cloud/webhook/zegenx-service-request";

/**
 * Sends a lead/contact form submission to the n8n webhook.
 * @param {{ name: string, phone: string, email: string, message: string }} payload
 * @returns {Promise<any>} parsed response (if any)
 */


export async function submitLeadForm(payload) {
  const response = await fetch(LEAD_FORM_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorDetail = "";
    try {
      errorDetail = await response.text();
    } catch (_) {
      // ignore
    }
    throw new Error(
      `Lead form submission failed (${response.status}): ${errorDetail || response.statusText}`,
    );
  }

  // n8n webhook may return JSON or an empty body — handle both safely
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch (_) {
    return text;
  }
}
