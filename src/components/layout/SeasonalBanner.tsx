import { useState } from 'react';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

/**
 * Optional festival / seasonal banner controlled centrally from siteConfig.seasonalBanner.
 * Hidden by default (`enabled: false`) so no unverified promotions appear.
 */
export function SeasonalBanner() {
  const [dismissed, setDismissed] = useState(false);
  const { enabled, badge, message, ctaLabel, ctaTo } = siteConfig.seasonalBanner;

  if (!enabled || !message || dismissed) return null;

  return (
    <div className="border-b border-[#E7DAC8] bg-[#282321] text-[#F8F0E3]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          {badge && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#B8202D] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {badge}
            </span>
          )}
          <span className="text-[#F8F0E3]/90">{message}</span>
          {ctaTo && ctaLabel && (
            <Link
              to={ctaTo}
              className="inline-flex items-center gap-1 font-semibold text-white underline underline-offset-2 hover:text-[#F8F0E3]"
            >
              {ctaLabel}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          )}
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss seasonal notice"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#F8F0E3]/70 hover:bg-white/10 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
