import { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Flame,
  Info,
  Printer,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/common/EmptyState';
import { FoodCard } from '../components/menu/FoodCard';
import { hasConfiguredMenuPdf, siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { menuItems } from '../data/menu';
import { useCart } from '../hooks/useCart';
import type { MenuCategoryId, SpiceLevel } from '../types';
import { formatINR } from '../utils/currency';
import { usePageMeta } from '../utils/seo';

type FilterId = 'all' | MenuCategoryId;
type SpiceFilter = 'all' | SpiceLevel;

export default function Menu() {
  const { t } = useLanguage();
  const { lastOrder, reorderLastOrder, setTableNumber } = useCart();

  usePageMeta({
    title: 'Menu & Ordering',
    description:
      'Filter pizzas, burgers, sandwiches, French fries, beverages, and combos at Narayani Pizza House & Cafe, Mangalwedha.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');
  const modeParam = searchParams.get('mode');
  const tableParam = searchParams.get('table')?.trim() ?? '';
  const isDineInMode = modeParam === 'dinein' || Boolean(tableParam);

  useEffect(() => {
    if (tableParam) {
      setTableNumber(tableParam);
    }
  }, [tableParam, setTableNumber]);

  const validCategoryIds = new Set<string>(categories.map((c) => c.id));
  const activeCategory: FilterId =
    initialParam && validCategoryIds.has(initialParam)
      ? (initialParam as MenuCategoryId)
      : 'all';

  const [query, setQuery] = useState('');
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [spiceFilter, setSpiceFilter] = useState<SpiceFilter>('all');

  const menuPdfReady = hasConfiguredMenuPdf();

  const selectCategory = (id: FilterId) => {
    const next = new URLSearchParams(searchParams);
    if (id === 'all') {
      next.delete('category');
    } else {
      next.set('category', id);
    }
    setSearchParams(next, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (bestsellerOnly && !item.isBestseller) return false;
      if (spiceFilter !== 'all' && item.spiceLevel !== spiceFilter) return false;
      if (!normalized) return true;
      const hay = [item.name, item.description, item.category, ...(item.tags ?? [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(normalized);
    });
  }, [activeCategory, bestsellerOnly, spiceFilter, query]);

  const resetFilters = () => {
    setQuery('');
    setBestsellerOnly(false);
    setSpiceFilter('all');
    selectCategory('all');
  };

  const hasActiveFilters =
    Boolean(query) || bestsellerOnly || spiceFilter !== 'all' || activeCategory !== 'all';

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#EAE3DA] bg-[#F8F0E3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
                {t('menu.eyebrow')}
              </p>
              <h1 className="mt-2 font-editorial text-4xl font-bold tracking-[-0.02em] text-[#282321] sm:text-5xl">
                {t('menu.title')}
              </h1>
              <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-[#777777] sm:text-base">
                {t('menu.desc')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              {lastOrder && lastOrder.items.length > 0 && (
                <button
                  type="button"
                  onClick={reorderLastOrder}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#B8202D] bg-white px-4 text-xs font-semibold text-[#B8202D] transition-colors hover:bg-[#B8202D] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t('menu.orderAgain')} ({formatINR(lastOrder.subtotal)})
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E7DAC8] bg-white px-4 text-xs font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('menu.printMenu')}</span>
              </button>

              {menuPdfReady && (
                <a
                  href={siteConfig.contact.menuPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#282321] px-4 text-xs font-semibold text-[#F8F0E3] transition-colors hover:bg-[#B8202D]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('menu.downloadPdf')}</span>
                </a>
              )}
            </div>
          </div>

          {isDineInMode && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#B8202D]/30 bg-white px-4 py-2 text-xs font-semibold text-[#B8202D]">
              <Utensils className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t('menu.dineInBanner')}
                {tableParam ? ` · Table ${tableParam}` : ''} — Your table number is pre-filled at
                checkout.
              </span>
            </div>
          )}

          {siteConfig.verification.hasPlaceholderPrices && (
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#E7DAC8] bg-white px-4 py-3 text-xs leading-relaxed text-[#282321]/85 sm:max-w-2xl">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B8202D]" aria-hidden="true" />
              <span>
                <strong>Placeholder pricing notice:</strong> Amounts marked with <strong>*</strong>{' '}
                (including pizza size/crust/add-on rates) are editable sample placeholders. Actual
                prices will be updated from Narayani&apos;s verified menu card.
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Sticky Filter & Search Toolbar */}
      <section className="sticky top-[74px] z-20 border-b border-[#EAE3DA] bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Pills */}
            <div
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
              role="tablist"
              aria-label="Menu categories"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => selectCategory('all')}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeCategory === 'all'
                    ? 'bg-[#B8202D] text-white shadow-sm'
                    : 'border border-[#E7DAC8] bg-[#FCF8F2] text-[#282321] hover:border-[#B8202D] hover:text-[#B8202D]'
                }`}
              >
                {t('menu.allItems')}
              </button>
              {categories.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => selectCategory(category.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      isSelected
                        ? 'bg-[#B8202D] text-white shadow-sm'
                        : 'border border-[#E7DAC8] bg-[#FCF8F2] text-[#282321] hover:border-[#B8202D] hover:text-[#B8202D]'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full shrink-0 lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#777777]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('menu.searchPlaceholder')}
                aria-label="Search menu items"
                className="h-10 w-full rounded-full border border-[#E7DAC8] bg-[#FCF8F2] pr-9 pl-10 text-sm text-[#282321] placeholder:text-[#777777]/80 focus:border-[#B8202D] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#777777] hover:bg-[#EAE3DA] hover:text-[#282321]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Secondary Quick Filters */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setBestsellerOnly((prev) => !prev)}
              aria-pressed={bestsellerOnly}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition-colors ${
                bestsellerOnly
                  ? 'border-[#B8202D] bg-[#FAECEE] text-[#B8202D]'
                  : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#B8202D]'
              }`}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{t('menu.bestsellers')}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setSpiceFilter((prev) => (prev === 'spicy' ? 'all' : 'spicy'))
              }
              aria-pressed={spiceFilter === 'spicy'}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition-colors ${
                spiceFilter === 'spicy'
                  ? 'border-[#282321] bg-[#282321] text-[#F8F0E3]'
                  : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#282321]'
              }`}
            >
              <Flame className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
              <span>{t('menu.spicy')}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setSpiceFilter((prev) => (prev === 'mild' ? 'all' : 'mild'))
              }
              aria-pressed={spiceFilter === 'mild'}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition-colors ${
                spiceFilter === 'mild'
                  ? 'border-[#1D7F38] bg-[#E8F4EC] text-[#1D7F38]'
                  : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#1D7F38]'
              }`}
            >
              <span>{t('menu.mild')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 text-sm text-[#777777]">
            <SlidersHorizontal className="h-4 w-4 text-[#B8202D]" aria-hidden="true" />
            <span>
              Showing{' '}
              <strong className="font-semibold text-[#282321] tabular-nums">
                {filteredItems.length}
              </strong>{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
              {activeCategory !== 'all' && (
                <>
                  {' '}
                  in{' '}
                  <strong className="font-semibold text-[#282321] capitalize">
                    {activeCategory}
                  </strong>
                </>
              )}
            </span>
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-[#B8202D] underline-offset-2 hover:underline print:hidden"
            >
              {t('menu.resetFilters')}
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matching dishes found"
            description="Try a different keyword or clear the active filters to explore the full Narayani menu."
            action={
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full bg-[#B8202D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
              >
                Show All Menu Items
              </button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
