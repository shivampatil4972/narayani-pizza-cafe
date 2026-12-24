import type { DietaryType } from '../../types';

interface DietaryIndicatorProps {
  type: DietaryType;
  showLabel?: boolean;
}

/**
 * Standard Indian FSSAI-style vegetarian / non-vegetarian square dot badge.
 */
export function DietaryIndicator({ type, showLabel = false }: DietaryIndicatorProps) {
  if (type === 'beverage') {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#777777]">
        <span
          className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border border-[#1D7F38] bg-white"
          title="Vegetarian Beverage"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#1D7F38]" />
        </span>
        {showLabel && <span>Beverage</span>}
      </span>
    );
  }

  const isVeg = type === 'veg';
  const borderColor = isVeg ? 'border-[#1D7F38]' : 'border-[#8B2635]';
  const dotColor = isVeg ? 'bg-[#1D7F38]' : 'bg-[#8B2635]';
  const label = isVeg ? 'Vegetarian' : 'Non-Vegetarian';

  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#777777]">
      <span
        className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border bg-white ${borderColor}`}
        role="img"
        aria-label={label}
        title={label}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      </span>
      {showLabel && <span>{label}</span>}
    </span>
  );
}
