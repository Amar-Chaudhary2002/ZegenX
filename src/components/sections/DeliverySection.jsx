import { deliverySteps, techStack } from "../../data/delivery";

// Project process and technology, shown on the Work page.
export default function DeliverySection() {
  return (
    <section
      className="w-full bg-[#F7F4FC] px-5 sm:px-8 md:px-14 lg:px-20 py-16 sm:py-20"
      aria-labelledby="delivery-heading"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <div className="max-w-7xl mx-auto">
        <h2
          id="delivery-heading"
          className="text-black mb-10"
          style={{ fontSize: "clamp(26px, 4vw, 40px)", lineHeight: 1.1 }}
        >
          How a project runs
        </h2>

        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {deliverySteps.map((step, index) => (
            <li key={step.title} className="border-t border-[#23004F]/20 pt-5">
              <h3 className="text-xl font-medium text-black">
                <span className="mr-3 text-[#7A4FCC] tabular-nums">
                  {index + 1}
                </span>
                {step.title}
              </h3>
              <p className="mt-2 text-base leading-6 text-[#676767]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <h2
          className="text-black mt-16 sm:mt-20"
          style={{ fontSize: "clamp(24px, 3.4vw, 34px)", lineHeight: 1.1 }}
        >
          Technology we work with
        </h2>
        <p className="mt-3 mb-8 max-w-2xl text-base leading-7 text-[#676767]">
          We choose the stack for each project during planning, based on your
          requirements and the systems you already use.
        </p>

        <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {techStack.map(({ group, items }) => (
            <div key={group} className="rounded-2xl bg-white p-6">
              <dt className="text-base font-semibold text-[#23004F]">
                {group}
              </dt>
              <dd className="mt-3 text-base leading-7 text-[#676767]">
                {items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
