"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

const faqs = [
  {
    question: "What platforms do you develop for?",
    answer:
      "We develop for both Android and iOS. Depending on your project needs and budget, we can build native apps (Kotlin/Swift), cross-platform apps (React Native or Flutter), or both. We'll recommend the best approach after understanding your goals.",
  },
  {
    question: "How long does it take to build a mobile app?",
    answer:
      "A typical MVP takes 8 to 14 weeks depending on complexity. A full-featured app with custom backend, integrations, and multiple screens can take 4 to 6 months. We provide a detailed timeline estimate after the initial discovery call.",
  },
  {
    question: "Do you handle app store submission?",
    answer:
      "Yes. We manage the entire submission process for both the Google Play Store and Apple App Store - including store listing setup, screenshots, metadata, and compliance with platform guidelines.",
  },
  {
    question: "Will I own the source code after the project?",
    answer:
      "Absolutely. Once the project is complete and final payment is received, you receive full ownership of all source code, assets, and intellectual property. We also provide thorough documentation for your team.",
  },
  {
    question: "Do you offer post-launch support and maintenance?",
    answer:
      "Yes. All our packages include a post-launch support period. We also offer ongoing maintenance retainers for bug fixes, OS updates, performance improvements, and new feature development.",
  },
  {
    question: "Can you work with our existing in-house team?",
    answer:
      "Definitely. We regularly collaborate with in-house product and engineering teams. Whether you need us to lead development or augment your existing team, we adapt to your workflow and communication tools.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-10 md:py-14 lg:py-28">
      <AnimateOnScroll>
        <div className="space-y-4 px-4 text-center">
          <h2 className="mx-auto text-display-sm -tracking-[0.96px] text-text-primary lg:max-w-[38.75rem] lg:text-display-lg">
            Frequently asked questions
          </h2>
          <h3 className="mx-auto text-md font-light text-text-secondary md:max-w-[29.375rem] lg:w-full lg:max-w-[38.75rem] lg:px-0">
            Everything you need to know about working with HNV Technolabs -
            from project kickoff to post-launch support.
          </h3>
        </div>
      </AnimateOnScroll>

      <ul className="mx-auto mt-10 max-w-[41.25rem] space-y-5 px-4 lg:mt-16 xl:px-0">
        {faqs.map((faq, index) => (
          <AnimateOnScroll key={faq.question} delay={index * 0.1}>
            <li className="rounded-xl bg-white px-2 md:rounded-[20px]">
              <div className="overflow-hidden">
                <button
                  type="button"
                  className="group flex w-full cursor-pointer items-center justify-between px-5 py-6 text-start text-lg font-light text-text-primary"
                  aria-expanded={openIndex === index}
                  onClick={() => toggleFAQ(index)}
                >
                  {faq.question}
                  {openIndex === index ? (
                    <Minus className="size-6 shrink-0" aria-hidden="true" />
                  ) : (
                    <Plus className="size-6 shrink-0" aria-hidden="true" />
                  )}
                </button>
                <div
                  className="grid transition-all duration-300 ease-in-out"
                  style={{
                    gridTemplateRows:
                      openIndex === index ? "1fr" : "0fr",
                    opacity: openIndex === index ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="mb-2 rounded-xl bg-background-secondary px-5 py-6 font-light text-text-secondary">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </AnimateOnScroll>
        ))}
      </ul>
    </section>
  );
}
