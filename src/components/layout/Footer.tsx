import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  hasConfiguredInstagram,
  hasConfiguredPhone,
  hasConfiguredWhatsApp,
  siteConfig,
} from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';
import { categories } from '../../data/categories';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const phoneReady = hasConfiguredPhone();
  const whatsappReady = hasConfiguredWhatsApp();
  const instagramReady = hasConfiguredInstagram();

  return (
    <footer className="bg-[#1D1917] text-[#F8F0E3] print:hidden">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F0E3]/75">
              {siteConfig.tagline} Explore pizzas, hearty burgers, crisp sandwiches, golden fries,
              and refreshing cafe beverages in Shivaji Nagar, Mangalwedha.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {instagramReady ? (
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#F8F0E3] transition-colors hover:border-[#B8202D] hover:bg-[#B8202D]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  Instagram
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-[#F8F0E3]/55">
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  Instagram link pending
                </span>
              )}
              <a
                href={siteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#F8F0E3] transition-colors hover:border-[#F8F0E3]/40 hover:bg-white/10"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {t('home.getDirections')}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F0E3]/60">
              {t('footer.explore')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#F8F0E3]/80 transition-colors hover:text-white"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy"
                  className="text-[#F8F0E3]/80 transition-colors hover:text-white"
                >
                  {t('footer.privacy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Menu Categories */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F0E3]/60">
              {t('footer.menu')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/menu?category=${category.id}`}
                    className="text-[#F8F0E3]/80 transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F0E3]/60">
              {t('footer.visit')}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#F8F0E3]/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E06D75]" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E06D75]" aria-hidden="true" />
                {phoneReady ? (
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-white"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-[#F8F0E3]/60">Phone number to be confirmed by store</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E06D75]" aria-hidden="true" />
                {whatsappReady ? (
                  <a
                    href={buildGeneralWhatsAppUrl(siteConfig.contact.whatsappNumber)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp: {siteConfig.contact.whatsappDisplay}
                  </a>
                ) : (
                  <span className="text-[#F8F0E3]/60">
                    WhatsApp ordering number pending confirmation
                  </span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E06D75]" aria-hidden="true" />
                {siteConfig.contact.openingHours.length > 0 ? (
                  <div className="space-y-1">
                    {siteConfig.contact.openingHours.map((entry) => (
                      <p key={entry.days}>
                        {entry.days}: {entry.hours}
                      </p>
                    ))}
                  </div>
                ) : (
                  <span className="text-[#F8F0E3]/60">Opening hours to be confirmed by store</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-xs text-[#F8F0E3]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:justify-end">
            {(siteConfig.verification.hasPlaceholderPrices ||
              siteConfig.verification.hasIllustrativeImages) && (
              <p>
                Preview notice: sample prices, combo templates &amp; illustrative photos displayed
                until owner confirms final details.
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
