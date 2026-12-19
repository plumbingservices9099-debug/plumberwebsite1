import { useState } from 'react';
import { ArrowRight, Bath, Check, ChevronDown, Layers, ShieldCheck, Wrench } from 'lucide-react';
import {
  CONCEALED_INSPECTION_POINTS,
  FIXTURE_CONNECTION_POINTS,
  NEW_CONSTRUCTION_FAQS,
  NEW_CONSTRUCTION_PROCESS_STEPS,
  NEW_CONSTRUCTION_SCOPE_SECTIONS,
  NEW_CONSTRUCTION_SERVICES,
  NEW_CONSTRUCTION_WHY_CARDS,
  PIPE_MATERIAL_APPLICATIONS,
  NewConstructionFeatureCard,
} from '../data/newConstructionData';
import { OptimizedImage } from '../components/OptimizedImage';
import { AppLink } from '../components/AppLink';
import { ROUTE_REGISTRY } from '../routes';
import {
  ServiceBreadcrumb,
  ServicePageConnectAndRelated,
} from '../components/ServiceSubpageFooterLinks';

function FeatureIcon({ type }: { type: NewConstructionFeatureCard['id'] }) {
  return (
    <div className="w-11 h-11 rounded-full bg-[#2C78DB] text-white flex items-center justify-center mb-4 shrink-0">
      {type === 'planning' && (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 19V5l14 14H5z" />
          <path d="M8.5 15.5v-4l4 4h-4z" />
        </svg>
      )}
      {type === 'reliable' && (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-white"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3.2C12 3.2 6.5 9.8 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 9.8 12 3.2 12 3.2zm-1.9 12.1a.75.75 0 0 1-.95-.46 4.2 4.2 0 0 1 .28-2.95.75.75 0 1 1 1.34.67 2.7 2.7 0 0 0-.18 1.82.75.75 0 0 1-.49.92z" />
        </svg>
      )}
      {type === 'careful' && <Wrench className="w-5 h-5 text-white" />}
      {type === 'remodeling' && <Bath className="w-5 h-5 text-white" />}
      {type === 'inspection' && (
        <span className="w-5 h-5 rounded-[4px] bg-[#15803D] text-white inline-flex items-center justify-center">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </span>
      )}
    </div>
  );
}

