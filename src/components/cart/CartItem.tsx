import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItemRecord } from '../../types';
import { formatINR } from '../../utils/currency';
import { formatSelectedOptions } from '../../utils/whatsapp';
import { DietaryIndicator } from '../common/DietaryIndicator';

interface CartItemProps {
  item: CartItemRecord;
  onIncrease: (cartKey: string) => void;
  onDecrease: (cartKey: string) => void;
  onRemove: (cartKey: string) => void;
}

export function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const lineTotal = item.price * item.quantity;
  const customLabel = formatSelectedOptions(item);

  return (
    <div className="flex gap-3.5 rounded-2xl border border-[#EAE3DA] bg-white p-3 transition-shadow hover:shadow-[0_6px_18px_-12px_rgba(40,35,33,0.18)]">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F0E3]">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <DietaryIndicator type={item.dietary} />
              <h4 className="truncate text-sm font-semibold text-[#282321]">{item.name}</h4>
            </div>
            {customLabel && (
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#B8202D]/90">
                {customLabel}
              </p>
            )}
            <p className="mt-0.5 text-xs text-[#777777] tabular-nums">
              {formatINR(item.price)}
              {item.isPricePlaceholder ? '*' : ''} each
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRemove(item.cartKey)}
            aria-label={`Remove ${item.name} from cart`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#777777] transition-colors hover:bg-[#FAECEE] hover:text-[#B8202D]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between">
          <div
            className="inline-flex items-center rounded-full border border-[#E7DAC8] bg-[#FCF8F2] p-0.5"
            role="group"
            aria-label={`Quantity controls for ${item.name}`}
          >
            <button
              type="button"
              onClick={() => onDecrease(item.cartKey)}
              aria-label={`Decrease quantity of ${item.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-[#282321] transition-colors hover:bg-white hover:text-[#B8202D]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-7 text-center text-xs font-semibold text-[#282321] tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onIncrease(item.cartKey)}
              aria-label={`Increase quantity of ${item.name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-[#282321] transition-colors hover:bg-white hover:text-[#B8202D]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="text-sm font-bold text-[#282321] tabular-nums">
            {formatINR(lineTotal)}
            {item.isPricePlaceholder ? '*' : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
