import { MessageCircle } from 'lucide-react';
import { hasConfiguredWhatsApp, siteConfig } from '../../config/site';
import { buildGeneralWhatsAppUrl } from '../../utils/whatsapp';
import { useCart } from '../../hooks/useCart';

interface WhatsAppButtonProps {
  variant?: 'floating' | 'inline' | 'solid';
  label?: string;
  message?: string;
  className?: string;
}

/**
 * Context-aware WhatsApp button:
 * - Opens https://wa.me/ only when a verified business number is configured.
 * - Never navigates to a fake number; when unconfigured in floating mode, opens the cart
 *   or scrolls gracefully so the user can build and copy an order summary.
 */
export function WhatsAppButton({
  variant = 'inline',
  label = 'WhatsApp Order',
  message,
  className = '',
}: WhatsAppButtonProps) {
  const { openDrawer, totalItems } = useCart();
  const isConfigured = hasConfiguredWhatsApp();

  if (variant === 'floating') {
    if (isConfigured) {
      return (
        <a
          href={buildGeneralWhatsAppUrl(siteConfig.contact.whatsappNumber, message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order or enquire on WhatsApp"
          className={`fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#1E6E3E] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(30,110,62,0.55)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#185B33] ${className}`}
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={openDrawer}
        aria-label="Open order bag to prepare WhatsApp order"
        className={`fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#282321] px-4 py-3 text-sm font-semibold text-[#F8F0E3] shadow-[0_12px_28px_-8px_rgba(40,35,33,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#B8202D] ${className}`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">Order Bag</span>
        {totalItems > 0 && (
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B8202D] px-1.5 text-[11px] font-bold text-white tabular-nums">
            {totalItems}
          </span>
        )}
      </button>
    );
  }

  const baseStyles =
    variant === 'solid'
      ? 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors'
      : 'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors';

  if (isConfigured) {
    return (
      <a
        href={buildGeneralWhatsAppUrl(siteConfig.contact.whatsappNumber, message)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseStyles} ${
          variant === 'solid'
            ? 'bg-[#1E6E3E] text-white hover:bg-[#185B33]'
            : 'border-[#1E6E3E]/30 bg-white text-[#1E6E3E] hover:border-[#1E6E3E] hover:bg-[#1E6E3E]/5'
        } ${className}`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <span
      className={`${baseStyles} cursor-not-allowed border-[#E7DAC8] bg-[#FCF8F2] text-[#777777] ${className}`}
      aria-disabled="true"
      title="Set VITE_WHATSAPP_NUMBER or contact.whatsappNumber in src/config/site.ts"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>WhatsApp Number Pending</span>
    </span>
  );
}