export function NewConstructionPage() {
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>(() =>
    NEW_CONSTRUCTION_FAQS.reduce((acc, _, idx) => ({ ...acc, [idx]: true }), {})
  );

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="bg-white text-[#0F2306]">
      <ServiceBreadcrumb currentPage="new-construction" />

      {/* 1. Hero Heading & 3-Card Service Grid */}
      <section className="bg-white pt-6 sm:pt-8 pb-12 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto">
          <h1 className="text-[30px] md:text-[38px] lg:text-[44px] font-extrabold text-[#0F2306] leading-[1.14] tracking-tight text-center">
            New Construction &amp; Remodeling{' '}
            <br className="hidden sm:inline" /> Plumbing Services in Patna
          </h1>

          <p className="mt-4 max-w-[760px] mx-auto text-center text-[15.5px] sm:text-[16px] font-[450] text-[#334155] leading-[1.6]">
            Need a dependable new construction plumber in Patna? FIXIT PLUMBER handles new home
            plumbing installation, bathroom plumbing remodeling, kitchen plumbing connections and
            full home re-piping across Patna, Bihar with practical planning and neat workmanship.
          </p>

          <h2 className="sr-only">
            New Construction, Full Home Re-Piping &amp; Remodeling Plumbing
          </h2>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {NEW_CONSTRUCTION_SERVICES.map((service, idx) => (
              <article
                key={service.id}
                id={service.id}
                className="bg-[#EBF2E7] rounded-[18px] p-6 sm:p-7 text-left flex flex-col"
              >
                <div className="rounded-[14px] overflow-hidden aspect-[4/3] bg-[#DDE6D7]">
                  <OptimizedImage
                    src={service.image}
                    alt={service.imageAlt}
                    width={474}
                    height={353}
                    priority={idx === 0}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="mt-5 text-[17px] md:text-[18px] lg:text-[20px] font-bold text-[#002B5C] leading-[1.3]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[14px] lg:text-[14.5px] font-normal text-[#374151] leading-[1.55]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Detailed Plumbing Scope: New Homes, Bathrooms, Kitchens & Re-Piping */}
      <section className="bg-[#F6F9F4] border-y border-black/[0.04] py-14 sm:py-16 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[740px] mx-auto text-center">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight">
              Plumbing Scope for New Homes &amp; Renovations
            </h2>
            <p className="mt-3 text-[15px] sm:text-[15.5px] font-[450] text-[#475569] leading-[1.6]">
              From concealed supply lines in a new house to upgrading bathrooms, kitchens and aging
              pipelines, every stage is planned to match your building layout and daily water use.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {NEW_CONSTRUCTION_SCOPE_SECTIONS.map((item) => (
              <article
                key={item.id}
                id={item.id}
                className="bg-white rounded-[18px] p-6 sm:p-8 border border-[#E2E8F0] shadow-[0_6px_18px_rgba(15,23,42,0.04)] flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-[19px] lg:text-[21px] font-bold text-[#002B5C] leading-[1.28]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] font-normal text-[#334155] leading-[1.6]">
                    {item.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#135CB8] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-4 border-t border-black/[0.06]">
                  <AppLink
                    href={item.linkHref}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#135CB8] hover:text-[#002B5C] transition-colors"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-[14px] sm:text-[14.5px] text-[#334155] leading-[1.6] max-w-[820px] mx-auto">
            Working on specific fixture upgrades as well? Explore{' '}
            <AppLink
              href="/#service-toilet-flush"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              toilet &amp; flush tanks
            </AppLink>
            ,{' '}
            <AppLink
              href="/#service-wash-basin"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              wash basins
            </AppLink>
            ,{' '}
            <AppLink
              href="/#service-shower"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              showers
            </AppLink>
            ,{' '}
            <AppLink
              href="/#service-water-tank"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              water tanks
            </AppLink>
            ,{' '}
            <AppLink
              href="/#service-water-motor"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              water motors &amp; pumps
            </AppLink>{' '}
            and{' '}
            <AppLink
              href="/#service-geyser"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              geyser connections
            </AppLink>
            .
          </p>
        </div>
      </section>

      {/* 3. Pipe Materials: CPVC, UPVC, PVC & GI */}
      <section className="bg-white py-14 sm:py-16 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[760px] mx-auto text-center">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight">
              CPVC, UPVC, PVC &amp; GI Pipe Applications
            </h2>
            <p className="mt-3 text-[15px] sm:text-[15.5px] font-[450] text-[#475569] leading-[1.6]">
              Different parts of a residential plumbing system carry hot water, cold supply or
              gravity drainage. Selecting the right pipe type for each line helps prevent avoidable
              repairs later.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {PIPE_MATERIAL_APPLICATIONS.map((pipe) => (
              <div
                key={pipe.code}
                className="bg-[#EBF2E7] rounded-[16px] p-6 border border-black/[0.04] flex flex-col"
              >
                <div className="inline-flex items-center gap-2 mb-3">
                  <span className="w-8 h-8 rounded-full bg-[#002B5C] text-white inline-flex items-center justify-center shrink-0">
                    <Layers className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-[19px] font-extrabold text-[#002B5C] tracking-tight">
                    {pipe.code}
                  </h3>
                </div>
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#14532D] mb-2">
                  {pipe.fullName}
                </p>
                <p className="text-[14px] font-medium text-[#1E293B] leading-[1.55]">
                  {pipe.typicalUse}
                </p>
                <p className="mt-2.5 text-[13.5px] font-normal text-[#374151] leading-[1.55]">
                  {pipe.notes}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Inspection, Pressure-Testing & Fixture Connections */}
      <section className="bg-[#EBF2E7] py-14 sm:py-16 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-white rounded-[18px] p-6 sm:p-8 border border-black/[0.05] shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-full bg-[#E8F3E4] text-[#166534] inline-flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="text-[21px] sm:text-[23px] font-bold text-[#002B5C] leading-[1.25]">
                Pipe Inspection &amp; Pressure-Testing Considerations
              </h2>
            </div>
            <p className="text-[14.5px] text-[#334155] leading-[1.6] mb-4">
              Concealed wall and floor lines are much harder to repair once plastering and tiles are
              finished. Reviewing joints carefully while pipes remain exposed helps reduce seepage
              risks.
            </p>
            <ul className="space-y-2.5 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
              {CONCEALED_INSPECTION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#166534] mt-1 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13.5px] text-[#475569] leading-[1.55]">
              For ongoing checks after handover, see our{' '}
              <AppLink
                href={ROUTE_REGISTRY['maintenance-inspection'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                plumbing maintenance &amp; inspection services
              </AppLink>{' '}
              and{' '}
              <AppLink
                href="/#service-leak-detection"
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                leak detection services
              </AppLink>
              .
            </p>
          </div>

          <div className="bg-white rounded-[18px] p-6 sm:p-8 border border-black/[0.05] shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-full bg-[#E6EFFB] text-[#002B5C] inline-flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="text-[21px] sm:text-[23px] font-bold text-[#002B5C] leading-[1.25]">
                Plumbing Fixtures, Fittings &amp; Connections
              </h2>
            </div>
            <p className="text-[14.5px] text-[#334155] leading-[1.6] mb-4">
              Clean final-stage fitting ensures taps, sanitary ware, tanks and kitchen outlets
              operate smoothly without dripping joints or loose wall mounts.
            </p>
            <ul className="space-y-2.5 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
              {FIXTURE_CONNECTION_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#135CB8] mt-1 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13.5px] text-[#475569] leading-[1.55]">
              Also need dedicated{' '}
              <AppLink
                href={ROUTE_REGISTRY['installation-replacement'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                water heater &amp; pump installation
              </AppLink>{' '}
              or{' '}
              <AppLink
                href={ROUTE_REGISTRY['drain-sewer'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                drain &amp; sewer line setup
              </AppLink>
              ? We handle both alongside residential projects in Patna.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Our Project Process */}
      <section className="bg-white pt-14 sm:pt-16 pb-10 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <div className="max-w-[700px] mx-auto text-center">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight">
              How Our Plumbing Process Works
            </h2>
            <p className="mt-3 text-[15px] font-[450] text-[#475569] leading-[1.6]">
              From your first call to final flow checks, work follows a clear step-by-step approach
              suited to your home construction or remodeling stage.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {NEW_CONSTRUCTION_PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-[#F6F9F4] rounded-[16px] p-6 border border-black/[0.05] text-left"
              >
                <span className="inline-block text-[22px] font-extrabold text-[#135CB8] leading-none tabular-nums mb-3">
                  {step.number}
                </span>
                <h3 className="text-[16px] font-bold text-[#002B5C] leading-[1.3] mb-2">
                  {step.title}
                </h3>
                <p className="text-[13.5px] font-normal text-[#374151] leading-[1.55]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose FIXIT PLUMBER for Construction & Remodeling Plumbing? */}
      <section className="bg-white pt-10 sm:pt-14 pb-14 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight text-center">
            Why Choose FIXIT PLUMBER for
            <br className="hidden sm:inline" /> Construction &amp; Remodeling Plumbing?
          </h2>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {NEW_CONSTRUCTION_WHY_CARDS.map((card) => (
              <div
                key={card.id}
                className="bg-white rounded-[16px] p-7 sm:p-8 text-left border border-[#E2E8F0] shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
              >
                <FeatureIcon type={card.id} />
                <h3 className="text-[17px] md:text-[18px] lg:text-[20px] font-bold text-[#002B5C] leading-[1.3] mb-3">
                  {card.title}
                </h3>
                <p className="text-[14px] lg:text-[14.5px] font-normal text-[#374151] leading-[1.55]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="bg-[#EBF2E7] py-14 sm:py-16 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[980px] mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.15em] uppercase text-[#135CB8] mb-2">
            FAQ
          </p>
          <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight mb-8">
            New Construction &amp; Remodeling FAQs
          </h2>

          <div className="bg-[#FEFFFB] rounded-[12px] shadow-sm border border-black/5 divide-y divide-[#E2E8F0]">
            {NEW_CONSTRUCTION_FAQS.map((faq, idx) => {
              const isOpen = !!openFaqs[idx];
              return (
                <div key={faq.question}>
                  <h3 className="m-0 font-bold">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                      aria-controls={`nc-faq-panel-${idx}`}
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
                      id={`nc-faq-panel-${idx}`}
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

      {/* 8. Planning a New Construction or Home Renovation? Info Banner */}
      <section className="bg-white pt-14 pb-20 sm:pb-24 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1160px] mx-auto bg-[#E9EEDD] rounded-[40px] sm:rounded-[64px] px-6 sm:px-12 lg:px-20 py-10 sm:py-12 text-center">
          <p className="text-[16px] font-[450] text-[#0F2306] leading-[1.6] max-w-[720px] mx-auto text-center">
            Every construction and renovation project has different plumbing requirements. We focus
            on understanding your layout, planning suitable connections and completing the agreed
            plumbing work with attention to proper fitting and functionality.
          </p>

          <h2 className="mt-7 text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.18] tracking-tight text-center">
            Planning a New Construction or
            <br className="hidden sm:inline" /> Home Renovation?
          </h2>

          <p className="mt-7 text-[16px] font-[450] text-[#0F2306] leading-[1.6] max-w-[720px] mx-auto text-left">
            <AppLink
              href="/#contact"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
            >
              Get in touch with FIXIT PLUMBER
            </AppLink>{' '}
            to discuss your new construction plumbing, home re-piping or remodeling requirements in
            Patna, Bihar. We also handle{' '}
            <AppLink
              href={ROUTE_REGISTRY['installation-replacement'].path}
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
            >
              water heater and pump installations
            </AppLink>
            ,{' '}
            <AppLink
              href={ROUTE_REGISTRY['drain-sewer'].path}
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
            >
              drainage and sewer line connections
            </AppLink>
            , and ongoing{' '}
            <AppLink
              href={ROUTE_REGISTRY['maintenance-inspection'].path}
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
            >
              plumbing maintenance and inspections
            </AppLink>{' '}
            for residential projects.
          </p>

          <p className="mt-7 text-[15px] md:text-[15.5px] lg:text-[16px] font-[450] text-[#0F2306] leading-[1.58] text-center">
            FIXIT PLUMBER – Reliable Plumbing Solutions for New Homes and Renovations.
          </p>
        </div>
      </section>

      <ServicePageConnectAndRelated currentPage="new-construction" showContactCtas={true} />
    </div>
  );
}
