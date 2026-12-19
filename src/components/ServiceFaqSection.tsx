import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ServiceFaqItem } from '../data/installationFaqs';

interface ServiceFaqSectionProps {
  idPrefix: string;
  heading: string;
  faqs: ServiceFaqItem[];
  backgroundClassName?: string;
}

export function ServiceFaqSection({
  idPrefix,
  heading,
  faqs,
  backgroundClassName = 'bg-[#EBF2E7]',
}: ServiceFaqSectionProps) {
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>(() =>
    faqs.reduce((acc, _, idx) => ({ ...acc, [idx]: true }), {})
  );

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section className={`${backgroundClassName} py-14 sm:py-16 px-5 sm:px-8 lg:px-14`}>
      <div className="max-w-[980px] mx-auto">
        <p className="text-[12px] font-semibold tracking-[0.15em] uppercase text-[#135CB8] mb-2">
          FAQ
        </p>
        <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight mb-8">
          {heading}
        </h2>

        <div className="bg-[#FEFFFB] rounded-[12px] shadow-sm border border-black/5 divide-y divide-[#E2E8F0]">
          {faqs.map((faq, idx) => {
            const isOpen = !!openFaqs[idx];
            return (
              <div key={faq.question}>
                <h3 className="m-0 font-bold">
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`${idPrefix}-faq-panel-${idx}`}
                    className="w-full px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-black/[0.015] transition-colors cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-[16px] font-bold text-[#002B5C] leading-[1.38]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#002B5C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`${idPrefix}-faq-panel-${idx}`}
                    className="px-6 pb-5 pt-0 text-[14.5px] font-normal text-[#374151] leading-[1.62] max-w-[78ch]"
                  >
                    {faq.answer}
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
