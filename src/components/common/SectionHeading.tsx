import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
  action,
}: SectionHeadingProps) {
  const isCentered = align === 'center';
  const isLight = tone === 'light';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between text-left'
      }`}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-xl'}>
        {eyebrow && (
          <p
            className={`mb-2 text-xs font-semibold uppercase tracking-[0.2em] ${
              isLight ? 'text-[#F8F0E3]/80' : 'text-[#B8202D]'
            }`}
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`font-editorial text-3xl font-semibold leading-[1.15] tracking-[-0.015em] sm:text-[2.45rem] ${
            isLight ? 'text-white' : 'text-[#282321]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-[0.95rem] leading-relaxed sm:text-base ${
              isLight ? 'text-[#F8F0E3]/85' : 'text-[#777777]'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
