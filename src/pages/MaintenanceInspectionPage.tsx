import { ArrowRight, Building2, Check } from 'lucide-react';
import {
  COMMERCIAL_MAINTENANCE_POINTS,
  MAINTENANCE_CARDS,
  MAINTENANCE_DETAIL_CARDS,
  MAINTENANCE_FAQS,
  MAINTENANCE_INTRO_PARAGRAPHS,
} from '../data/maintenanceData';
import { AppLink } from '../components/AppLink';
import { ROUTE_REGISTRY } from '../routes';
import { OptimizedImage } from '../components/OptimizedImage';
import { ServiceFaqSection } from '../components/ServiceFaqSection';
import {
  ServiceBreadcrumb,
  ServicePageConnectAndRelated,
} from '../components/ServiceSubpageFooterLinks';

interface MaintenanceInspectionPageProps {
  onActionClick?: (mode: 'call' | 'whatsapp' | 'request') => void;
}

export function MaintenanceInspectionPage({
  onActionClick,
}: MaintenanceInspectionPageProps) {
  return (
    <div className="bg-white text-[#0F2306]">
      <ServiceBreadcrumb currentPage="maintenance-inspection" />

      {/* 1. Intro Heading Section */}
      <section className="bg-white pt-8 sm:pt-10 pb-8 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1260px] mx-auto">
          <h1 className="text-[30px] md:text-[38px] lg:text-[44px] font-extrabold text-[#0F2306] leading-[1.14] tracking-tight text-center">
            Plumbing Maintenance &amp;{' '}
            <br className="hidden sm:inline" /> Inspection Services in Patna
          </h1>

          <h2 className="mt-8 sm:mt-10 text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.18] tracking-tight text-center">
            Keep Your Plumbing System in Good
            <br className="hidden sm:inline" /> Working Condition
          </h2>

          <div className="mt-8 max-w-[720px] mx-auto text-left space-y-4 text-[16px] font-[450] text-[#0F2306]/90 leading-[1.6]">
            {MAINTENANCE_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Four Detailed Maintenance & Inspection Cards */}
      <section className="bg-white py-4 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1260px] mx-auto space-y-8 sm:space-y-10">
          {MAINTENANCE_CARDS.map((card, idx) => (
            <article
              key={card.id}
              id={card.id}
              className={`bg-[#D5DDD1] p-6 sm:p-9 lg:px-11 lg:py-9 ${
                card.bordered ? 'border border-[#7783A4]' : ''
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
                <div className="lg:col-span-5">
                  <OptimizedImage
                    src={card.image}
                    alt={card.imageAlt}
                    width={card.id === 'commercial-maintenance-contracts' ? 473 : 554}
                    height={card.id === 'commercial-maintenance-contracts' ? 354 : 414}
                    priority={idx === 0}
                    className={`object-cover rounded-[20px] aspect-[4/3] ${
                      card.smallerPhoto ? 'w-full sm:w-[90%]' : 'w-full'
                    }`}
                  />
                </div>

                <div className="lg:col-span-7">
                  <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.16] tracking-tight">
                    {card.titleLine1}
                    <br className="hidden sm:inline" /> {card.titleLine2}
                  </h2>

                  <h3 className="mt-4 text-[17px] md:text-[18px] lg:text-[20px] font-bold text-[#0F2306] leading-[1.3] tracking-tight">
                    {card.subtitleLine1}
                    <br className="hidden sm:inline" /> {card.subtitleLine2}
                  </h3>

                  <div
                    className={`mt-4 space-y-4 text-[16px] font-[450] leading-[1.6] max-w-[720px] ${
                      card.paragraphTone === 'slate-blue'
                        ? 'text-[#2F465E]'
                        : 'text-[#0F2306]/90'
                    }`}
                  >
                    {card.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  <p className="mt-5 text-[15px] font-semibold text-[#0F2306]">
                    {card.checklistTitle}
                  </p>

                  <ul className="mt-4 pl-6 list-disc space-y-1 text-[14.5px] sm:text-[15px] font-normal text-[#0F2306] leading-[1.55]">
                    {card.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2b. Detailed Inspection & Preventive Maintenance Guide */}
      <section className="bg-[#F6F9F4] border-y border-black/[0.04] mt-12 py-14 sm:py-16 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1260px] mx-auto">
          <div className="text-center max-w-[760px] mx-auto">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight">
              What a Plumbing Inspection &amp; Preventive Check Covers
            </h2>
            <p className="mt-3 text-[15px] font-[450] text-[#475569] leading-[1.6]">
              Whether you need a single home plumbing inspection in Patna or periodic preventive
              checks for taps (nal), water tanks (tanki) and drains, early observation helps avoid
              unexpected water damage.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {MAINTENANCE_DETAIL_CARDS.map((card) => (
              <article
                key={card.id}
                id={card.id}
                className="bg-white rounded-[18px] p-6 sm:p-8 border border-[#E2E8F0] shadow-[0_6px_18px_rgba(15,23,42,0.04)] flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[19px] lg:text-[21px] font-bold text-[#002B5C] leading-[1.28]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-[#334155] leading-[1.6]">
                    {card.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#135CB8] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-4 border-t border-black/[0.06]">
                  <AppLink
                    href={card.linkHref}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#135CB8] hover:text-[#002B5C] transition-colors"
                  >
                    <span>{card.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>

          {/* Commercial maintenance summary */}
          <div className="mt-8 bg-white rounded-[18px] p-6 sm:p-8 border border-[#E2E8F0]">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-full bg-[#E6EFFB] text-[#002B5C] inline-flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <h3 className="text-[19px] sm:text-[21px] font-bold text-[#002B5C]">
                Commercial Plumbing Maintenance in Patna
              </h3>
            </div>
            <ul className="mt-3 space-y-2 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
              {COMMERCIAL_MAINTENANCE_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#166534] mt-1 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13.5px] text-[#475569] leading-[1.55]">
              Need urgent leak or overflow support right now? See our{' '}
              <AppLink
                href="/#service-emergency"
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                24/7 emergency plumbing services
              </AppLink>{' '}
              or{' '}
              <AppLink
                href="/#service-water-motor"
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                water motor &amp; pump services
              </AppLink>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 3. Why Choose FIXIT PLUMBER for Plumbing Maintenance? */}
      <section className="bg-white pt-12 pb-14 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1260px] mx-auto bg-[#F1F7FC]">
          <div className="bg-[#D6E1D0] py-6 px-6 sm:px-10 text-center">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight">
              Why Choose FIXIT PLUMBER for Plumbing Maintenance?
            </h2>
          </div>

          <div className="px-5 sm:px-10 lg:px-14 pt-8 pb-10 text-[#0F2306]">
            <div className="max-w-[720px] mx-auto text-left">
              <p className="text-[16px] font-[450] leading-[1.6]">
                Good plumbing maintenance is about more than fixing leaks. Regular attention to
                pipes, fittings and{' '}
                <AppLink
                  href={ROUTE_REGISTRY['drain-sewer'].path}
                  className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
                >
                  drainage connections
                </AppLink>{' '}
                helps property owners identify potential problems and plan necessary repairs,{' '}
                <AppLink
                  href={ROUTE_REGISTRY['installation-replacement'].path}
                  className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
                >
                  pipe and water heater replacements
                </AppLink>
                , or{' '}
                <AppLink
                  href={ROUTE_REGISTRY['new-construction'].path}
                  className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
                >
                  full home re-piping and remodeling plumbing
                </AppLink>
                .
              </p>

              <p className="mt-5 text-[16px] font-[450] leading-[1.6]">
                FIXIT PLUMBER focuses on practical inspections, clear recommendations and suitable
                maintenance solutions for homes and businesses in Patna.
              </p>

              <div className="mt-6 flex justify-center">
                <AppLink
                  href="/#contact"
                  onClick={() => onActionClick?.('request')}
                  className="bg-[#DBE5D5] hover:bg-[#CFDDC7] border-2 border-[#707A2D] rounded-tl-[26px] rounded-br-[26px] rounded-tr-[4px] rounded-bl-[4px] px-6 sm:px-14 py-3 text-[13.5px] sm:text-[14px] font-semibold text-[#0F2306] text-center transition-colors cursor-pointer"
                >
                  Looking for Plumbing Maintenance in Patna?
                </AppLink>
              </div>

              <p className="mt-6 text-[16px] font-[450] leading-[1.6]">
                Whether you need an annual plumbing checkup, preventive maintenance or commercial
                plumbing assistance, contact FIXIT PLUMBER to discuss your requirements and available
                services.
              </p>

              <p className="mt-7 text-center text-[15px] md:text-[15.5px] lg:text-[16px] font-[450] leading-[1.58]">
                FIXIT PLUMBER – Reliable Plumbing Care for Homes and Businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Maintenance & Inspection FAQs */}
      <ServiceFaqSection
        idPrefix="pm"
        heading="Plumbing Maintenance & Inspection FAQs"
        faqs={MAINTENANCE_FAQS}
        backgroundClassName="bg-[#EBF2E7]"
      />

      <ServicePageConnectAndRelated currentPage="maintenance-inspection" showContactCtas={true} />
    </div>
  );
}
