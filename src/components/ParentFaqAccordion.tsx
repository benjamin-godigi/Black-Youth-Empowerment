import React, { useState } from 'react';
import { CaretDown } from '@phosphor-icons/react';

export interface FaqItem {
  question: string;
  answer: string;
}

const PARENT_FAQS: FaqItem[] = [
  {
    question: 'Does it cost anything for my child to join?',
    answer:
      'No. Black Youth Empowerment is a community non-profit started out of love for our youth in Umlazi. Reach out directly to Miss NY Shabalala to ask about upcoming sessions.',
  },
  {
    question: 'How do you keep young people safe?',
    answer:
      'We protect young people like our own. Discipline is guided with love, patience, and listening—never harsh punishment. Parents and guardians are always welcome to speak with us directly or visit.',
  },
  {
    question: 'Will my child’s name or photo be posted online?',
    answer:
      'Never without explicit written permission from a parent or legal guardian. Under POPIA and our Child Safeguarding Policy, family privacy comes first.',
  },
  {
    question: 'How can schools, churches, or local businesses help?',
    answer:
      'Partners can collaborate on safe venues, career talks, practical skills workshops, school supplies, or mentorship. Use the Partners & Sponsors tab on Get Involved or WhatsApp 064 011 2941.',
  },
];

export function ParentFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
      {PARENT_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${idx}`}
              id={`faq-btn-${idx}`}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-slate-50/80 transition-colors min-h-[56px]"
            >
              <span className="font-display text-base sm:text-lg font-bold text-slate-900">
                {item.question}
              </span>
              <CaretDown
                className={`h-5 w-5 text-slate-600 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-slate-900' : ''
                }`}
                weight="bold"
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${idx}`}
                role="region"
                aria-labelledby={`faq-btn-${idx}`}
                className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-700 leading-relaxed"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
