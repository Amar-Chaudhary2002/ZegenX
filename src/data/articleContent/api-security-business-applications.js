export default [
  {
    type: "h2",
    text: "Why API Security Matters",
  },
  {
    type: "p",
    text: "An API may expose customer records, orders, internal workflows, or business operations. Weak access controls can let users view or change data they should not access. Excessive response data, exposed credentials, missing rate limits, and insufficient logging can increase risk.",
  },
  {
    type: "h2",
    text: "Use Authentication and Authorization",
  },
  {
    type: "p",
    text: "Authentication checks who is making a request; authorization checks what that identity may do. Use established mechanisms suited to the system, protect tokens, and validate permissions on every relevant request. Hiding a button in the user interface does not prevent someone from calling an endpoint directly.",
  },
  {
    type: "h2",
    text: "Apply Least-Privilege Access",
  },
  {
    type: "p",
    text: "Give each user, service, and integration only the permissions it needs. Separate development, testing, and production credentials. Store secrets securely and avoid placing tokens or private keys in public repositories, client-side code, screenshots, or logs.",
  },
  {
    type: "h2",
    text: "Validate Inputs and Limit Data Exposure",
  },
  {
    type: "p",
    text: "Treat incoming data as untrusted. Validate types, lengths, allowed values, and business rules on the server. Return only the fields the caller needs, use safe database-query patterns, and avoid error messages that reveal implementation details.",
  },
  {
    type: "h2",
    text: "Use Rate Limits and Abuse Protection",
  },
  {
    type: "p",
    text: "Rate limits and quotas can reduce overload and some forms of abuse. Apply controls based on endpoint risk and expected traffic. Consider pagination and request-size limits, and ensure protective limits do not block legitimate customers.",
  },
  {
    type: "h2",
    text: "Protect, Monitor, and Test",
  },
  {
    type: "p",
    text: "Use HTTPS and protect sensitive stored data according to its classification and obligations. Log security-relevant events without recording passwords or tokens. Monitor unusual access patterns, repeated failures, permission errors, and traffic spikes. Include API checks in code review, automated tests, dependency maintenance, and periodic security testing.",
  },
  {
    type: "h2",
    text: "A Practical Security Checklist",
  },
  {
    type: "p",
    text: "Before release, confirm server-side authorization, input validation, minimal responses, protected secrets, rate and payload limits, safe errors, maintained dependencies, privacy-aware logs, and clear incident-response ownership.",
  },
  {
    type: "h2",
    text: "How ZeGenX Can Help",
  },
  {
    type: "p",
    text: "Secure integrations require attention to application design, access rules, data flow, and maintenance. ZeGenX can describe software development and API integration services around reviewing requirements, implementing appropriate controls, testing access paths, and documenting responsibilities. Avoid claiming a system is completely secure; describe the controls actually implemented.",
  },
  {
    type: "h2",
    text: "Frequently Asked Questions",
  },
  {
    type: "faq",
    question: "What is a common API security mistake?",
    answer: "Recurring risk areas include missing object-level authorization, exposed credentials, excessive data exposure, and weak validation. A review should examine the specific API and threat model.",
  },
  {
    type: "faq",
    question: "Is an API key enough?",
    answer: "An API key can identify a client or project, but may not provide sufficient user authentication or fine-grained authorization. Choose controls based on users, data, and risk.",
  },
  {
    type: "faq",
    question: "Should API responses include every database field?",
    answer: "No. Return only fields required for the use case to reduce exposure and keep interfaces maintainable.",
  },
  {
    type: "faq",
    question: "How often should APIs be tested?",
    answer: "Test during design and development, before significant releases, when permissions or data flows change, and periodically based on risk. Monitor continuously.",
  },
  {
    type: "h2",
    text: "Conclusion",
  },
  {
    type: "p",
    text: "Secure APIs require layered controls, thoughtful data handling, and continuous testing. Map what each integration can access, enforce permissions on the server, protect credentials, and monitor behaviour. For sensitive systems, involve qualified security professionals.",
  },
  {
    type: "cta",
    heading: "Looking to Improve Your API Security?",
    text: "Build more reliable integrations with careful access control, secure data handling, and appropriate testing. Talk to ZeGenX about your software development and API integration requirements.",
    buttonText: "Talk to ZeGenX",
    buttonLink: "/contact",
  },
];
