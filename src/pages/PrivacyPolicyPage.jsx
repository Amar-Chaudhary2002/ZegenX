import SEO from "../components/SEO";

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-20 px-5 sm:px-8 md:px-14 lg:px-20">
      <SEO
        title="Privacy Policy | ZeGenX Solutions"
        description="Read what information ZeGenX collects through this website, how we use and protect it, and how to ask us to correct or delete it."
        path="/privacy-policy"
      />
      <div className="max-w-4xl mx-auto">
        <h1
          className="text-[#23004F] mb-2"
          style={{
            fontFamily: "var(--font-sans)",
            fontWeight: 600,
            fontSize: "clamp(28px, 5vw, 44px)",
            lineHeight: "1.15",
          }}
        >
          Privacy Policy
        </h1>
        <p
          className="text-gray-400 text-sm mb-12"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          Last updated: July 2026
        </p>

        <div
          className="space-y-10 text-[#676767] text-sm sm:text-base leading-7"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy explains how ZeGenX collects, uses, and
              protects information when you visit our website or engage our
              services.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              2. Information We Collect
            </h2>
            <p>We may collect the following types of information:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>
                Contact details you submit, such as name, email address, and
                phone number, through forms on this site.
              </li>
              <li>
                Project details you share when requesting a quote or
                consultation.
              </li>
              <li>
                Basic usage data such as pages visited and browser type,
                collected automatically for analytics purposes.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              3. How We Use Your Information
            </h2>
            <p>Information collected is used to:</p>
            <ul className="list-disc pl-6 mt-3 space-y-2">
              <li>Respond to enquiries and provide requested services.</li>
              <li>Improve our website and service offerings.</li>
              <li>
                Send occasional updates about our services, where you have opted
                in to receive them.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              4. Sharing of Information
            </h2>
            <p>
              We do not sell your personal information. Information may be
              shared with trusted third-party tools we use to operate our
              business (such as email or analytics providers), solely for the
              purpose of delivering our services.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              5. Cookies
            </h2>
            <p>
              Our website may use cookies to improve browsing experience and
              gather anonymous usage statistics. You can disable cookies in your
              browser settings at any time.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              6. Data Security
            </h2>
            <p>
              We take reasonable measures to protect the information you share
              with us. However, no method of transmission over the internet is
              completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              7. Your Rights
            </h2>
            <p>
              You may request access to, correction of, or deletion of your
              personal information by contacting us directly using the details
              below.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy periodically. Changes will be
              reflected on this page with a revised "last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              9. Contact
            </h2>
            <p>
              For any privacy-related questions, please reach out to us at{" "}
              <a
                href="mailto:hello@zegenx.com"
                className="text-[#23004F] underline hover:no-underline"
              >
                hello@zegenx.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
