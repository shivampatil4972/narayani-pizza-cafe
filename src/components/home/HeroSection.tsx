import { motion } from 'framer-motion';
import { ArrowRight, MapPin, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();
  return (
    <section
      className="relative flex min-h-[540px] items-center overflow-hidden bg-[#1D1917] sm:min-h-[600px] lg:min-h-[660px]"
      aria-label="Hero showcase"
    >
      {/* Background editorial food photograph */}
      <motion.img
        src="/images/hero/hero-pizza.jpg"
        alt="Freshly baked blistered Margherita pizza with basil leaves on a dark wooden board"
        initial={{ scale: 1.05, opacity: 0.92 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 h-full w-full object-cover object-center sm:object-right"
      />

      {/* Refined warm charcoal directional scrim for high contrast */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1D1917]/92 via-[#1D1917]/74 to-[#1D1917]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D1917]/65 via-transparent to-[#1D1917]/20"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F8F0E3]/25 bg-[#1D1917]/45 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F8F0E3] backdrop-blur-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-[#E56A75]" aria-hidden="true" />
            <span>{t('hero.eyebrow')}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="font-editorial text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-[3.4rem] lg:text-[4.15rem]"
          >
            {t('hero.headline')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 max-w-lg text-[1rem] leading-relaxed text-[#F8F0E3]/88 sm:text-[1.1rem]"
          >
            {t('hero.subtext')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              to="/menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#B8202D] px-7 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-[0_10px_28px_-8px_rgba(184,32,45,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#971823]"
            >
              <span>{t('hero.ctaPrimary')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#F8F0E3]/55 bg-white/10 px-7 text-sm font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#282321]"
            >
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              <span>{t('hero.ctaSecondary')}</span>
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-7 text-xs tracking-[0.04em] text-[#F8F0E3]/65"
          >
            {t('hero.meta')}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
