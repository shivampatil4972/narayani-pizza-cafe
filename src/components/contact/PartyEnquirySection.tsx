import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Users } from 'lucide-react';
import { hasConfiguredWhatsApp, siteConfig } from '../../config/site';
import type { PartyEnquiryFormData } from '../../types';
import {
  buildPartyEnquiryMessage,
  buildWhatsAppUrl,
  validatePartyEnquiryForm,
  type PartyValidationErrors,
} from '../../utils/whatsapp';
import { SectionHeading } from '../common/SectionHeading';

const initialState: PartyEnquiryFormData = {
  contactName: '',
  phoneNumber: '',
  occasion: 'Birthday Celebration',
  guestCount: '',
  preferredDate: '',
  notes: '',
};

const occasions = [
  'Birthday Celebration',
  'Family Gathering',
  'College / Friends Event',
  'Office / Team Order',
  'Other',
];

export function PartyEnquirySection() {
  const [form, setForm] = useState<PartyEnquiryFormData>(initialState);
  const [errors, setErrors] = useState<PartyValidationErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const whatsappReady = hasConfiguredWhatsApp();
  const message = useMemo(() => buildPartyEnquiryMessage(form), [form]);

  const updateField = <K extends keyof PartyEnquiryFormData>(
    key: K,
    value: PartyEnquiryFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    setSubmitted(false);
  };

  const handleCopy = async () => {
    const validation = validatePartyEnquiryForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setSubmitted(true);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validatePartyEnquiryForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (whatsappReady) {
      window.open(
        buildWhatsAppUrl(siteConfig.contact.whatsappNumber, message),
        '_blank',
        'noopener,noreferrer'
      );
    }
    setSubmitted(true);
  };

  return (
    <section
      id="party-enquiry"
      className="border-y border-[#EAE3DA] bg-[#FCF8F2] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Group & Celebrations"
            title="Party & Bulk Order Enquiry"
            description="Planning a birthday, family dinner, or college gathering in Mangalwedha? Send a quick structured enquiry over WhatsApp so the cafe can confirm availability and group pricing."
          />
          <div className="mt-6 rounded-2xl border border-[#E7DAC8] bg-white p-5 text-sm leading-relaxed text-[#777777]">
            <p className="flex items-center gap-2 font-semibold text-[#282321]">
              <Users className="h-4 w-4 text-[#B8202D]" aria-hidden="true" />
              How bulk enquiries work
            </p>
            <p className="mt-2">
              This form does not book or charge anything automatically. After tapping the button,
              press <strong>Send</strong> in WhatsApp — bookings are confirmed only after{' '}
              {siteConfig.businessName} replies.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-3xl border border-[#E7DAC8] bg-white p-6 shadow-[0_14px_38px_-22px_rgba(40,35,33,0.16)] sm:p-8 lg:col-span-7"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="party-name" className="mb-1 block text-xs font-semibold text-[#282321]">
                Your Name <span className="text-[#B8202D]">*</span>
              </label>
              <input
                id="party-name"
                type="text"
                value={form.contactName}
                onChange={(e) => updateField('contactName', e.target.value)}
                placeholder="Full name"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#282321] focus:outline-none ${
                  errors.contactName
                    ? 'border-[#B8202D]'
                    : 'border-[#E7DAC8] focus:border-[#B8202D]'
                }`}
              />
              {errors.contactName && (
                <p className="mt-1 text-xs text-[#B8202D]" role="alert">
                  {errors.contactName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="party-phone" className="mb-1 block text-xs font-semibold text-[#282321]">
                Mobile Number <span className="text-[#B8202D]">*</span>
              </label>
              <input
                id="party-phone"
                type="tel"
                value={form.phoneNumber}
                onChange={(e) => updateField('phoneNumber', e.target.value)}
                placeholder="10-digit mobile number"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#282321] focus:outline-none ${
                  errors.phoneNumber
                    ? 'border-[#B8202D]'
                    : 'border-[#E7DAC8] focus:border-[#B8202D]'
                }`}
              />
              {errors.phoneNumber && (
                <p className="mt-1 text-xs text-[#B8202D]" role="alert">
                  {errors.phoneNumber}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="party-occasion" className="mb-1 block text-xs font-semibold text-[#282321]">
                Occasion
              </label>
              <select
                id="party-occasion"
                value={form.occasion}
                onChange={(e) => updateField('occasion', e.target.value)}
                className="w-full rounded-xl border border-[#E7DAC8] bg-white px-3 py-2.5 text-sm text-[#282321] focus:border-[#B8202D] focus:outline-none"
              >
                {occasions.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="party-guests" className="mb-1 block text-xs font-semibold text-[#282321]">
                Guests <span className="text-[#B8202D]">*</span>
              </label>
              <input
                id="party-guests"
                type="number"
                min={5}
                value={form.guestCount}
                onChange={(e) => updateField('guestCount', e.target.value)}
                placeholder="e.g., 15"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#282321] focus:outline-none ${
                  errors.guestCount
                    ? 'border-[#B8202D]'
                    : 'border-[#E7DAC8] focus:border-[#B8202D]'
                }`}
              />
              {errors.guestCount && (
                <p className="mt-1 text-xs text-[#B8202D]" role="alert">
                  {errors.guestCount}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="party-date" className="mb-1 block text-xs font-semibold text-[#282321]">
                Preferred Date
              </label>
              <input
                id="party-date"
                type="date"
                value={form.preferredDate}
                onChange={(e) => updateField('preferredDate', e.target.value)}
                className="w-full rounded-xl border border-[#E7DAC8] bg-white px-3 py-2.5 text-sm text-[#282321] focus:border-[#B8202D] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="party-notes" className="mb-1 block text-xs font-semibold text-[#282321]">
              Menu Preferences <span className="font-normal text-[#777777]">(optional)</span>
            </label>
            <textarea
              id="party-notes"
              rows={3}
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
              placeholder="Preferred pizzas, burgers, sandwiches, drinks, pickup or dine-in time..."
              className="w-full resize-none rounded-xl border border-[#E7DAC8] px-3.5 py-2.5 text-sm text-[#282321] focus:border-[#B8202D] focus:outline-none"
            />
          </div>

          {submitted && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900" role="status">
              {whatsappReady
                ? 'WhatsApp opened with your enquiry details. Press Send inside WhatsApp to deliver it to Narayani.'
                : 'Your enquiry message has been validated and is ready to copy below.'}
            </div>
          )}

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1E6E3E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#185B33]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>
                {whatsappReady ? 'Send Enquiry on WhatsApp' : 'Validate Enquiry Message'}
              </span>
              {whatsappReady && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-5 text-xs font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1D7F38]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
