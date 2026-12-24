import { ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OfferBanner() {
  return (
    <section className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#B8202D] text-white shadow-[0_24px_54px_-22px_rgba(184,32,45,0.5)]">
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative z-10 p-8 sm:p-12 lg:col-span-7 lg:p-14">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F0E3]">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                Combos &amp; Table Pairings
              </span>
              <h2 className="mt-5 font-editorial text-3xl font-bold leading-[1.12] tracking-[-0.015em] text-white sm:text-[2.65rem]">
                Made to Share Across the Table.
              </h2>
              <p className="mt-4 max-w-xl text-[0.96rem] leading-relaxed text-[#F8F0E3]/90 sm:text-base">
                Explore preview combo formats for evening duos, friend hangouts, and family pizza
                gatherings. Final promotional pricing and seasonal bundles will be published here
                once confirmed directly by the store.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/offers"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#F8F0E3] px-7 text-sm font-semibold text-[#B8202D] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  <span>View Combo Showcase</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/menu?category=combos"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Browse Combo Menu
                </Link>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[380px]">
              <img
                src="/images/offers/combo-share.jpg"
                alt="Illustrative photograph of a warm cheesy pizza slice being lifted for sharing"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#B8202D]/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#B8202D]/55 lg:via-transparent lg:to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
