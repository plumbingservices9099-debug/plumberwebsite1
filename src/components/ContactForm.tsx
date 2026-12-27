import { useState, useEffect, useRef, FormEvent } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import {
  BUSINESS_WHATSAPP_URL,
  HOME_SERVICE_AREAS,
  PLUMBING_SERVICES,
  WHATSAPP_REQUEST_SERVICES,
} from '../data/plumbingData';
import { WhatsAppLogoIcon } from './Icons';

interface ContactFormProps {
  selectedService: string;
  contactIntent: 'call' | 'whatsapp' | 'request' | null;
}

type ContactFieldKey =
  | 'fullName'
  | 'mobileNumber'
  | 'plumbingService'
  | 'customerLocation'
  | 'problemDescription';

export function ContactForm({ selectedService }: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState(selectedService || '');
  const [location, setLocation] = useState('');
  const [problem, setProblem] = useState('');
  const [error, setError] = useState('');
  const [invalidFields, setInvalidFields] = useState<Partial<Record<ContactFieldKey, boolean>>>({});
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedMobile = mobile.trim();
    const trimmedService = service.trim();
    const trimmedLocation = location.trim();
    const trimmedProblem = problem.trim();

    const missing: Partial<Record<ContactFieldKey, boolean>> = {};
    if (!trimmedName) missing.fullName = true;
    if (!trimmedMobile) missing.mobileNumber = true;
    if (!trimmedService) missing.plumbingService = true;
    if (!trimmedLocation) missing.customerLocation = true;
    if (!trimmedProblem) missing.problemDescription = true;

    if (Object.keys(missing).length > 0) {
      setInvalidFields(missing);
      setError('Please fill in all required (*) fields before sending your request on WhatsApp.');
      setLastWhatsAppUrl('');
      const firstInvalidId = Object.keys(missing)[0];
      if (firstInvalidId && typeof document !== 'undefined') {
        const target = document.getElementById(firstInvalidId);
        if (target) {
          target.focus();
        } else {
          errorRef.current?.focus();
        }
      }
      return;
    }

    const digitsOnly = trimmedMobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setInvalidFields({ mobileNumber: true });
      setError('Please enter a valid mobile number (10 to 15 digits).');
      setLastWhatsAppUrl('');
      if (typeof document !== 'undefined') {
        document.getElementById('mobileNumber')?.focus();
      }
      return;
    }

    setInvalidFields({});
    setError('');

    const formattedMessage = [
      'Hello FIXIT PLUMBER,',
      '',
      'I would like to request plumbing assistance.',
      '',
      `Name: ${trimmedName}`,
      `Mobile Number: ${trimmedMobile}`,
      `Required Service: ${trimmedService}`,
      `Location: ${trimmedLocation}`,
      `Problem Description: ${trimmedProblem}`,
      '',
      'Please contact me regarding my plumbing service request.',
      '',
      'Thank you.',
    ].join('\n');

    const whatsappUrl = `${BUSINESS_WHATSAPP_URL}?text=${encodeURIComponent(formattedMessage)}`;
    if (!whatsappUrl.startsWith('https://wa.me/')) {
      setError('Unable to prepare the WhatsApp request link. Please call us directly.');
      setLastWhatsAppUrl('');
      return;
    }
    setLastWhatsAppUrl(whatsappUrl);

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="bg-[#EEF2EB] border border-[#96A292] rounded-[18px] p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <h3 className="text-[20px] sm:text-[22px] lg:text-[24px] font-bold text-[#002B5C] leading-[1.25] tracking-tight">
          Send a WhatsApp Message Request
        </h3>
        <p className="mt-2 text-[14px] md:text-[14.5px] lg:text-[15px] font-[450] text-[#374151] leading-[1.58]">
          Need plumbing assistance? Fill out the form below and send your service request directly
          to FIXIT PLUMBER on WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {error && (
          <div
            ref={errorRef}
            id="contact-form-error"
            role="alert"
            tabIndex={-1}
            className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-[13px] text-red-700 font-medium"
          >
            {error}
          </div>
        )}

        {/* 1. Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-[12px] font-semibold text-[#1F2937] mb-1.5">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            aria-required="true"
            aria-invalid={invalidFields.fullName ? 'true' : undefined}
            aria-describedby={invalidFields.fullName && error ? 'contact-form-error' : undefined}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (invalidFields.fullName) setInvalidFields((prev) => ({ ...prev, fullName: false }));
            }}
            placeholder="Enter your full name"
            className="w-full h-11 px-3 rounded-md bg-white/85 border border-[#64748B] text-sm text-[#111827] placeholder:text-[#525B66] focus:outline-none focus:ring-2 focus:ring-[#065F96]"
          />
        </div>

        {/* 2. Mobile Number */}
        <div>
          <label htmlFor="mobileNumber" className="block text-[12px] font-semibold text-[#1F2937] mb-1.5">
            Mobile Number *
          </label>
          <div className="flex items-center h-11 px-3 rounded-md bg-white/85 border border-[#64748B] focus-within:ring-2 focus-within:ring-[#065F96]">
            <span className="flex items-center gap-1.5 pr-2.5 mr-2.5 border-r border-[#64748B]/40 text-xs font-medium text-[#374151] select-none shrink-0">
              <span aria-hidden="true">🇮🇳</span>
              <span>+91</span>
            </span>
            <input
              id="mobileNumber"
              name="mobileNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              maxLength={20}
              required
              aria-required="true"
              aria-invalid={invalidFields.mobileNumber ? 'true' : undefined}
              aria-describedby={invalidFields.mobileNumber && error ? 'contact-form-error' : undefined}
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                if (invalidFields.mobileNumber) {
                  setInvalidFields((prev) => ({ ...prev, mobileNumber: false }));
                }
              }}
              placeholder="Enter your mobile number"
              className="w-full bg-transparent text-sm text-[#111827] placeholder:text-[#525B66] focus:outline-none"
            />
          </div>
        </div>

        {/* 3. Select Your Service */}
        <div>
          <label
            htmlFor="plumbingService"
            className="block text-[12px] font-semibold text-[#1F2937] mb-1.5"
          >
            Select Your Service *
          </label>
          <div className="relative">
            <select
              id="plumbingService"
              name="plumbingService"
              required
              aria-required="true"
              aria-invalid={invalidFields.plumbingService ? 'true' : undefined}
              aria-describedby={invalidFields.plumbingService && error ? 'contact-form-error' : undefined}
              value={service}
              onChange={(e) => {
                setService(e.target.value);
                if (invalidFields.plumbingService) {
                  setInvalidFields((prev) => ({ ...prev, plumbingService: false }));
                }
              }}
              className="w-full h-11 pl-3 pr-9 rounded-md bg-white/85 border border-[#64748B] text-sm text-[#111827] appearance-none focus:outline-none focus:ring-2 focus:ring-[#065F96]"
            >
              <option value="">Choose a plumbing service</option>
              <optgroup label="Main Plumbing Services">
                {WHATSAPP_REQUEST_SERVICES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Specific Plumbing Services">
                {PLUMBING_SERVICES.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </optgroup>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-4 h-4 text-[#475569] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>
        </div>

        {/* 4. Your Location / Area */}
        <div>
          <label
            htmlFor="customerLocation"
            className="block text-[12px] font-semibold text-[#1F2937] mb-1.5"
          >
            Your Location / Area *
          </label>
          <input
            id="customerLocation"
            name="customerLocation"
            type="text"
            autoComplete="address-level2"
            maxLength={150}
            required
            aria-required="true"
            aria-invalid={invalidFields.customerLocation ? 'true' : undefined}
            aria-describedby={invalidFields.customerLocation && error ? 'contact-form-error' : undefined}
            list="patna-area-options"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (invalidFields.customerLocation) {
                setInvalidFields((prev) => ({ ...prev, customerLocation: false }));
              }
            }}
            placeholder="e.g., Boring Road, Kankarbagh, Patna"
            className="w-full h-11 px-3 rounded-md bg-white/85 border border-[#64748B] text-sm text-[#111827] placeholder:text-[#525B66] focus:outline-none focus:ring-2 focus:ring-[#065F96]"
          />
          <datalist id="patna-area-options">
            {HOME_SERVICE_AREAS.map((areaName) => (
              <option key={areaName} value={areaName} />
            ))}
          </datalist>
        </div>

        {/* 5. Describe Your Plumbing Problem */}
        <div>
          <label
            htmlFor="problemDescription"
            className="block text-[12px] font-semibold text-[#1F2937] mb-1.5"
          >
            Describe Your Plumbing Problem *
          </label>
          <textarea
            id="problemDescription"
            name="problemDescription"
            maxLength={1500}
            required
            aria-required="true"
            aria-invalid={invalidFields.problemDescription ? 'true' : undefined}
            aria-describedby={invalidFields.problemDescription && error ? 'contact-form-error' : undefined}
            rows={4}
            value={problem}
            onChange={(e) => {
              setProblem(e.target.value);
              if (invalidFields.problemDescription) {
                setInvalidFields((prev) => ({ ...prev, problemDescription: false }));
              }
            }}
            placeholder="Please describe your plumbing issue..."
            className="w-full p-3 rounded-md bg-white/85 border border-[#64748B] text-sm text-[#111827] placeholder:text-[#525B66] focus:outline-none focus:ring-2 focus:ring-[#065F96] resize-y"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#137A39] hover:bg-[#0E632D] text-white rounded-full py-3.5 px-6 text-[13.5px] sm:text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 shadow-sm transition-colors cursor-pointer"
        >
          <WhatsAppLogoIcon className="w-4 h-4 shrink-0" />
          <span>Send Request on WhatsApp</span>
        </button>

        {lastWhatsAppUrl && (
          <div className="pt-1 text-center text-[12.5px] text-[#374151]">
            WhatsApp did not open automatically?{' '}
            <a
              href={lastWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#002B5C] underline inline-flex items-center gap-1 hover:text-[#135CB8]"
            >
              <span>Click here to open WhatsApp</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
