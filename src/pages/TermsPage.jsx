export default function TermsPage() {
  return (
    <main className="w-full bg-white pt-32 sm:pt-36 md:pt-40 pb-16 sm:pb-20 px-5 sm:px-8 md:px-14 lg:px-20">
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
          Terms and Conditions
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
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the ZeGenX website and services, you agree
              to be bound by these Terms and Conditions. If you do not agree
              with any part of these terms, please discontinue use of our
              website and services.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              2. Services
            </h2>
            <p>
              ZeGenX provides digital marketing, branding, web and app
              development, SEO, and related IT consulting services. The scope,
              timeline, and deliverables of any engagement will be defined in a
              separate agreement or proposal shared directly with the client.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              3. Client Responsibilities
            </h2>
            <p>
              Clients are expected to provide accurate information, timely
              feedback, and necessary access or assets required to complete the
              agreed scope of work. Delays caused by incomplete or delayed
              client input may affect project timelines.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              4. Payments
            </h2>
            <p>
              Payment terms, including advances and milestones, will be
              specified in the project agreement. Continued access to
              deliverables may be contingent on payments being made according to
              the agreed schedule.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              5. Intellectual Property
            </h2>
            <p>
              Upon full payment, ownership of final deliverables created
              specifically for the client transfers to the client, unless
              otherwise agreed. ZeGenX retains the right to showcase completed
              work in its portfolio unless the client requests confidentiality
              in writing.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              6. Limitation of Liability
            </h2>
            <p>
              ZeGenX is not liable for indirect, incidental, or consequential
              damages arising from the use of our website or services, to the
              extent permitted by applicable law.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              7. Changes to These Terms
            </h2>
            <p>
              We may update these Terms and Conditions from time to time. Any
              changes will be posted on this page with a revised "last updated"
              date.
            </p>
          </section>

          <section>
            <h2 className="text-black text-lg sm:text-xl font-semibold mb-3">
              8. Contact
            </h2>
            <p>
              Questions about these Terms and Conditions can be sent to{" "}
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
