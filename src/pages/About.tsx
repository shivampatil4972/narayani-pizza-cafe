import { ArrowRight, Coffee, Flame, HeartHandshake, MapPin, ShieldCheck, Utensils } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SectionHeading } from '../components/common/SectionHeading';
import { GalleryGrid } from '../components/home/GalleryGrid';
import { siteConfig } from '../config/site';
import { galleryItems } from '../data/gallery';
import { usePageMeta } from '../utils/seo';

const philosophyPillars = [
  {
    icon: Flame,
    title: 'Careful Preparation',
    description:
      'Focus on warm bakes, crisp edges, balanced sauces, and neat plating across pizzas, burgers, sandwiches, and sides.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean & Honest Experience',
    description:
      'From transparent ordering details to straightforward pricing once confirmed, clarity matters on every visit.',
  },
  {
    icon: Utensils,
    title: 'Familiar Favourites Together',
    description:
      'Designed so groups with different cravings — cheesy pizza, grilled sandwich, spiced fries, or chilled cooler — can order from one table.',
  },
  {
    icon: HeartHandshake,
    title: 'Warm Neighborhood Hospitality',
    description:
      'Conveniently situated at Old Water Tank, Shivaji Nagar in Mangalwedha for casual hangouts, family plates, and takeaway pickups.',
  },
];

export default function About() {
  usePageMeta({
    title: 'About Us',
    description:
      'Learn about Narayani Pizza House & Cafe in Shivaji Nagar, Mangalwedha — our food philosophy, cafe experience, and hospitality.',
  });

  const ambiencePreview = galleryItems.filter(
    (item) => item.category === 'ambience' || item.category === 'moments'
  ).slice(0, 3);

  return (
    <div className="bg-white">
      {/* Intro Hero */}
      <section className="border-b border-[#EAE3DA] bg-[#F8F0E3] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
              About Narayani
            </p>
            <h1 className="mt-2 font-editorial text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-[#282321] sm:text-5xl">
              Good Food, Easy Conversations, Right in Mangalwedha.
            </h1>
            <p className="mt-5 text-[0.98rem] leading-relaxed text-[#777777]">
              {siteConfig.businessName} brings together the comfort of oven-baked pizzas, crispy
              burgers, butter-toasted sandwiches, golden fries, and chilled cafe drinks in a relaxed
              setting at Old Water Tank, Shivaji Nagar.
            </p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-[#777777]">
              Whether you are stopping by for a quick evening bite or putting together a table for
              friends and family, our focus is simple: warm plates, approachable hospitality, and a
              smooth ordering experience.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/menu"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E7DAC8] bg-white px-6 text-sm font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Find Us</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-[#E7DAC8] bg-white p-2 shadow-[0_20px_50px_-24px_rgba(40,35,33,0.22)]">
              <img
                src="/images/hero/cafe-story.jpg"
                alt="Illustrative warm interior photograph of a boutique pizza house and cafe"
                className="aspect-[16/10] w-full rounded-[20px] object-cover"
              />
            </div>
            <p className="mt-2.5 text-center text-[11px] text-[#777777]">
              Illustrative cafe ambience photo — owner-supplied photographs will be added when
              provided.
            </p>
          </div>
        </div>
      </section>

      {/* Food Philosophy & Quality */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Our Food Philosophy"
          title="Thoughtful Preparation, Zero Pretence."
          description="Instead of inventing backstory claims, we let the food direction and warm cafe experience speak for themselves."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {philosophyPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#EAE3DA] bg-[#FCF8F2] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#B8202D] shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-editorial text-xl font-semibold text-[#282321]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#777777]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Story & Visit Block */}
      <section className="bg-[#FCF8F2] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-[24px] border border-[#EAE3DA] lg:col-span-6">
              <img
                src="/images/gallery/gallery-table.jpg"
                alt="Illustrative sunlit cafe table corner with pizza slice and iced cold coffee"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
                <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                The Narayani Table
              </span>
              <h2 className="mt-2 font-editorial text-3xl font-semibold leading-tight text-[#282321] sm:text-4xl">
                A Place Built for Pizza Cravings &amp; Cafe Breaks.
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-[#777777]">
                This website is crafted to showcase Narayani Pizza House &amp; Cafe clearly and
                honestly. As the team confirms menu additions, official founding notes, and fresh
                in-store photography, this page can be updated directly from local TypeScript files.
              </p>

              <dl className="mt-6 grid gap-4 border-t border-[#E7DAC8] pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8202D]">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#282321]">
                    Old Water Tank, Shivaji Nagar
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B8202D]">
                    City &amp; PIN
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#282321]">
                    Mangalwedha, Solapur – 413305
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Inside the Mood"
          title="Moments From the Table"
          description="Illustrative food and ambience photography previewing Narayani's visual direction."
          action={
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8202D] hover:text-[#971823]"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-10">
          <GalleryGrid items={ambiencePreview} columns={3} />
        </div>
      </section>
    </div>
  );
}
