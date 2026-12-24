import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';

export function AnnouncementBar() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#B8202D] text-white print:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 overflow-hidden px-4 py-2 text-center text-[12px] font-medium tracking-[0.01em] sm:px-6">
        <span className="inline-flex min-w-0 items-center gap-1.5 sm:whitespace-normal">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F8F0E3]" aria-hidden="true" />
          <span className="truncate sm:whitespace-normal">{t('announcement.text')}</span>
        </span>
        <Link
          to={siteConfig.announcement.ctaTo}
          className="hidden shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F8F0E3] transition-colors hover:bg-white/25 sm:inline-flex"
        >
          {t('announcement.cta')}
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
