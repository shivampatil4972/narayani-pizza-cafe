import { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Minus, Plus, ShoppingBag, Sliders, Sparkles } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import type { MenuItem } from '../../types';
import { formatINR } from '../../utils/currency';
import { DietaryIndicator } from '../common/DietaryIndicator';
import { CustomizationModal } from './CustomizationModal';

interface FoodCardProps {
  item: MenuItem;
}

export function FoodCard({ item }: FoodCardProps) {
  const { addItem, increaseQuantity, decreaseQuantity, getItemQuantity } = useCart();
  const [isCustomizing, setIsCustomizing] = useState(false);

  const isCustomizable = Boolean(
    (item.sizes && item.sizes.length > 0) ||
      (item.crusts && item.crusts.length > 0) ||
      (item.addons && item.addons.length > 0)
  );
  const quantity = getItemQuantity(item.id);

  return (
    <>
      <motion.article
        layout
        whileHover={{ y: -4 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EAE3DA] bg-white shadow-[0_8px_24px_-16px_rgba(40,35,33,0.12)] transition-shadow duration-300 hover:shadow-[0_20px_42px_-18px_rgba(40,35,33,0.2)]"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F0E3]">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
              !item.isAvailable ? 'opacity-60 grayscale-[35%]' : ''
            }`}
          />

          {/* Top badges */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {item.isBestseller && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#B8202D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Bestseller
                </span>
              )}
              {item.spiceLevel === 'spicy' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#282321]/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F8F0E3] backdrop-blur-sm">
                  <Flame className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                  Spicy
                </span>
              )}
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] backdrop-blur-sm ${
                item.isAvailable
                  ? 'bg-white/92 text-[#1D7F38]'
                  : 'bg-[#282321]/85 text-white'
              }`}
            >
              {item.isAvailable ? 'Available' : 'Unavailable'}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <DietaryIndicator type={item.dietary} />
              <h3 className="font-editorial text-[1.12rem] font-semibold leading-snug text-[#282321]">
                {item.name}
              </h3>
            </div>
          </div>

          <p className="mt-2 line-clamp-2 text-[0.84rem] leading-relaxed text-[#777777]">
            {item.description}
          </p>

          {item.sizeNote && (
            <p className="mt-2.5 mb-4 text-[11px] font-medium text-[#777777]/90">
              {item.sizeNote}
            </p>
          )}

          {/* Footer Price + Action */}
          <div
            className={`mt-auto flex items-center justify-between gap-3 border-t border-[#EAE3DA]/80 pt-4 ${
              item.sizeNote ? '' : 'mt-4'
            }`}
          >
            <div className="flex flex-col">
              <span className="text-[1.15rem] font-bold tracking-tight text-[#282321] tabular-nums">
                {formatINR(item.price)}
                {item.isPricePlaceholder && (
                  <span
                    className="ml-0.5 text-sm font-semibold text-[#B8202D]"
                    title="Placeholder price pending owner confirmation"
                  >
                    *
                  </span>
                )}
              </span>
              {isCustomizable ? (
                <span className="text-[10px] font-medium text-[#777777]">Customizable</span>
              ) : item.isPricePlaceholder ? (
                <span className="text-[10px] font-medium text-[#777777]">Placeholder price</span>
              ) : null}
            </div>

            {!item.isAvailable ? (
              <button
                type="button"
                disabled
                className="inline-flex h-10 cursor-not-allowed items-center rounded-full border border-[#EAE3DA] bg-[#FCF8F2] px-4 text-xs font-semibold text-[#777777]"
              >
                Sold Out
              </button>
            ) : isCustomizable ? (
              <button
                type="button"
                onClick={() => setIsCustomizing(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#B8202D] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#971823] active:scale-[0.98]"
              >
                <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{quantity > 0 ? `Add (${quantity})` : 'Customize'}</span>
              </button>
            ) : quantity > 0 ? (
              <div
                className="inline-flex h-10 items-center rounded-full border border-[#B8202D] bg-[#FAECEE] px-1"
                role="group"
                aria-label={`Adjust quantity for ${item.name}`}
              >
                <button
                  type="button"
                  onClick={() => decreaseQuantity(item.id)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#B8202D] transition-colors hover:bg-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-7 text-center text-sm font-bold text-[#B8202D] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B8202D] text-white transition-colors hover:bg-[#971823]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => addItem(item)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#B8202D] px-4 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#971823] active:scale-[0.98]"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add</span>
              </button>
            )}
          </div>
        </div>
      </motion.article>

      {isCustomizable && (
        <CustomizationModal
          item={isCustomizing ? item : null}
          onClose={() => setIsCustomizing(false)}
          onConfirm={(product, opts) => addItem(product, opts)}
        />
      )}
    </>
  );
}
