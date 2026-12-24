import { motion } from 'framer-motion';
import {
  ArrowRight,
  Clock,
  Coffee,
  ExternalLink,
  Flame,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/common/SectionHeading';
import { StoreStatusBadge } from '../components/common/StoreStatusBadge';
import { BestsellerSection } from '../components/home/BestsellerSection';
import { GalleryGrid } from '../components/home/GalleryGrid';
import { HeroSection } from '../components/home/HeroSection';
import { OfferBanner } from '../components/home/OfferBanner';
import { Testimonials } from '../components/home/Testimonials';
import { CategoryCard } from '../components/menu/CategoryCard';
import { FoodCard } from '../components/menu/FoodCard';
import { hasConfiguredWhatsApp, siteConfig } from '../config/site';
import { useLanguage } from '../context/LanguageContext';
import { categories } from '../data/categories';
import { galleryItems } from '../data/gallery';
import { menuItems } from '../data/menu';
import { usePageMeta } from '../utils/seo';

const whyChooseItems = [
  {
    icon: Flame,
    title: 'Freshly Prepared to Order',
    description:
      'Every pizza, toasted sandwich, burger, and tray of fries is prepared with care for crisp textures and warm flavours.',
  },
  {
    icon: Coffee,
    title: 'Complete Cafe Spread',
    description:
      'From cheesy slices to spiced burgers and chilled mint coolers, everything your table craves lives on one menu.',
  },
  {
    icon: Users,
    title: 'Made for Everyday Gatherings',
    description:
      'A welcoming neighborhood spot near Old Water Tank in Shivaji Nagar for quick catch-ups, friends, and families.',
  },
  {
    icon: MessageCircle,
    title: 'Simple WhatsApp Ordering',
    description:
      'Build your bag right here, review every itemised detail, and prepare a clean WhatsApp order message in seconds.',
  },
];

export default function Home() {
  const { t } = useLanguage();
  usePageMeta({
    title: 'Narayani Pizza House & Cafe | Mangalwedha, Solapur',
    description: siteConfig.seo.defaultDescription,
  });

  const featuredCollection = menuItems
    .filter((item) => item.isFeatured && !item.isBestseller)
    .slice(0, 4);
  const previewGallery = galleryItems.slice(0, 6);

  return (
    <>
      {/* 3. Full-width Hero Section */}
      <HeroSection />

      {/* 4. Food Category Shortcuts */}
      <section id="categories" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('home.categoriesEyebrow')}
            title={t('home.categoriesTitle')}
            description={t('home.categoriesDesc')}
            action={
              <Link
                to="/menu"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8202D] transition-colors hover:text-[#971823]"
              >
                {t('home.exploreAll')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bestselling Items */}
      <BestsellerSection />

      {/* 6. Promotional Combo Banner */}
      <OfferBanner />

      {/* 7. Why Choose Narayani Section */}
      <section className="bg-[#F8F0E3] py-16 sm:py-20 lg:py-24 grain-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
                Why Choose Narayani
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold leading-[1.14] text-[#282321] sm:text-[2.5rem]">
                Comfort Food Served With Warmth &amp; Craft.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-[#777777]">
                At Narayani Pizza House &amp; Cafe, we focus on familiar favourites prepared
                thoughtfully — bringing crisp crusts, hearty snacks, and cool cafe drinks together
                under one welcoming roof in Mangalwedha.
              </p>
              <div className="mt-7 overflow-hidden rounded-2xl border border-[#E7DAC8] shadow-[0_14px_36px_-18px_rgba(40,35,33,0.2)]">
                <img
                  src="/images/hero/cafe-story.jpg"
                  alt="Illustrative warm interior of a boutique pizza house and cafe"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <p className="mt-2 text-[11px] text-[#777777]">
                Illustrative cafe interior mood — owner-supplied photos coming soon.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {whyChooseItems.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="rounded-2xl border border-[#E7DAC8] bg-white p-6 shadow-[0_8px_24px_-16px_rgba(40,35,33,0.12)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAECEE] text-[#B8202D]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-editorial text-xl font-semibold text-[#282321]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Featured Food Collection */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Curated Table"
            title="Featured Cafe Collection"
            description="Beyond signature pizzas — discover grilled paneer burgers, butter-toasted club sandwiches, and sparkling coolers."
            action={
              <Link
                to="/menu"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E7DAC8] bg-[#FCF8F2] px-5 py-2.5 text-sm font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:bg-[#B8202D] hover:text-white"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Order From Full Menu
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCollection.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Restaurant Gallery Preview */}
      <section className="bg-[#FCF8F2] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visual Tasting"
            title="From the Oven & Table"
            description="A preview of Narayani's editorial mood. Tap any frame to view full-screen. Authentic cafe photographs will replace illustrative previews as supplied."
            action={
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8202D] transition-colors hover:text-[#971823]"
              >
                Open Full Gallery
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <div className="mt-10">
            <GalleryGrid items={previewGallery} columns={3} />
          </div>
        </div>
      </section>

      {/* 10. Customer Testimonials */}
      <Testimonials />

      {/* 11. Location and Visit Section */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 overflow-hidden rounded-[28px] border border-[#EAE3DA] bg-[#FCF8F2] shadow-[0_18px_46px_-26px_rgba(40,35,33,0.18)] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-5 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
                {t('home.visitEyebrow')}
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold leading-tight text-[#282321] sm:text-[2.25rem]">
                {t('home.visitTitle')}
              </h2>
              <div className="mt-3">
                <StoreStatusBadge />
              </div>

              <div className="mt-6 space-y-4 text-sm text-[#282321]/85">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">Address</p>
                    <p className="mt-0.5 leading-relaxed text-[#777777]">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">Opening Hours</p>
                    <p className="mt-0.5 text-[#777777]">
                      {siteConfig.contact.openingHours.length > 0
                        ? siteConfig.contact.openingHours
                            .map((entry) => `${entry.days}: ${entry.hours}`)
                            .join(' · ')
                        : 'Confirmed timings will be listed here soon.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-[#282321]">WhatsApp</p>
                    <p className="mt-0.5 text-[#777777]">
                      {hasConfiguredWhatsApp()
                        ? `${siteConfig.contact.whatsappDisplay} — Order via your bag or message us directly.`
                        : 'Official store number pending confirmation.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
                >
                  <span>{t('home.getDirections')}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center rounded-full border border-[#E7DAC8] bg-white px-6 text-sm font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
                >
                  {t('home.contactPage')}
                </Link>
              </div>
            </div>

            <div className="min-h-[320px] bg-[#E7DAC8] lg:col-span-7">
              <iframe
                title="Google Map location for Narayani Pizza House & Cafe, Old Water Tank, Shivaji Nagar, Mangalwedha"
                src={siteConfig.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
