import { useMemo, useState } from 'react';
import { Camera, Info } from 'lucide-react';
import { EmptyState } from '../components/common/EmptyState';
import { GalleryGrid } from '../components/home/GalleryGrid';
import { siteConfig } from '../config/site';
import { galleryCategories, galleryItems } from '../data/gallery';
import type { GalleryCategoryId } from '../types';
import { usePageMeta } from '../utils/seo';

export default function Gallery() {
  usePageMeta({
    title: 'Gallery',
    description:
      'Browse pizza, burger, sandwich, beverage, cafe ambience, and special moment photography from Narayani Pizza House & Cafe.',
  });

  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>('all');

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return galleryItems;
    return galleryItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAE3DA] bg-[#F8F0E3] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
            Photo Gallery
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold tracking-[-0.02em] text-[#282321] sm:text-5xl">
            Plates, Pours &amp; Warm Light.
          </h1>
          <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-[#777777] sm:text-base">
            Filter by category and tap any photograph to open the full-screen viewer. Use arrow
            keys or Escape to navigate quickly.
          </p>

          {siteConfig.verification.hasIllustrativeImages && (
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#E7DAC8] bg-white px-4 py-3 text-xs leading-relaxed text-[#282321]/85 sm:max-w-2xl">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B8202D]" aria-hidden="true" />
              <span>
                <strong>Illustrative photography:</strong> These curated preview images represent
                Narayani&apos;s visual identity and can be swapped directly with authentic cafe
                photographs in <code className="rounded bg-[#F8F0E3] px-1 font-mono">public/images/</code>.
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-[#EAE3DA] bg-white">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-4 sm:px-6 lg:px-8">
          {galleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-[#B8202D] text-white shadow-sm'
                    : 'border border-[#E7DAC8] bg-[#FCF8F2] text-[#282321] hover:border-[#B8202D] hover:text-[#B8202D]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {visibleItems.length === 0 ? (
          <EmptyState
            icon={Camera}
            title="No photos in this category yet"
            description="Select another category to view more photographs."
          />
        ) : (
          <GalleryGrid items={visibleItems} columns={3} />
        )}
      </section>
    </div>
  );
}
