import { useState } from "react";
import { Plus } from "lucide-react";

import { MEASURE } from "./pageStyles";

function FaqItem({ faq, index, isOpen, onToggle }) {
  const questionId = `faq-question-${index}`;
  const answerId = `faq-answer-${index}`;

  return (
    <li
      className={`rounded-2xl border bg-white transition-colors duration-300 motion-reduce:transition-none ${
        isOpen
          ? "border-[#E7B24C]"
          : "border-[#23004F]/10 hover:border-[#23004F]/35"
      }`}
    >
      <h3>
        <button
          id={questionId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={answerId}
          className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-5 text-left text-lg font-medium leading-snug text-[#23004F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23004F] sm:px-6"
        >
          {faq.q}
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition duration-300 motion-reduce:transition-none ${
              isOpen
                ? "rotate-45 bg-[#E7B24C] text-[#23004F]"
                : "bg-[#23004F]/8 text-[#23004F]"
            }`}
            aria-hidden="true"
          >
            <Plus size={18} />
          </span>
        </button>
      </h3>

      {/* Animating the grid row gives a smooth height for any answer length.
          `invisible` keeps closed answers away from screen readers. */}
      <div
        id={answerId}
        role="region"
        aria-labelledby={questionId}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-5 pb-5 text-base leading-7 text-[#4B4B57] sm:px-6 sm:pb-6">
            {Array.isArray(faq.a) ? (
              <ul className={`list-disc space-y-1 pl-5 marker:text-[#6B3FC0] ${MEASURE}`}>
                {faq.a.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : (
              <p className={MEASURE}>{faq.a}</p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

// Questions in their own cards, one open at a time, the first open by default.
// faqs: [{ q, a }], where `a` is a paragraph or a list of points.
export default function FaqList({ faqs }) {
  // Index of the open question, or -1 when all are closed.
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <ul className="grid content-start gap-4">
      {faqs.map((faq, index) => (
        <FaqItem
          key={faq.q}
          faq={faq}
          index={index}
          isOpen={openIndex === index}
          onToggle={() =>
            setOpenIndex((current) => (current === index ? -1 : index))
          }
        />
      ))}
    </ul>
  );
}
