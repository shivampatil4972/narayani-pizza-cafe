import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { faqItems } from '../../data/faq';
import { SectionHeading } from '../common/SectionHeading';

export function FaqSection() {
  const { language } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        align="center"
        eyebrow={language === 'mr' ? 'नेहमीचे प्रश्न' : 'Helpful Answers'}
        title={language === 'mr' ? 'वारंवार विचारले जाणारे प्रश्न' : 'Frequently Asked Questions'}
        description={
          language === 'mr'
            ? 'व्हॉट्सअॅप ऑर्डर, पेमेंट, किमती आणि गोपनीयतेबद्दल स्पष्ट माहिती.'
            : 'Straightforward answers about WhatsApp ordering, payments, bulk enquiries, and privacy.'
        }
      />

      <div className="mt-10 divide-y divide-[#EAE3DA] overflow-hidden rounded-3xl border border-[#EAE3DA] bg-white shadow-[0_10px_28px_-20px_rgba(40,35,33,0.16)]">
        {faqItems.map((item) => {
          const isOpen = openId === item.id;
          const question = language === 'mr' && item.questionMr ? item.questionMr : item.question;
          const answer = language === 'mr' && item.answerMr ? item.answerMr : item.answer;

          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FCF8F2]"
              >
                <span className="font-editorial text-lg font-semibold text-[#282321]">
                  {question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#B8202D] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-[#777777]">{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
