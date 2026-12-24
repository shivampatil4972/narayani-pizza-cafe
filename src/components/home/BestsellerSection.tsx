import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { menuItems } from '../../data/menu';
import { SectionHeading } from '../common/SectionHeading';
import { FoodCard } from '../menu/FoodCard';

export function BestsellerSection() {
  const { t } = useLanguage();
  const bestsellers = menuItems.filter((item) => item.isBestseller).slice(0, 4);

  return (
    <section className="bg-[#FCF8F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t('home.bestsellersEyebrow')}
          title={t('home.bestsellersTitle')}
          description={t('home.bestsellersDesc')}
          action={
            <Link
              to="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8202D] transition-colors hover:text-[#971823]"
            >
              {t('home.viewFullMenu')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>

        <p className="mt-6 text-xs text-[#777777]">
          *Sample placeholder pricing is displayed across this preview catalogue until official
          prices are confirmed by Narayani Pizza House &amp; Cafe.
        </p>
      </div>
    </section>
  );
}
