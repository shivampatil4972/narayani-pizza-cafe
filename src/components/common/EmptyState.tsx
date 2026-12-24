import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
  compact?: boolean;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border border-[#EAE3DA] bg-[#FCF8F2] text-center ${
        compact ? 'px-5 py-10' : 'px-6 py-16'
      }`}
    >
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F0E3] text-[#B8202D]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="font-editorial text-xl font-semibold text-[#282321]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#777777]">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
