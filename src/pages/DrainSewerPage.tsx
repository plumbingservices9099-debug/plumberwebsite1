import { ArrowRight, Check, CloudRain, Home, RotateCw } from 'lucide-react';
import {
  DRAIN_DETAIL_CARDS,
  DRAIN_SEWER_FAQS,
  DRAIN_SEWER_INTRO_PARAGRAPHS,
  DRAIN_VS_SEWER_COMPARISON,
  DRAINAGE_INSTALLATION_DATA,
  MONSOON_DRAINAGE_TIPS,
  SEWER_REPAIR_DATA,
  WHY_CHOOSE_DRAIN_SEWER_ITEMS,
  DrainSewerFeatureItem,
} from '../data/drainSewerData';
import { OptimizedImage } from '../components/OptimizedImage';
import { AppLink } from '../components/AppLink';
import { ROUTE_REGISTRY } from '../routes';
import { ServiceFaqSection } from '../components/ServiceFaqSection';
import {
  ServiceBreadcrumb,
  ServicePageConnectAndRelated,
} from '../components/ServiceSubpageFooterLinks';

interface DrainSewerPageProps {
  onActionClick?: (mode: 'call' | 'whatsapp' | 'request') => void;
  onBackHome?: () => void;
}

function WhyDrainIcon({ type }: { type: DrainSewerFeatureItem['id'] }) {
  return (
    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E6FD9] flex items-center justify-center shrink-0">
      {type === 'accumulation' && (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-white"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3.2C12 3.2 6.5 9.8 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 9.8 12 3.2 12 3.2zm-1.9 12.1a.75.75 0 0 1-.95-.46 4.2 4.2 0 0 1 .28-2.95.75.75 0 1 1 1.34.67 2.7 2.7 0 0 0-.18 1.82.75.75 0 0 1-.49.92z" />
        </svg>
      )}
      {type === 'flow' && <RotateCw className="w-5 h-5 text-white stroke-[2.3]" />}
      {type === 'timely' && (
        <svg
          viewBox="0 0 24 24"
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="7.5" strokeDasharray="2.5 2.2" />
          <path d="M12 8.5v3.8l2.5 1.5" />
        </svg>
      )}
      {type === 'workmanship' && <Check className="w-5 h-5 text-[#0F2306] stroke-[2.6]" />}
      {type === 'residential' && <Home className="w-5 h-5 text-white stroke-[2]" />}
    </div>
  );
}

