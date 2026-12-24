import { useEffect, useState } from 'react';
import { Globe, Menu, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../config/site';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../hooks/useCart';
import { BrandLogo } from '../common/BrandLogo';
import { MobileNavigation } from './MobileNavigation';

export function Navbar() {
  const { totalItems, openDrawer, lastAddedItem } = useCart();
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 print:hidden ${
          isScrolled
            ? 'border-b border-[#E7DAC8]/90 bg-white/95 shadow-[0_8px_28px_-14px_rgba(40,35,33,0.16)] backdrop-blur-md'
            : 'border-b border-[#EAE3DA] bg-white'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EAE3DA] text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link
              to="/"
              className="shrink-0 focus-visible:rounded-xl"
              aria-label="Narayani Pizza House & Cafe Home"
            >
              <BrandLogo />
            </Link>
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {siteConfig.navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#B8202D]'
                      : 'text-[#282321] hover:bg-[#F8F0E3]/70 hover:text-[#B8202D]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{t(link.labelKey)}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-[#B8202D]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={language === 'en' ? 'Switch language to Marathi' : 'Switch language to English'}
              className="hidden h-10 items-center gap-1.5 rounded-full border border-[#EAE3DA] bg-[#FCF8F2] px-3 text-xs font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D] sm:inline-flex"
            >
              <Globe className="h-3.5 w-3.5 text-[#B8202D]" aria-hidden="true" />
              <span>{language === 'en' ? 'मराठी' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="group relative inline-flex h-11 items-center gap-2 rounded-full bg-[#B8202D] px-4 text-sm font-semibold text-white shadow-[0_6px_18px_-8px_rgba(184,32,45,0.6)] transition-all duration-200 hover:bg-[#971823]"
            >
              <ShoppingBag
                className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">{t('nav.cart')}</span>
              <span
                className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F8F0E3] px-1.5 text-[11px] font-bold text-[#B8202D] tabular-nums"
                data-testid="cart-count-badge"
              >
                {totalItems}
              </span>
            </button>
          </div>
        </div>

        {/* Subtle live feedback toast when an item is added */}
        <AnimatePresence>
          {lastAddedItem && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute top-full right-4 left-4 z-30 flex justify-end pt-2 sm:right-6 lg:right-8"
            >
              <div className="pointer-events-auto inline-flex items-center gap-3 rounded-full border border-[#E7DAC8] bg-[#282321] px-4 py-2 text-xs font-medium text-white shadow-lg">
                <span className="h-2 w-2 rounded-full bg-[#4ADE80]" aria-hidden="true" />
                <span>
                  Added <strong className="font-semibold text-[#F8F0E3]">{lastAddedItem}</strong>
                </span>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="font-semibold text-[#F8F0E3] underline underline-offset-2 hover:text-white"
                >
                  View Cart
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenCart={openDrawer}
        totalItems={totalItems}
      />
    </>
  );
}
