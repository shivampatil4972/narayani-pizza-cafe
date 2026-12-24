import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Store,
  Truck,
} from 'lucide-react';
import { hasConfiguredWhatsApp, siteConfig } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';
import type { CartItemRecord, CheckoutFormData, OrderPreference } from '../../types';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  validateCheckoutForm,
  type ValidationErrors,
} from '../../utils/whatsapp';

interface CheckoutFormProps {
  items: CartItemRecord[];
  subtotal: number;
  hasPlaceholderPrices: boolean;
  defaultTableNumber?: string;
  onSaveSnapshot: () => void;
  onBack: () => void;
}

export function CheckoutForm({
  items,
  subtotal,
  hasPlaceholderPrices,
  defaultTableNumber = '',
  onSaveSnapshot,
  onBack,
}: CheckoutFormProps) {
  const { t } = useLanguage();
  const [form, setForm] = useState<CheckoutFormData>({
    customerName: '',
    phoneNumber: '',
    orderPreference: 'pickup',
    deliveryAddress: '',
    tableNumber: defaultTableNumber,
    specialInstructions: '',
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copied, setCopied] = useState(false);
  const [whatsappLaunched, setWhatsappLaunched] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (defaultTableNumber) {
      setForm((prev) => ({
        ...prev,
        tableNumber: prev.tableNumber || defaultTableNumber,
      }));
    }
  }, [defaultTableNumber]);

  const isWhatsAppConfigured = hasConfiguredWhatsApp();

  const messageText = useMemo(
    () => buildWhatsAppOrderMessage(items, subtotal, form),
    [items, subtotal, form]
  );

  const updateField = <K extends keyof CheckoutFormData>(field: K, value: CheckoutFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    setWhatsappLaunched(false);
  };

  const handlePreferenceChange = (preference: OrderPreference) => {
    updateField('orderPreference', preference);
  };

  const handleCopyMessage = async () => {
    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSaveSnapshot();
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setShowPreview(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setShowPreview(true);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateCheckoutForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setShowPreview(true);
    onSaveSnapshot();

    if (!isWhatsAppConfigured) {
      return;
    }

    const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, messageText);
    window.open(url, '_blank', 'noopener,noreferrer');
    setWhatsappLaunched(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="flex items-center justify-between">
        <h3 className="font-editorial text-lg font-semibold text-[#282321]">
          {t('cart.checkoutTitle')}
        </h3>
        <button
          type="button"
          onClick={onBack}
          className="text-xs font-semibold text-[#B8202D] underline-offset-2 hover:underline"
        >
          {t('cart.backToItems')}
        </button>
      </div>

      {/* Pickup vs Delivery Toggle */}
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#777777]">
          Order Preference
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {(
            [
              { value: 'pickup', label: t('cart.pickup'), icon: Store },
              { value: 'delivery', label: t('cart.delivery'), icon: Truck },
            ] as const
          ).map(({ value, label, icon: Icon }) => {
            const active = form.orderPreference === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => handlePreferenceChange(value)}
                aria-pressed={active}
                className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'border-[#B8202D] bg-[#FAECEE] text-[#B8202D]'
                    : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#E7DAC8] hover:bg-[#FCF8F2]'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Name */}
      <div>
        <label htmlFor="checkout-name" className="mb-1 block text-xs font-semibold text-[#282321]">
          Customer Name <span className="text-[#B8202D]">*</span>
        </label>
        <input
          id="checkout-name"
          type="text"
          value={form.customerName}
          onChange={(e) => updateField('customerName', e.target.value)}
          placeholder="Enter your full name"
          autoComplete="name"
          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#282321] placeholder:text-[#777777]/70 focus:outline-none ${
            errors.customerName
              ? 'border-[#B8202D] ring-1 ring-[#B8202D]/25'
              : 'border-[#E7DAC8] focus:border-[#B8202D]'
          }`}
        />
        {errors.customerName && (
          <p className="mt-1 text-xs font-medium text-[#B8202D]" role="alert">
            {errors.customerName}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="checkout-phone" className="mb-1 block text-xs font-semibold text-[#282321]">
          Mobile Number <span className="text-[#B8202D]">*</span>
        </label>
        <input
          id="checkout-phone"
          type="tel"
          value={form.phoneNumber}
          onChange={(e) => updateField('phoneNumber', e.target.value)}
          placeholder="10-digit mobile number"
          autoComplete="tel"
          className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#282321] placeholder:text-[#777777]/70 focus:outline-none ${
            errors.phoneNumber
              ? 'border-[#B8202D] ring-1 ring-[#B8202D]/25'
              : 'border-[#E7DAC8] focus:border-[#B8202D]'
          }`}
        />
        {errors.phoneNumber && (
          <p className="mt-1 text-xs font-medium text-[#B8202D]" role="alert">
            {errors.phoneNumber}
          </p>
        )}
      </div>

      {/* Optional Dine-In Table Number */}
      {form.orderPreference === 'pickup' && (
        <div>
          <label htmlFor="checkout-table" className="mb-1 block text-xs font-semibold text-[#282321]">
            Table Number <span className="font-normal text-[#777777]">(optional, for dine-in)</span>
          </label>
          <input
            id="checkout-table"
            type="text"
            value={form.tableNumber}
            onChange={(e) => updateField('tableNumber', e.target.value)}
            placeholder="e.g., Table 4"
            className="w-full rounded-xl border border-[#E7DAC8] bg-white px-3.5 py-2.5 text-sm text-[#282321] placeholder:text-[#777777]/70 focus:border-[#B8202D] focus:outline-none"
          />
        </div>
      )}

      {/* Conditional Delivery Address */}
      {form.orderPreference === 'delivery' && (
        <div>
          <label
            htmlFor="checkout-address"
            className="mb-1 block text-xs font-semibold text-[#282321]"
          >
            Delivery Address <span className="text-[#B8202D]">*</span>
          </label>
          <textarea
            id="checkout-address"
            rows={3}
            value={form.deliveryAddress}
            onChange={(e) => updateField('deliveryAddress', e.target.value)}
            placeholder="House/flat no., lane, landmark, area in Mangalwedha"
            autoComplete="street-address"
            className={`w-full resize-none rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#282321] placeholder:text-[#777777]/70 focus:outline-none ${
              errors.deliveryAddress
                ? 'border-[#B8202D] ring-1 ring-[#B8202D]/25'
                : 'border-[#E7DAC8] focus:border-[#B8202D]'
            }`}
          />
          {errors.deliveryAddress && (
            <p className="mt-1 text-xs font-medium text-[#B8202D]" role="alert">
              {errors.deliveryAddress}
            </p>
          )}
        </div>
      )}

      {/* Special Instructions */}
      <div>
        <label htmlFor="checkout-notes" className="mb-1 block text-xs font-semibold text-[#282321]">
          Special Instructions <span className="font-normal text-[#777777]">(optional)</span>
        </label>
        <textarea
          id="checkout-notes"
          rows={2}
          value={form.specialInstructions}
          onChange={(e) => updateField('specialInstructions', e.target.value)}
          placeholder="Spice preference, cutlery note, pickup time..."
          className="w-full resize-none rounded-xl border border-[#E7DAC8] bg-white px-3.5 py-2.5 text-sm text-[#282321] placeholder:text-[#777777]/70 focus:border-[#B8202D] focus:outline-none"
        />
      </div>

      {/* Transparency Notice */}
      <div className="rounded-xl border border-[#E7DAC8] bg-[#FCF8F2] p-3 text-xs leading-relaxed text-[#282321]/85">
        <p className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B8202D]" aria-hidden="true" />
          <span>
            Orders are <strong>not automatically placed or tracked</strong>. After opening
            WhatsApp, please tap <strong>Send</strong> — your order is confirmed only after{' '}
            {siteConfig.businessName} replies. Your cart stays saved here until you clear it.
            {hasPlaceholderPrices && (
              <>
                {' '}
                Prices marked with <strong>*</strong> are placeholders to be confirmed by the cafe.
              </>
            )}
          </span>
        </p>
      </div>

      {!isWhatsAppConfigured && (
        <div className="rounded-xl border border-amber-300/80 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950">
          <p className="font-semibold">WhatsApp number not configured yet</p>
          <p className="mt-0.5">
            Set <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">VITE_WHATSAPP_NUMBER</code>{' '}
            in <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">.env</code> or{' '}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">src/config/site.ts</code>.
          </p>
        </div>
      )}

      {whatsappLaunched && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-900" role="status">
          WhatsApp has been opened in a new tab with your itemized order. Please press{' '}
          <strong>Send</strong> inside WhatsApp and wait for the cafe to confirm your order.
        </div>
      )}

      {/* Actions */}
      <div className="space-y-2.5 pt-1">
        <button
          type="submit"
          className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
            isWhatsAppConfigured
              ? 'bg-[#1E6E3E] text-white hover:bg-[#185B33]'
              : 'bg-[#282321] text-[#F8F0E3] hover:bg-[#B8202D]'
          }`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>
            {isWhatsAppConfigured
              ? t('cart.sendWhatsApp')
              : 'Validate & Preview Order Message'}
          </span>
          {isWhatsAppConfigured && <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>

        <button
          type="button"
          onClick={handleCopyMessage}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-5 py-2.5 text-xs font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#1D7F38]" aria-hidden="true" />
              <span>Order Message Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Formatted Order Message</span>
            </>
          )}
        </button>
      </div>

      {/* Live Preview Toggle */}
      <div>
        <button
          type="button"
          onClick={() => setShowPreview((prev) => !prev)}
          className="text-xs font-medium text-[#777777] underline underline-offset-2 hover:text-[#282321]"
        >
          {showPreview ? 'Hide WhatsApp message preview' : 'Preview WhatsApp message'}
        </button>
        {showPreview && (
          <pre className="mt-2 max-h-48 overflow-auto rounded-xl border border-[#EAE3DA] bg-[#FCF8F2] p-3 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-[#282321]">
            {messageText}
          </pre>
        )}
      </div>
    </form>
  );
}
