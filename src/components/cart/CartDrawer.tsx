import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCcw, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../hooks/useCart';
import { formatINR } from '../../utils/currency';
import { EmptyState } from '../common/EmptyState';
import { CartItem } from './CartItem';
import { CheckoutForm } from './CheckoutForm';

export function CartDrawer() {
  const { t } = useLanguage();
  const {
    items,
    totalItems,
    subtotal,
    hasPlaceholderPrices,
    isDrawerOpen,
    lastOrder,
    tableNumber,
    closeDrawer,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    saveLastOrderSnapshot,
    reorderLastOrder,
  } = useCart();

  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) {
      setStep('bag');
      setConfirmClear(false);
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [items.length, step]);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-[#1D1917]/50 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative flex h-full w-full max-w-[440px] flex-col bg-white shadow-[-12px_0_48px_rgba(29,25,23,0.22)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EAE3DA] bg-[#FCF8F2] px-5 py-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#282321]">
                  {t('cart.title')}
                </h2>
                <p className="text-xs text-[#777777] tabular-nums">
                  {totalItems === 0
                    ? 'Ready when you are'
                    : `${totalItems} ${totalItems === 1 ? 'item' : 'items'} selected`}
                  {tableNumber && ` · Table ${tableNumber}`}
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DAC8] bg-white text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="space-y-4 py-6">
                  <EmptyState
                    compact
                    icon={ShoppingBag}
                    title={t('cart.emptyTitle')}
                    description={t('cart.emptyDesc')}
                    action={
                      <Link
                        to="/menu"
                        onClick={closeDrawer}
                        className="inline-flex items-center gap-2 rounded-full bg-[#B8202D] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
                      >
                        {t('cart.browseMenu')}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    }
                  />

                  {lastOrder && lastOrder.items.length > 0 && (
                    <div className="rounded-2xl border border-[#E7DAC8] bg-[#FCF8F2] p-4 text-center">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8202D]">
                        Saved in this browser
                      </p>
                      <p className="mt-1 text-sm text-[#282321]">
                        Last order: {lastOrder.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
                        <strong className="tabular-nums">{formatINR(lastOrder.subtotal)}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={reorderLastOrder}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#B8202D] bg-white px-5 py-2 text-xs font-semibold text-[#B8202D] transition-colors hover:bg-[#B8202D] hover:text-white"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('menu.orderAgain')}
                      </button>
                    </div>
                  )}
                </div>
              ) : step === 'bag' ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#777777]">
                      Items
                    </span>
                    {!confirmClear ? (
                      <button
                        type="button"
                        onClick={() => setConfirmClear(true)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#777777] transition-colors hover:text-[#B8202D]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {t('cart.clearBag')}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-xs">
                        <span className="text-[#777777]">Clear all?</span>
                        <button
                          type="button"
                          onClick={() => {
                            clearCart();
                            setConfirmClear(false);
                          }}
                          className="font-semibold text-[#B8202D] hover:underline"
                        >
                          Yes
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="font-medium text-[#282321] hover:underline"
                        >
                          Cancel
                        </button>
                      </span>
                    )}
                  </div>

                  {items.map((item) => (
                    <CartItem
                      key={item.cartKey}
                      item={item}
                      onIncrease={increaseQuantity}
                      onDecrease={decreaseQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </div>
              ) : (
                <CheckoutForm
                  items={items}
                  subtotal={subtotal}
                  hasPlaceholderPrices={hasPlaceholderPrices}
                  defaultTableNumber={tableNumber}
                  onSaveSnapshot={saveLastOrderSnapshot}
                  onBack={() => setStep('bag')}
                />
              )}
            </div>

            {/* Footer Summary */}
            {items.length > 0 && (
              <div className="border-t border-[#EAE3DA] bg-[#FCF8F2] px-5 py-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#777777]">
                    {t('cart.subtotal')}
                  </span>
                  <span className="font-editorial text-2xl font-bold text-[#282321] tabular-nums">
                    {formatINR(subtotal)}
                    {hasPlaceholderPrices ? '*' : ''}
                  </span>
                </div>
                {hasPlaceholderPrices && (
                  <p className="mt-1 text-[11px] leading-snug text-[#777777]">
                    *Placeholder menu prices shown. Final bill confirmed by the cafe upon ordering.
                  </p>
                )}

                {step === 'bag' && (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#B8202D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
                  >
                    <span>{t('cart.proceed')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
