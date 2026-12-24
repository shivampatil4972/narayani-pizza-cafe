import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { getStoreStatus } from '../../utils/storeHours';

interface StoreStatusBadgeProps {
  className?: string;
}

export function StoreStatusBadge({ className = '' }: StoreStatusBadgeProps) {
  const [status, setStatus] = useState(() =>
    getStoreStatus(siteConfig.contact.openingHours)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getStoreStatus(siteConfig.contact.openingHours));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (status.state === 'open') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 ${className}`}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
        <span>{status.label}</span>
      </span>
    );
  }

  if (status.state === 'closed') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-semibold text-[#B8202D] ${className}`}
      >
        <span className="h-2 w-2 rounded-full bg-[#B8202D]" aria-hidden="true" />
        <span>{status.label}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#E7DAC8] bg-[#FCF8F2] px-3 py-1 text-[11px] font-medium text-[#777777] ${className}`}
    >
      <Clock className="h-3.5 w-3.5 text-[#B8202D]" aria-hidden="true" />
      <span>{status.label}</span>
    </span>
  );
}
