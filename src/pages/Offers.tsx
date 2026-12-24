import { ArrowRight, CheckCircle2, Info, Sparkles, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/common/SectionHeading';
import { siteConfig } from '../config/site';
import { offersData } from '../data/offers';
import { usePageMeta } from '../utils/seo';

export default function Offers() {
  usePageMeta({
    title: 'Offers & Combo Showcase',
    description:
      'Explore editable combo formats, family gathering tables, student break slots, and seasonal specials at Narayani Pizza House & Cafe.',
  });

  const featuredOffer = offersData.find((offer) => offer.audience === 'featured');
  const otherOffers = offersData.filter((offer) => offer.audience !== 'featured');

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#EAE3DA] bg-[#F8F0E3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
            Offers &amp; Combos
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold tracking-[-0.02em] text-[#282321] sm:text-5xl">
            Better Together Around the Table.
          </h1>
          <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-[#777777] sm:text-base">
            Preview curated combo formats crafted for solo cafe stops, evening duos, friends, and
            family gatherings in Mangalwedha.
          </p>

          {siteConfig.verification.hasPlaceholderOffers && (
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#E7DAC8] bg-white px-4 py-3 text-xs leading-relaxed text-[#282321]/85 sm:max-w-2xl">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B8202D]" aria-hidden="true" />
              <span>
                <strong>No unverified discounts advertised:</strong> All cards below are editable
                promotional templates until Narayani Pizza House &amp; Cafe confirms live offers,
                validity dates, and combo pricing.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Featured Highlight */}
      {featuredOffer && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <div className="overflow-hidden rounded-[28px] bg-[#B8202D] text-white shadow-[0_24px_54px_-22px_rgba(184,32,45,0.42)]">
            <div className="grid items-center lg:grid-cols-12">
              <div className="p-8 sm:p-12 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F8F0E3]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {featuredOffer.badgeText}
                </span>
                <h2 className="mt-4 font-editorial text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {featuredOffer.title}
                </h2>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-[#F8F0E3]/90">
                  {featuredOffer.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[#F8F0E3]/95">
                  {featuredOffer.includedItems.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F8F0E3]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs text-[#F8F0E3]/75">{featuredOffer.statusNote}</p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to={
                      featuredOffer.linkedCategory
                        ? `/menu?category=${featuredOffer.linkedCategory}`
                        : '/menu'
                    }
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F8F0E3] px-6 text-sm font-semibold text-[#B8202D] transition-colors hover:bg-white"
                  >
                    <span>Explore Menu</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex h-11 items-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Confirm In-Store
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[420px]">
                <img
                  src={featuredOffer.image}
                  alt={featuredOffer.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Combo, Family, Student & Seasonal Showcase */}
      <section className="bg-[#FCF8F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bundle Categories"
            title="Combo, Family, Student & Seasonal Slots"
            description="Every card is powered by src/data/offers.ts so official offers can be published in minutes once finalized."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {otherOffers.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#EAE3DA] bg-white shadow-[0_10px_28px_-18px_rgba(40,35,33,0.14)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#F8F0E3]">
                  <img
                    src={offer.image}
                    alt={offer.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#282321]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F8F0E3] backdrop-blur-sm">
                    <Tag className="h-3 w-3" aria-hidden="true" />
                    {offer.badgeText}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B8202D]">
                    {offer.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#282321]">
                    {offer.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#777777]">
                    {offer.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#EAE3DA] pt-4 text-sm text-[#282321]/85">
                    {offer.includedItems.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B8202D]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 rounded-xl bg-[#FCF8F2] px-3.5 py-2.5 text-xs leading-relaxed text-[#777777]">
                    {offer.statusNote}
                  </p>

                  <div className="mt-5 pt-1">
                    <Link
                      to={offer.linkedCategory ? `/menu?category=${offer.linkedCategory}` : '/menu'}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8202D] transition-colors hover:text-[#971823]"
                    >
                      <span>Browse Related Menu</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