export function DrainSewerPage(_props: DrainSewerPageProps) {
  return (
    <div className="bg-[#FEFFFB] text-[#0F2306]">
      <ServiceBreadcrumb currentPage="drain-sewer" />

      {/* 1. Hero / Intro Section */}
      <section className="bg-[#FEFFFB] pt-10 sm:pt-12 pb-6 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center">
            <p className="text-[12px] font-semibold text-[#0F2306] tracking-[0.06em]">
              Drain &amp; Sewer Services in Patna
            </p>
            <h1 className="mt-5 text-[30px] md:text-[38px] lg:text-[44px] font-extrabold text-[#0F2306] leading-[1.14] tracking-tight text-center">
              Drainage &amp; Sewer Line{' '}
              <br className="hidden sm:inline" /> Services in Patna
            </h1>
          </div>

          <div className="mt-7 max-w-[720px] mx-auto text-left space-y-5 text-[16px] font-[450] text-[#0F2306]/90 leading-[1.6]">
            {DRAIN_SEWER_INTRO_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Expert Drainage System Installation Service */}
      <section id="drainage-installation" className="bg-[#FEFFFB] pt-5 pb-12 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.18] tracking-tight text-center">
            {DRAINAGE_INSTALLATION_DATA.mainTitleLine1}
            <br className="hidden sm:inline" /> {DRAINAGE_INSTALLATION_DATA.mainTitleLine2}
          </h2>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <OptimizedImage
                src={DRAINAGE_INSTALLATION_DATA.image}
                alt={DRAINAGE_INSTALLATION_DATA.imageAlt}
                width={756}
                height={567}
                priority
                className="w-full aspect-[4/3] object-cover rounded-[20px]"
              />
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-[17px] md:text-[18px] lg:text-[20px] font-bold text-[#0F2306] leading-[1.3] tracking-tight text-left">
                {DRAINAGE_INSTALLATION_DATA.subHeadingLine1}
                <br className="hidden sm:inline" /> {DRAINAGE_INSTALLATION_DATA.subHeadingLine2}
              </h3>

              <div className="mt-5 space-y-4 text-[16px] font-[450] text-[#0F2306]/90 leading-[1.6] max-w-[600px]">
                {DRAINAGE_INSTALLATION_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-6 text-[15px] sm:text-[16px] font-semibold text-[#0F2306]">
                {DRAINAGE_INSTALLATION_DATA.includesTitle}
              </p>

              <ul className="mt-4 pl-6 list-disc space-y-1.5 text-[15px] sm:text-[15.5px] font-[450] text-[#0F2306] leading-[1.58]">
                {DRAINAGE_INSTALLATION_DATA.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 text-center text-[12.5px] sm:text-[13px] font-normal text-[#0F2306]">
            {DRAINAGE_INSTALLATION_DATA.captionTitle}
          </p>
          <p className="mt-4 text-center text-[12px] sm:text-[12.5px] font-normal text-[#334155] max-w-[720px] mx-auto leading-[1.5]">
            {DRAINAGE_INSTALLATION_DATA.captionNote}
          </p>
        </div>
      </section>

      {/* 3. Expert Sewer Line Repair & Replacement Service */}
      <section id="sewer-repair" className="bg-[#FEFFFB] pt-10 pb-14 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.18] tracking-tight text-center">
            {SEWER_REPAIR_DATA.mainTitleLine1}
            <br className="hidden sm:inline" /> {SEWER_REPAIR_DATA.mainTitleLine2}
          </h2>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <OptimizedImage
                src={SEWER_REPAIR_DATA.image}
                alt={SEWER_REPAIR_DATA.imageAlt}
                width={756}
                height={567}
                className="w-full aspect-[4/3] object-cover rounded-[20px]"
              />
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-[17px] md:text-[18px] lg:text-[20px] font-bold text-[#0F2306] leading-[1.3] tracking-tight text-left max-w-[600px]">
                {SEWER_REPAIR_DATA.subHeadingLine1}
                <br className="hidden sm:inline" /> {SEWER_REPAIR_DATA.subHeadingLine2}
              </h3>

              <div className="mt-5 space-y-4 text-[16px] font-[450] text-[#0F2306]/90 leading-[1.6] max-w-[600px]">
                {SEWER_REPAIR_DATA.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-6 text-[15px] sm:text-[16px] font-semibold text-[#0F2306]">
                {SEWER_REPAIR_DATA.includesTitle}
              </p>

              <ul className="mt-4 pl-6 list-disc space-y-1.5 text-[15px] sm:text-[15.5px] font-[450] text-[#0F2306] leading-[1.58]">
                {SEWER_REPAIR_DATA.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-10 text-center text-[12.5px] sm:text-[13px] font-normal text-[#0F2306]">
            {SEWER_REPAIR_DATA.captionTitle}
          </p>
          <p className="mt-4 text-center text-[12px] sm:text-[12.5px] font-normal text-[#334155] max-w-[720px] mx-auto leading-[1.5]">
            {SEWER_REPAIR_DATA.captionNote}
          </p>
        </div>
      </section>

      {/* 3b. Blocked Drain Clearing & Kitchen/Bathroom Drainage */}
      <section className="bg-[#F6F9F4] border-y border-black/[0.04] py-14 sm:py-16 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-center max-w-[760px] mx-auto">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#002B5C] leading-[1.18] tracking-tight">
              Drain Cleaning, Choke Clearing &amp; Household Drainage
            </h2>
            <p className="mt-3 text-[15px] font-[450] text-[#475569] leading-[1.6]">
              From a choked kitchen sink or slow bathroom floor drain to damaged sewer outlets, we
              focus on diagnosing the cause first and applying the right level of work.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {DRAIN_DETAIL_CARDS.map((card) => (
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

          {/* Clear distinction: Routine Clearing vs Sewer Repair vs New Installation */}
          <div className="mt-10 bg-white rounded-[18px] p-6 sm:p-8 border border-[#E2E8F0]">
            <h3 className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] text-center mb-6">
              Routine Drain Clearing vs. Major Sewer Repair &amp; New Installation
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {DRAIN_VS_SEWER_COMPARISON.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#EBF2E7] rounded-[14px] p-5 border border-black/[0.04]"
                >
                  <span className="inline-block rounded-full bg-[#002B5C] text-white text-[12px] font-semibold px-3 py-1 mb-3">
                    {item.badge}
                  </span>
                  <h4 className="text-[17px] font-bold text-[#002B5C] leading-[1.3] mb-2">
                    {item.title}
                  </h4>
                  <p className="text-[13.5px] text-[#1E293B] leading-[1.55]">
                    <span className="font-semibold">Typical need:</span> {item.bestFor}
                  </p>
                  <p className="mt-2 text-[13.5px] text-[#374151] leading-[1.55]">
                    <span className="font-semibold">Scope:</span> {item.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-7 text-center text-[14px] text-[#334155] leading-[1.6]">
            Related bathroom fixtures:{' '}
            <AppLink
              href="/#service-wash-basin"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              wash basin outlets
            </AppLink>
            ,{' '}
            <AppLink
              href="/#service-toilet-flush"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              toilet &amp; flush tank services
            </AppLink>{' '}
            and{' '}
            <AppLink
              href="/#service-bathroom-fittings"
              className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
            >
              bathroom plumbing &amp; fittings
            </AppLink>
            .
          </p>
        </div>
      </section>

      {/* 3c. Monsoon Drainage Prevention for Patna Homes */}
      <section className="bg-[#FEFFFB] py-14 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <div className="bg-[#EBF2E7] rounded-[18px] p-6 sm:p-8 border border-black/[0.04]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-full bg-[#002B5C] text-white inline-flex items-center justify-center shrink-0">
                <CloudRain className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.25]">
                Common Monsoon Drainage Issues in Patna
              </h2>
            </div>
            <ul className="space-y-2.5 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
              {MONSOON_DRAINAGE_TIPS.commonIssues.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#002B5C] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-[18px] p-6 sm:p-8 border border-[#E2E8F0] shadow-sm">
            <h2 className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.25] mb-4">
              Practical Monsoon Prevention Tips
            </h2>
            <ul className="space-y-2.5 text-[14px] lg:text-[14.5px] text-[#374151] leading-[1.55]">
              {MONSOON_DRAINAGE_TIPS.preventionSteps.map((step) => (
                <li key={step} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#166534] mt-1 shrink-0" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13.5px] text-[#475569] leading-[1.55]">
              Need basement water removal? Explore{' '}
              <AppLink
                href="/installation-replacement#sump-pump-installation"
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                sump pump installation
              </AppLink>{' '}
              or schedule a pre-monsoon{' '}
              <AppLink
                href={ROUTE_REGISTRY['maintenance-inspection'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8]"
              >
                plumbing inspection
              </AppLink>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 4. Why Choose FIXIT PLUMBER for Drain & Sewer Services? */}
      <section className="bg-[#FEFFFB] py-10 sm:py-14 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[980px] mx-auto bg-[#C3D2BA] rounded-[16px] px-6 sm:px-14 lg:px-20 py-12 sm:py-16">
          <div className="text-center">
            <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.18] tracking-tight">
              Why Choose FIXIT PLUMBER
              <br className="hidden sm:inline" /> for Drain &amp; Sewer Services?
            </h2>
            <p className="mt-4 text-[14px] md:text-[14.5px] lg:text-[15px] font-[450] text-[#263B52] max-w-[580px] mx-auto leading-[1.55]">
              A well-functioning drainage and sewer system keeps your home safe, clean and
              comfortable. Here is why the right expertise makes a difference.
            </p>
          </div>

          <div className="mt-10 sm:mt-12 space-y-8 max-w-[740px] mx-auto">
            {WHY_CHOOSE_DRAIN_SEWER_ITEMS.map((item) => (
              <div key={item.id} className="flex items-start gap-5 sm:gap-6 text-left">
                <WhyDrainIcon type={item.id} />
                <div className="pt-0.5">
                  <h3 className="text-[17px] md:text-[18px] font-bold text-[#002B5C] leading-[1.3]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] lg:text-[14.5px] font-normal text-[#263B52] leading-[1.55]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. Drain & Sewer FAQs */}
      <ServiceFaqSection
        idPrefix="ds"
        heading="Drain & Sewer Services FAQs"
        faqs={DRAIN_SEWER_FAQS}
        backgroundClassName="bg-[#F6F9F4]"
      />

      {/* 5. Need Drainage or Sewer Line Services in Patna? */}
      <section className="bg-[#FEFFFB] pt-14 pb-20 sm:pb-24 px-5 sm:px-8 lg:px-14">
        <div className="max-w-[1320px] mx-auto bg-[#EBF2E7] rounded-[24px] px-6 sm:px-14 lg:px-20 py-12 sm:py-16">
          <h2 className="text-[26px] md:text-[30px] lg:text-[36px] font-extrabold text-[#0F2306] leading-[1.18] tracking-tight text-center">
            Need Drainage or Sewer Line Services in
            <br className="hidden sm:inline" /> Patna?
          </h2>

          <div className="mt-8 sm:mt-10 max-w-[720px] mx-auto text-left space-y-6 text-[16px] font-[450] text-[#0F2306] leading-[1.6]">
            <p>
              Whether you need a new drainage system,{' '}
              <AppLink
                href={ROUTE_REGISTRY['installation-replacement'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
              >
                sump pump and pipe installation
              </AppLink>
              ,{' '}
              <AppLink
                href={ROUTE_REGISTRY['new-construction'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
              >
                new construction or remodeling pipelines
              </AppLink>
              ,{' '}
              <AppLink
                href={ROUTE_REGISTRY['maintenance-inspection'].path}
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
              >
                routine plumbing inspections
              </AppLink>
              , or repair of a damaged sewer line,{' '}
              <AppLink
                href="/#contact"
                className="text-[#002B5C] font-semibold underline decoration-[#002B5C]/40 underline-offset-2 hover:text-[#135CB8] transition-colors"
              >
                contact FIXIT PLUMBER
              </AppLink>{' '}
              to discuss your plumbing requirements and service availability in Patna, Bihar.
            </p>
            <p>FIXIT PLUMBER – Practical Drainage &amp; Sewer Plumbing Solutions.</p>
          </div>
        </div>
      </section>

      <ServicePageConnectAndRelated currentPage="drain-sewer" showContactCtas={true} />
    </div>
  );
}
