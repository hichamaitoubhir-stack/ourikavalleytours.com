
import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}

export function FAQ({
  title = 'Frequently Asked Questions',
  subtitle = 'Everything you need to know before your experience.',
  items,
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <section className="w-full py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-5">

        {/* Heading */}
 
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-[#D9773A] text-sm font-semibold uppercase tracking-[0.15em] mb-4">
            <MessageCircle size={17} />
            <span>Need to know</span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1A3A2F] mb-4">
            {title}
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-[#D9773A]/40 bg-[#FFFBF2] shadow-sm'
                    : 'border-[#E8DED0] bg-white hover:border-[#D9773A]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left p-5 md:p-6"
                >
                  <span className="flex items-center gap-4">
                    <span className="text-[#D9773A] font-semibold text-sm shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="font-semibold text-[#1A3A2F] text-base md:text-lg">
                      {item.question}
                    </span>
                  </span>

                  <ChevronDown
                    size={21}
                    className={`text-[#D9773A] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-6 pb-6 pl-14 md:pl-16 text-gray-600 leading-7 text-sm md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
