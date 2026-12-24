import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, ShoppingBag, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';
import { BrandLogo } from '../common/BrandLogo';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCart: () => void;
  totalItems: number;
}

export function MobileNavigation({
  isOpen,
  onClose,
  onOpenCart,
  totalItems,
}: MobileNavigationProps) {
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1D1917]/55 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative flex h-full w-[86%] max-w-xs flex-col bg-[#FCF8F2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E7DAC8] px-5 py-4">
              <BrandLogo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7DAC8] bg-white text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile menu links">
              <ul className="space-y-1.5">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                          isActive
                            ? 'bg-[#B8202D] text-white shadow-sm'
                            : 'text-[#282321] hover:bg-[#F8F0E3] hover:text-[#B8202D]'
                        }`
                      }
                    >
                      <span>{t(link.labelKey)}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              {/* Language Switcher */}
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#E7DAC8] bg-white p-3">
                <span className="text-xs font-semibold text-[#777777]">Language / भाषा</span>
                <div className="inline-flex rounded-full border border-[#E7DAC8] bg-[#FCF8F2] p-0.5">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      language === 'en' ? 'bg-[#B8202D] text-white' : 'text-[#282321]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('mr')}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      language === 'mr' ? 'bg-[#B8202D] text-white' : 'text-[#282321]'
                    }`}
                  >
                    मराठी
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#E7DAC8] bg-white p-4">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#777777]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8202D]" aria-hidden="true" />
                  <span>{siteConfig.address.full}</span>
                </p>
              </div>
            </nav>

            <div className="border-t border-[#E7DAC8] bg-white p-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCart();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B8202D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>{t('cart.title')}</span>
                {totalItems > 0 && (
                  <span className="rounded-full bg-[#F8F0E3] px-2 py-0.5 text-xs font-bold text-[#B8202D] tabular-nums">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
