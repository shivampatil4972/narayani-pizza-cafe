interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Custom typographic + oven-arch monogram identity for Narayani Pizza House & Cafe.
 */
export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 ${
          isLight ? 'bg-[#F8F0E3] text-[#B8202D]' : 'bg-[#B8202D] text-[#F8F0E3]'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7">
          <path
            d="M8.5 31V18.5C8.5 12.1487 13.6487 7 20 7C26.3513 7 31.5 12.1487 31.5 18.5V31"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M14.5 28.5V16.5L25.5 28.5V16.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="11.6" r="1.45" fill="currentColor" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-editorial text-[1.25rem] font-bold tracking-[-0.015em] ${
            isLight ? 'text-white' : 'text-[#282321]'
          }`}
        >
          Narayani
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.18em] ${
              isLight ? 'text-[#F8F0E3]/80' : 'text-[#B8202D]'
            }`}
          >
            Pizza House &amp; Cafe
          </span>
        )}
      </span>
    </span>
  );
}
