import { ArrowRight, Home as HomeIcon, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../utils/seo';

export default function NotFound() {
  const { t } = useLanguage();
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on Narayani Pizza House & Cafe.',
  });

  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#FCF8F2] px-4 py-20">
      <div className="mx-auto max-w-lg text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B8202D] text-[#F8F0E3] shadow-lg">
          <UtensilsCrossed className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
          {t('notfound.eyebrow')}
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-bold text-[#282321] sm:text-5xl">
          {t('notfound.title')}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#777777] sm:text-base">
          {t('notfound.desc')}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B8202D] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
          >
            <HomeIcon className="h-4 w-4" aria-hidden="true" />
            <span>{t('notfound.home')}</span>
          </Link>
          <Link
            to="/menu"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-7 text-sm font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
          >
            <span>{t('notfound.menu')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
