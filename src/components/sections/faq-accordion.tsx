"use client";

import { MinusIcon, PlusIcon } from "@/icons/icons";
import { useState } from "react";

// Define the FAQ item type
interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function FaqAccordion() {
  const [activeItem, setActiveItem] = useState<number | null>(1);

  // FAQ data
  const faqItems: FAQItem[] = [
    {
      id: 1,
      question: 'What can I write with Draftlane?',
      answer: 'Write captions for LinkedIn, Instagram, and X. Preview the text, save drafts, organize them in Library, and choose dates in Calendar. Overview shows your saved post counts and upcoming plans.',
    },
    {
      id: 2,
      question: 'Who is Draftlane for?',
      answer: 'Draftlane is a content workspace concept for freelancers, independent creators, and small brands who want a clearer starting point for their writing.',
    },
    {
      id: 3,
      question: 'Does this demo publish posts for me?',
      answer: 'No. Planned dates organize your Calendar only. Copy your finished caption and publish it yourself on your preferred platform.',
    },
    {
      id: 4,
      question: 'Are the plans available to purchase?',
      answer: 'The pricing cards are examples for this portfolio demo. Payments and subscriptions are not connected.',
    },
    {
      id: 5,
      question: 'Will my drafts be saved when I leave?',
      answer: 'Yes, after you save them. Posts stay in this browser for this site address, without an account or cloud sync. Reopen them from Library. Clearing site data removes posts; private browsing data may disappear when you close it. The separate AI writing tool requires server configuration and is not part of local draft saving.',
    },
  ];

  const toggleItem = (itemId: number) => {
    setActiveItem(activeItem === itemId ? null : itemId);
  };

  return (
    <section id="faq" className="py-14 md:py-28 dark:bg-[#171f2e]">
      <div className="wrapper">
        <div className="max-w-2xl mx-auto mb-12 text-center">
          <h2 className="mb-3 font-bold text-center text-gray-800 text-3xl dark:text-white/90 md:text-title-lg">
            Frequently Asked Questions
          </h2>
          <p className="max-w-md mx-auto leading-6 text-gray-500 dark:text-gray-400">
            A few things to know before you start your next draft.
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="space-y-3">
            {faqItems.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isActive={activeItem === item.id}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const gradientBorder = `relative after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:p-[3px] after:content-['']
  after:bg-linear-135 after:from-[#4E6EFF] after:to-[#FF58D5]
  after:[-webkit-mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] after:[-webkit-mask-clip:content-box,border-box] after:[-webkit-mask-composite:xor]
  after:[mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] after:[mask-clip:content-box,border-box] after:[mask-composite:exclude]`;

function FAQItem({
  item,
  isActive,
  onToggle,
}: {
  item: FAQItem;
  isActive: boolean;
  onToggle: () => void;
}) {
  return (
    <div className={`${gradientBorder} rounded-2xl border motion-safe:transition-colors motion-safe:duration-300 ${isActive
      ? 'border-primary-500/35 bg-primary-50/50 dark:bg-primary-500/5'
      : 'border-gray-200 bg-white hover:border-primary-500/35 dark:border-gray-700 dark:bg-dark-primary dark:hover:border-primary-500/35'}`}>
      <h3>
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 sm:px-6"
        onClick={onToggle}
        aria-expanded={isActive}
        aria-controls={`faq-answer-${item.id}`}
        id={`faq-question-${item.id}`}
      >
        <span className="min-w-0 text-base font-semibold leading-snug text-gray-800 sm:text-lg dark:text-white/90">
          {item.question}
        </span>
        <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-linear-135 from-[#4E6EFF] to-[#FF58D5] [&>svg]:text-white">
          {isActive ? <MinusIcon /> : <PlusIcon />}
        </span>
      </button>
      </h3>
      <div
        id={`faq-answer-${item.id}`}
        role="region"
        aria-labelledby={`faq-question-${item.id}`}
        aria-hidden={!isActive}
        className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-in-out ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-4 pb-5 text-base leading-7 text-gray-600 sm:px-6 dark:text-gray-300">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
