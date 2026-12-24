import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShoppingBag, X } from 'lucide-react';
import type { AddItemCustomization } from '../../context/CartContext';
import type { MenuItem } from '../../types';
import { formatINR } from '../../utils/currency';
import { DietaryIndicator } from '../common/DietaryIndicator';

interface CustomizationModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onConfirm: (item: MenuItem, customization: AddItemCustomization) => void;
}

export function CustomizationModal({
  item,
  onClose,
  onConfirm,
}: CustomizationModalProps) {
  const defaultSizeId = useMemo(() => {
    if (!item?.sizes || item.sizes.length === 0) return '';
    const zeroDelta = item.sizes.find((opt) => opt.priceDelta === 0);
    return zeroDelta?.id ?? item.sizes[0].id;
  }, [item]);

  const defaultCrustId = useMemo(() => {
    if (!item?.crusts || item.crusts.length === 0) return '';
    return item.crusts[0].id;
  }, [item]);

  const [selectedSizeId, setSelectedSizeId] = useState(defaultSizeId);
  const [selectedCrustId, setSelectedCrustId] = useState(defaultCrustId);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  useEffect(() => {
    if (item) {
      setSelectedSizeId(defaultSizeId);
      setSelectedCrustId(defaultCrustId);
      setSelectedAddonIds([]);
    }
  }, [item, defaultSizeId, defaultCrustId]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const selectedSize = item?.sizes?.find((s) => s.id === selectedSizeId);
  const selectedCrust = item?.crusts?.find((c) => c.id === selectedCrustId);
  const selectedAddons =
    item?.addons?.filter((a) => selectedAddonIds.includes(a.id)) ?? [];

  const totalUnitPrice = item
    ? Math.max(
        0,
        item.price +
          (selectedSize?.priceDelta ?? 0) +
          (selectedCrust?.priceDelta ?? 0) +
          selectedAddons.reduce((sum, a) => sum + a.priceDelta, 0)
      )
    : 0;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    if (!item) return;
    onConfirm(item, {
      sizeId: selectedSize?.id,
      sizeLabel: selectedSize?.label,
      crustId: selectedCrust?.id,
      crustLabel: selectedCrust?.label,
      addonIds: selectedAddons.map((a) => a.id),
      addonLabels: selectedAddons.map((a) => a.label),
      unitPrice: totalUnitPrice,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Customize ${item.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1D1917]/55 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[#EAE3DA] bg-[#FCF8F2] p-5">
              <div className="flex items-start gap-3">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <DietaryIndicator type={item.dietary} />
                    <h3 className="font-editorial text-xl font-semibold text-[#282321]">
                      {item.name}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-xs text-[#777777]">
                    Customize your order{item.isPricePlaceholder ? ' · Placeholder rates*' : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customization dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7DAC8] bg-white text-[#282321] hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Options body */}
            <div className="flex-1 space-y-6 overflow-y-auto p-5">
              {item.sizes && item.sizes.length > 0 && (
                <fieldset>
                  <legend className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                    Choose Size
                  </legend>
                  <div className="space-y-2">
                    {item.sizes.map((opt) => {
                      const active = selectedSizeId === opt.id;
                      const deltaText =
                        opt.priceDelta === 0
                          ? 'Base price'
                          : opt.priceDelta > 0
                            ? `+ ${formatINR(opt.priceDelta)}`
                            : `− ${formatINR(Math.abs(opt.priceDelta))}`;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedSizeId(opt.id)}
                          aria-pressed={active}
                          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                            active
                              ? 'border-[#B8202D] bg-[#FAECEE] text-[#282321]'
                              : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#E7DAC8] hover:bg-[#FCF8F2]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 font-medium">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                active
                                  ? 'border-[#B8202D] bg-[#B8202D]'
                                  : 'border-[#CBC0B2]'
                              }`}
                            >
                              {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                            </span>
                            {opt.label}
                          </span>
                          <span className="text-xs font-semibold text-[#777777] tabular-nums">
                            {deltaText}
                            {opt.isPlaceholder ? '*' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {item.crusts && item.crusts.length > 0 && (
                <fieldset>
                  <legend className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                    Choose Crust
                  </legend>
                  <div className="space-y-2">
                    {item.crusts.map((opt) => {
                      const active = selectedCrustId === opt.id;
                      const deltaText =
                        opt.priceDelta === 0
                          ? 'Included'
                          : `+ ${formatINR(opt.priceDelta)}`;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedCrustId(opt.id)}
                          aria-pressed={active}
                          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                            active
                              ? 'border-[#B8202D] bg-[#FAECEE] text-[#282321]'
                              : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#E7DAC8] hover:bg-[#FCF8F2]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 font-medium">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                active
                                  ? 'border-[#B8202D] bg-[#B8202D]'
                                  : 'border-[#CBC0B2]'
                              }`}
                            >
                              {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                            </span>
                            {opt.label}
                          </span>
                          <span className="text-xs font-semibold text-[#777777] tabular-nums">
                            {deltaText}
                            {opt.isPlaceholder && opt.priceDelta > 0 ? '*' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {item.addons && item.addons.length > 0 && (
                <fieldset>
                  <legend className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                    Optional Add-Ons
                  </legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {item.addons.map((opt) => {
                      const active = selectedAddonIds.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => toggleAddon(opt.id)}
                          aria-pressed={active}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-all ${
                            active
                              ? 'border-[#B8202D] bg-[#FAECEE] text-[#282321]'
                              : 'border-[#EAE3DA] bg-white text-[#282321] hover:border-[#E7DAC8] hover:bg-[#FCF8F2]'
                          }`}
                        >
                          <span className="flex items-center gap-2 font-medium">
                            <span
                              className={`flex h-4 w-4 items-center justify-center rounded border ${
                                active
                                  ? 'border-[#B8202D] bg-[#B8202D] text-white'
                                  : 'border-[#CBC0B2] bg-white'
                              }`}
                            >
                              {active && <Check className="h-3 w-3" aria-hidden="true" />}
                            </span>
                            <span className="text-[13px]">{opt.label}</span>
                          </span>
                          <span className="text-xs font-semibold text-[#777777] tabular-nums">
                            +{formatINR(opt.priceDelta)}
                            {opt.isPlaceholder ? '*' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-[#EAE3DA] bg-[#FCF8F2] p-5">
              <div>
                <p className="text-[11px] font-medium text-[#777777]">Item Total</p>
                <p className="font-editorial text-2xl font-bold text-[#282321] tabular-nums">
                  {formatINR(totalUnitPrice)}
                  {item.isPricePlaceholder ? '*' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Bag</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
