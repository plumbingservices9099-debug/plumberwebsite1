import { Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { ServiceBreadcrumb } from '../components/ServiceSubpageFooterLinks';
import {
  BUSINESS_EMAIL,
  BUSINESS_EMAIL_LINK,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_LINK,
} from '../data/plumbingData';

const EFFECTIVE_DATE = 'December 27, 2026';

export function PrivacyPolicyPage() {
  return (
    <div className="bg-[#EBF2E7] text-[#111827] overflow-x-hidden">
      <ServiceBreadcrumb currentPage="privacy-policy" />

      <section className="py-10 sm:py-14 px-5 sm:px-8 lg:px-14">
        <article className="max-w-[920px] mx-auto bg-white rounded-[20px] p-6 sm:p-10 lg:p-12 shadow-sm border border-[#002B5C]/10">
          {/* Page Header */}
          <header className="border-b border-[#002B5C]/12 pb-6 sm:pb-8">
            <p className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.16em] uppercase text-[#135CB8]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Privacy &amp; Transparency</span>
            </p>
            <h1 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-extrabold text-[#002B5C] leading-[1.15] tracking-tight">
              Privacy Policy
            </h1>
            <p className="mt-3 text-[15px] sm:text-[16px] font-[450] text-[#334155] leading-[1.65]">
              This Privacy Policy explains how <strong>FIXIT PLUMBER</strong> handles information
              when you visit{' '}
              <a
                href="https://www.fixitplumber.in/"
                className="text-[#135CB8] font-medium underline underline-offset-2 hover:text-[#002B5C] break-all"
              >
                https://www.fixitplumber.in/
              </a>
              . It is written to reflect how the website actually works today.
            </p>
            <p className="mt-3 text-[13.5px] font-semibold text-[#475569]">
              Effective Date: {EFFECTIVE_DATE}
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] sm:text-[15.5px] text-[#1F2937] leading-[1.7]">
            {/* A. Business Identity */}
            <section aria-labelledby="pp-business">
              <h2
                id="pp-business"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                1. About FIXIT PLUMBER
              </h2>
              <p>
                FIXIT PLUMBER is a local service-area plumbing business led by Rishav Kumar in
                Patna, Bihar, India. There is no customer-facing office address published on this
                website.
              </p>
              <ul className="mt-3 space-y-1.5 pl-5 list-disc text-[#334155]">
                <li>
                  <strong className="text-[#111827]">Business Name:</strong> FIXIT PLUMBER
                </li>
                <li>
                  <strong className="text-[#111827]">Service Area:</strong> Patna, Bihar, India
                </li>
                <li>
                  <strong className="text-[#111827]">Website:</strong>{' '}
                  <a
                    href="https://www.fixitplumber.in/"
                    className="text-[#135CB8] underline underline-offset-2 hover:text-[#002B5C] break-all"
                  >
                    https://www.fixitplumber.in/
                  </a>
                </li>
                <li>
                  <strong className="text-[#111827]">Phone:</strong>{' '}
                  <a
                    href={BUSINESS_PHONE_TEL}
                    className="text-[#135CB8] underline underline-offset-2 hover:text-[#002B5C] tabular-nums"
                  >
                    +91 {BUSINESS_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <strong className="text-[#111827]">Email:</strong>{' '}
                  <a
                    href={BUSINESS_EMAIL_LINK}
                    className="text-[#135CB8] underline underline-offset-2 hover:text-[#002B5C] break-all"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </li>
              </ul>
            </section>

            {/* B. Information Users May Provide */}
            <section aria-labelledby="pp-info">
              <h2
                id="pp-info"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                2. Information You May Provide
              </h2>
              <p>
                You can browse this website without creating an account or submitting personal
                details. If you choose to use the{' '}
                <AppLink
                  href="/#contact"
                  className="text-[#135CB8] font-medium underline underline-offset-2 hover:text-[#002B5C]"
                >
                  contact request form
                </AppLink>
                , the form asks for the following details so you can describe your plumbing need:
              </p>
              <ul className="mt-3 space-y-1.5 pl-5 list-disc text-[#334155]">
                <li>Full name</li>
                <li>Mobile number</li>
                <li>Required plumbing service</li>
                <li>Location or area in Patna</li>
                <li>Description of the plumbing problem</li>
              </ul>
              <p className="mt-3">
                This website does <strong>not</strong> have a backend form-submission server or
                database, and it does not store these form entries on a FIXIT PLUMBER server. You
                may also choose to share information directly if you call us, email us, or message
                us on WhatsApp.
              </p>
            </section>

            {/* C. WhatsApp Communication */}
            <section aria-labelledby="pp-whatsapp">
              <h2
                id="pp-whatsapp"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                3. WhatsApp Communication
              </h2>
              <p>
                When you submit the contact form, the page validates your inputs inside your
                browser and prepares a pre-filled WhatsApp message link containing the details you
                entered. Nothing is sent automatically by the website. You choose whether to open
                WhatsApp and press send.
              </p>
              <p className="mt-3">
                Once you open WhatsApp or message us through WhatsApp, your message and account
                information are handled by WhatsApp (Meta) under WhatsApp&apos;s own privacy policy
                and terms, which FIXIT PLUMBER does not control.
              </p>
            </section>

            {/* D. Review Page */}
            <section aria-labelledby="pp-review">
              <h2
                id="pp-review"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                4. Review Page &amp; External Links
              </h2>
              <p>
                On the{' '}
                <AppLink
                  href="/review"
                  className="text-[#135CB8] font-medium underline underline-offset-2 hover:text-[#002B5C]"
                >
                  Review page
                </AppLink>
                :
              </p>
              <ul className="mt-3 space-y-1.5 pl-5 list-disc text-[#334155]">
                <li>
                  Sample review drafts are assembled locally inside your browser in English or
                  Hindi based on the options you tap.
                </li>
                <li>
                  You can edit the draft inside your browser; edited text is not sent to a FIXIT
                  PLUMBER server.
                </li>
                <li>
                  Review text is copied to your device clipboard only when you click the Copy,
                  Google Review, or Justdial Review button.
                </li>
                <li>
                  Clicking external buttons takes you to third-party services—Google Review,
                  Justdial Review, WhatsApp, or ChatGPT—each of which handles any data you submit
                  there under its own privacy policy.
                </li>
              </ul>
            </section>

            {/* E. Browser Storage */}
            <section aria-labelledby="pp-storage">
              <h2
                id="pp-storage"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                5. Browser Storage (Not Cookies)
              </h2>
              <p>
                This website does <strong>not</strong> set browser cookies and does not use{' '}
                <code>localStorage</code> or <code>IndexedDB</code>. It uses only two temporary{' '}
                <strong>session storage</strong> entries inside your browser, which normally end
                with the tab or browser session (though browser session restoration may preserve
                session data):
              </p>
              <div className="mt-4 overflow-x-auto rounded-[12px] border border-[#002B5C]/12">
                <table className="w-full min-w-[460px] text-left text-[14px] border-collapse">
                  <thead>
                    <tr className="bg-[#EEF3EB] text-[#002B5C]">
                      <th className="py-3 px-4 font-bold border-b border-[#002B5C]/12">
                        Purpose
                      </th>
                      <th className="py-3 px-4 font-bold border-b border-[#002B5C]/12">
                        What It Keeps
                      </th>
                      <th className="py-3 px-4 font-bold border-b border-[#002B5C]/12">
                        Personal Info?
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[#334155]">
                    <tr className="border-b border-[#002B5C]/10">
                      <td className="py-3 px-4 font-medium text-[#111827]">
                        Review draft variety
                      </td>
                      <td className="py-3 px-4">
                        A small number so refreshing the Review page picks a different starting
                        wording.
                      </td>
                      <td className="py-3 px-4">No</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-[#111827]">
                        Page-load recovery
                      </td>
                      <td className="py-3 px-4">
                        The last page path and a short timestamp to prevent repeat reloads if a
                        page file fails to load.
                      </td>
                      <td className="py-3 px-4">No</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-[14px] text-[#475569]">
                Your name, mobile number, location, problem description, and review text are never
                saved in browser storage by this website.
              </p>
            </section>

            {/* F. Analytics and Tracking */}
            <section aria-labelledby="pp-analytics">
              <h2
                id="pp-analytics"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                6. Analytics, Tracking &amp; Hosting
              </h2>
              <p>
                Based on a review of this website&apos;s code, no analytics scripts, advertising
                pixels, session-recording tools, or third-party tracking scripts are installed on
                this site. Fonts and images are served from the website itself rather than external
                font or content networks.
              </p>
              <p className="mt-3">
                Standard web hosting infrastructure that delivers the website may automatically
                process basic connection information (such as your IP address, requested page, and
                browser type) as part of normal website delivery and security. Additionally, after
                you leave this website via an external link (such as WhatsApp, Google, Justdial, or
                ChatGPT), those third-party services may collect information according to their own
                policies.
              </p>
            </section>

            {/* G. Data Retention and Deletion */}
            <section aria-labelledby="pp-retention">
              <h2
                id="pp-retention"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                7. Data Retention &amp; Deletion
              </h2>
              <p>
                Because this website does not store contact form entries or review drafts on its
                own server, FIXIT PLUMBER does not hold a website database of submitted form data.
                Temporary browser session storage normally ends when the browser tab or session
                closes, although browser session restoration may preserve session data. You can
                also clear it through your browser settings.
              </p>
              <p className="mt-3">
                If you send us information directly by phone call, SMS, email, or WhatsApp, we keep
                it only as needed to respond to your service inquiry or follow up on your plumbing
                work. No fixed retention period is published here. Please note that FIXIT PLUMBER
                cannot delete records stored independently by WhatsApp, Google, Justdial, or
                ChatGPT; you would need to manage or request deletion directly through those
                platforms.
              </p>
            </section>

            {/* H. Updates & Notice */}
            <section aria-labelledby="pp-updates">
              <h2
                id="pp-updates"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight mb-3"
              >
                8. Changes to This Policy &amp; Important Note
              </h2>
              <p>
                If the website&apos;s features, contact options, or data practices change in the
                future, this page should be updated along with its effective date.
              </p>
              <p className="mt-3 text-[14.5px] text-[#475569] bg-[#F8FAF6] border border-[#002B5C]/10 rounded-[12px] p-4">
                <strong>Note:</strong> This Privacy Policy is an informational summary of how the
                FIXIT PLUMBER website currently operates. It is not a substitute for formal legal
                advice and does not claim certification under any specific law or framework. Before
                relying on it as a formal compliance document, it should be reviewed by a qualified
                legal professional.
              </p>
            </section>

            {/* I. Contact */}
            <section
              aria-labelledby="pp-contact"
              className="bg-[#EEF3EB] border border-[#96A292]/70 rounded-[16px] p-5 sm:p-6"
            >
              <h2
                id="pp-contact"
                className="text-[20px] sm:text-[22px] font-bold text-[#002B5C] leading-[1.3] tracking-tight"
              >
                9. Contact for Privacy Questions
              </h2>
              <p className="mt-2 text-[#334155]">
                If you have questions about how your inquiry information is handled, or would like
                us to remove a direct email or message inquiry from our own records where possible,
                please reach out to FIXIT PLUMBER directly:
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_PHONE_TEL}
                  className="bg-[#002B5C] text-white hover:bg-[#0B3C75] rounded-full px-5 py-2.5 min-h-[44px] text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center gap-2 transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>+91 {BUSINESS_PHONE_DISPLAY}</span>
                </a>
                <a
                  href={BUSINESS_EMAIL_LINK}
                  className="bg-white text-[#002B5C] border border-[#002B5C]/20 hover:bg-[#F3F6F1] rounded-full px-5 py-2.5 min-h-[44px] text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center gap-2 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_EMAIL}</span>
                </a>
                <a
                  href={BUSINESS_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#137A39] text-white hover:bg-[#0E632D] rounded-full px-5 py-2.5 min-h-[44px] text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
              <p className="mt-4 text-[13.5px] text-[#334155]">
                Need plumbing assistance? Visit our{' '}
                <AppLink
                  href="/#contact"
                  className="text-[#002B5C] font-semibold underline underline-offset-2 hover:text-[#135CB8]"
                >
                  Contact section
                </AppLink>{' '}
                or return to the{' '}
                <AppLink
                  href="/"
                  className="text-[#002B5C] font-semibold underline underline-offset-2 hover:text-[#135CB8]"
                >
                  Home page
                </AppLink>
                .
              </p>
            </section>
          </div>
        </article>
      </section>
    </div>
  );
}
