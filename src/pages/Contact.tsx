import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { StoreStatusBadge } from '../components/common/StoreStatusBadge';
import { WhatsAppButton } from '../components/common/WhatsAppButton';
import { FaqSection } from '../components/contact/FaqSection';
import { PartyEnquirySection } from '../components/contact/PartyEnquirySection';
import {
  hasConfiguredGoogleReview,
  hasConfiguredInstagram,
  hasConfiguredPhone,
  hasConfiguredWhatsApp,
  siteConfig,
} from '../config/site';
import { useCart } from '../hooks/useCart';
import { usePageMeta } from '../utils/seo';

export default function Contact() {
  usePageMeta({
    title: 'Contact & Directions',
    description:
      'Find Narayani Pizza House & Cafe at Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur, Maharashtra – 413305. Get map directions and ordering details.',
  });

  const { openDrawer, totalItems } = useCart();
  const phoneReady = hasConfiguredPhone();
  const whatsappReady = hasConfiguredWhatsApp();
  const instagramReady = hasConfiguredInstagram();
  const googleReviewReady = hasConfiguredGoogleReview();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAE3DA] bg-[#F8F0E3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
            Contact &amp; Location
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold tracking-[-0.02em] text-[#282321] sm:text-5xl">
            Visit {siteConfig.businessName}.
          </h1>
          <div className="mt-4">
            <StoreStatusBadge />
          </div>
          <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-[#777777] sm:text-base">
            Only verified location details are published here. Phone, WhatsApp, opening hours, and
            Instagram links activate automatically once updated in{' '}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#282321]">
              src/config/site.ts
            </code>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#EAE3DA] bg-[#FCF8F2] p-7">
              <h2 className="font-editorial text-2xl font-semibold text-[#282321]">
                {siteConfig.businessName}
              </h2>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">Full Address</p>
                    <p className="mt-1 leading-relaxed text-[#777777]">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">Phone Number</p>
                    {phoneReady ? (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                        className="mt-1 inline-block font-medium text-[#B8202D] hover:underline"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    ) : (
                      <p className="mt-1 text-[#777777]">
                        Pending owner confirmation (set <code className="font-mono text-xs">VITE_BUSINESS_PHONE</code>).
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8F4EC] text-[#1E6E3E]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">WhatsApp</p>
                    {whatsappReady ? (
                      <p className="mt-1 font-medium text-[#1E6E3E] tabular-nums">
                        {siteConfig.contact.whatsappDisplay}
                      </p>
                    ) : (
                      <p className="mt-1 text-[#777777]">
                        Pending owner confirmation (set <code className="font-mono text-xs">VITE_WHATSAPP_NUMBER</code>).
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">Opening Hours</p>
                    {siteConfig.contact.openingHours.length > 0 ? (
                      <ul className="mt-1 space-y-1 text-[#777777]">
                        {siteConfig.contact.openingHours.map((entry) => (
                          <li key={entry.days}>
                            <strong className="font-medium text-[#282321]">{entry.days}:</strong>{' '}
                            {entry.hours}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-[#777777]">
                        Opening timings will be listed once confirmed by the store.
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">Instagram</p>
                    {instagramReady ? (
                      <a
                        href={siteConfig.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 font-medium text-[#B8202D] hover:underline"
                      >
                        Follow on Instagram
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-1 text-[#777777]">
                        Social profile link pending confirmation (set{' '}
                        <code className="font-mono text-xs">VITE_INSTAGRAM_URL</code>).
                      </p>
                    )}
                  </div>
                </li>
              </ul>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3">
                {phoneReady ? (
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Now
                  </a>
                ) : (
                  <span
                    className="inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-6 text-sm font-semibold text-[#777777]"
                    aria-disabled="true"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Now (Number Pending)
                  </span>
                )}

                <WhatsAppButton variant="solid" label="Message on WhatsApp" className="h-11" />

                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-6 text-sm font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Open Directions in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {googleReviewReady && (
                  <a
                    href={siteConfig.contact.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#B8202D]/30 bg-[#FAECEE] px-6 text-sm font-semibold text-[#B8202D] transition-colors hover:bg-[#B8202D] hover:text-white"
                  >
                    <Star className="h-4 w-4" aria-hidden="true" />
                    <span>Rate Us on Google</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Order Bag Reminder Card */}
            <div className="rounded-3xl border border-[#EAE3DA] bg-[#282321] p-6 text-[#F8F0E3]">
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E56A75]" aria-hidden="true" />
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-white">
                    Ready to Build a WhatsApp Order?
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F8F0E3]/80">
                    Open your bag to review items, choose pickup or delivery, and generate a clean
                    order message. Orders are confirmed only when the cafe replies in WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={openDrawer}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#B8202D] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#971823]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Order Bag ({totalItems})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map Column */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex-1 overflow-hidden rounded-3xl border border-[#EAE3DA] bg-[#F8F0E3] shadow-[0_18px_46px_-26px_rgba(40,35,33,0.18)]">
              <iframe
                title="Google Map showing Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur"
                src={siteConfig.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[420px] w-full border-0 lg:min-h-[600px]"
                allowFullScreen
              />
            </div>
            {!siteConfig.maps.hasOwnerPin && (
              <p className="mt-3 text-xs text-[#777777]">
                Note: Map centers on the verified address text (Old Water Tank, Shivaji Nagar,
                Mangalwedha – 413305). Replace <code className="font-mono">VITE_GOOGLE_MAPS_EMBED_URL</code>{' '}
                with your exact Google Business pin iframe URL once verified.
              </p>
            )}
          </div>
        </div>
      </section>

      <PartyEnquirySection />

      <FaqSection />
    </div>
  );
}
