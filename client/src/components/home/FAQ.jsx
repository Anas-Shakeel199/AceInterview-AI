
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is AceInterview AI?",
    answer:
      "AceInterview AI is a platform designed to help you prepare for technical interviews through AI-powered practice and performance feedback.",
  },
  {
    question: "How does the AI interview practice work?",
    answer:
      "You can create an interview, practice answering questions, and review your performance after completing the interview.",
  },
  {
    question: "Who can use AceInterview AI?",
    answer:
      "Students, fresh graduates, and developers who want to improve their interview preparation can use the platform.",
  },
  {
    question: "Will I receive feedback on my answers?",
    answer:
      "The platform is designed to provide performance insights and feedback so you can identify areas that need improvement.",
  },
  {
    question: "Is AceInterview AI free to use?",
    answer:
      "Please check the platform's current access and pricing details. Availability may depend on the features offered.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Everything you need to know about AceInterview AI.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen
                    ? "border-blue-200 shadow-sm shadow-blue-100/50"
                    : "border-slate-200"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-sm font-semibold text-slate-900 sm:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6">
                    <p className="text-sm leading-7 text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
