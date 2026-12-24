import type { CustomerReview } from '../types';

/**
 * Verified customer reviews ONLY.
 *
 * Do NOT add invented or placeholder testimonials here.
 * Populate this array only with genuine reviews shared by real customers
 * (e.g., verified Google Maps reviews with permission or submitted feedback).
 *
 * Example structure:
 * {
 *   id: 'rev-1',
 *   authorName: 'Verified Customer Name',
 *   rating: 5,
 *   comment: 'Exact genuine quote from the customer.',
 *   dateLabel: 'Month Year',
 *   source: 'Google Review',
 *   isVerified: true,
 * }
 */
export const customerReviews: CustomerReview[] = [];
