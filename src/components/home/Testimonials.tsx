import { ExternalLink, MessageSquareHeart, Quote, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hasConfiguredGoogleReview, siteConfig } from '../../config/site';
import { customerReviews } from '../../data/reviews';
import { SectionHeading } from '../common/SectionHeading';

export function Testimonials() {
  const verifiedReviews = customerReviews.filter((review) => review.isVerified);
  const googleReviewReady = hasConfiguredGoogleReview();

  return (
    <section className="bg-[#F8F0E3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Community Voices"
          title={
            verifiedReviews.length > 0
              ? 'Loved Around Mangalwedha'
              : 'Guest Impressions & Stories'
          }
          description={
            verifiedReviews.length > 0
              ? 'Verified reflections shared by guests who visited Narayani Pizza House & Cafe.'
              : 'We only publish genuine, verified guest reviews. Visit us at Shivaji Nagar and share your experience to be featured here.'
          }
        />

        {verifiedReviews.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {verifiedReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col rounded-2xl border border-[#E7DAC8] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(40,35,33,0.16)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#B8202D]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-4 w-4 ${idx < review.rating ? 'fill-current' : 'text-[#E7DAC8]'}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#E7DAC8]" aria-hidden="true" />
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#282321]/85">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="mt-5 border-t border-[#EAE3DA] pt-3">
                  <p className="text-sm font-semibold text-[#282321]">{review.authorName}</p>
                  {(review.source || review.dateLabel) && (
                    <p className="text-xs text-[#777777]">
                      {[review.source, review.dateLabel].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-[#E7DAC8] bg-white p-8 text-center shadow-[0_12px_36px_-20px_rgba(40,35,33,0.16)] sm:p-10">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FAECEE] text-[#B8202D]">
              <MessageSquareHeart className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#282321]">
              Real Voices Coming Soon
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#777777]">
              We believe trust starts with honesty — so this space is reserved strictly for
              authentic customer feedback rather than invented testimonials. Once verified guest
              reviews are submitted, they will appear right here.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {googleReviewReady ? (
                <a
                  href={siteConfig.contact.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
                >
                  <Star className="h-4 w-4" aria-hidden="true" />
                  <span>Rate Us on Google</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
                >
                  Visit or Contact Us
                </Link>
              )}
              <Link
                to="/menu"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#E7DAC8] bg-[#FCF8F2] px-6 text-sm font-semibold text-[#282321] transition-colors hover:border-[#B8202D] hover:text-[#B8202D]"
              >
                Explore Menu
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
