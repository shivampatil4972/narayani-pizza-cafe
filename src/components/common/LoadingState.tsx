import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  label?: string;
  fullPage?: boolean;
}

export function LoadingState({
  label = 'Preparing the table...',
  fullPage = false,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 text-center ${
        fullPage ? 'min-h-[60vh] px-6' : 'py-14 px-4'
      }`}
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#B8202D]" aria-hidden="true" />
      <p className="text-sm font-medium text-[#777777]">{label}</p>
    </div>
  );
}
