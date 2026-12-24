import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItem } from '../../types';

const CATEGORY_LABELS: Record<GalleryItem['category'], string> = {
  pizza: 'Pizza',
  burgers: 'Burgers',
  sandwiches: 'Sandwiches',
  beverages: 'Beverages',
  ambience: 'Cafe Ambience',
  moments: 'Special Moments',
};

interface GalleryGridProps {
  items: GalleryItem[];
  columns?: 2 | 3;
}

export function GalleryGrid({ items, columns = 3 }: GalleryGridProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);
  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const gridClass =
    columns === 2
      ? 'grid gap-5 sm:grid-cols-2'
      : 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <>
      <div className={gridClass}>
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EAE3DA] bg-[#F8F0E3] text-left focus-visible:ring-2 focus-visible:ring-[#B8202D]"
            aria-label={`Open image: ${item.title}`}
          >
            <img
              src={item.image}
              alt={item.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D1917]/80 via-[#1D1917]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F8F0E3]/80">
                  {CATEGORY_LABELS[item.category]}
                </p>
                <h3 className="mt-0.5 font-editorial text-lg font-semibold leading-tight text-white">
                  {item.title}
                </h3>
              </div>
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors group-hover:bg-[#B8202D]"
                aria-hidden="true"
              >
                <Expand className="h-4 w-4" />
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeLightbox}
              className="absolute inset-0 bg-[#1D1917]/90 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl bg-[#1D1917] shadow-2xl"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#1D1917]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#B8202D]"
              >
                <X className="h-5 w-5" />
              </button>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#1D1917]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#B8202D] sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#1D1917]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#B8202D] sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="aspect-[4/3] max-h-[72vh] w-full bg-[#151210]">
                <img
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-1 border-t border-white/10 bg-[#1D1917] px-6 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#F8F0E3]/75">{activeItem.caption}</p>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-[#F8F0E3]/60 sm:mt-0 sm:shrink-0">
                  {activeItem.isIllustrative && (
                    <span className="rounded-full border border-white/20 px-2.5 py-0.5">
                      Illustrative Photo
                    </span>
                  )}
                  <span className="tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
