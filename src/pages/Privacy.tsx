import { Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { usePageMeta } from '../utils/seo';

export default function Privacy() {
  usePageMeta({
    title: 'Privacy & Ordering Terms',
    description:
      'Static website privacy notice and WhatsApp ordering terms for Narayani Pizza House & Cafe.',
  });

  return (
    <div className="bg-white">
      <section className="border-b border-[#EAE3DA] bg-[#F8F0E3] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8202D]">
            Transparency
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold tracking-[-0.02em] text-[#282321] sm:text-5xl">
            Privacy &amp; Ordering Terms
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#777777] sm:text-base">
            Clear, plain-language summary of how this static website handles browser storage and
            WhatsApp orders for {siteConfig.businessName}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        <article className="rounded-2xl border border-[#EAE3DA] bg-[#FCF8F2] p-6">
          <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-[#282321]">
            <Lock className="h-5 w-5 text-[#B8202D]" aria-hidden="true" />
            Zero Server Storage or Tracking
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#777777]">
            This website is a frontend-only static application with no backend database, no user
            accounts, and no payment gateway. Your form inputs are never uploaded to any website
            server or third-party CRM.
          </p>
        </article>

        <article className="rounded-2xl border border-[#EAE3DA] bg-[#FCF8F2] p-6">
          <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-[#282321]">
            <ShieldCheck className="h-5 w-5 text-[#B8202D]" aria-hidden="true" />
            Browser LocalStorage Usage
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#777777]">
            <li>
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#282321]">
                narayani_pizza_cafe_cart_v1
              </code>{' '}
              — keeps items in your shopping bag if you refresh the page.
            </li>
            <li>
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#282321]">
                narayani_last_order_v1
              </code>{' '}
              — stores your last prepared order locally so you can tap <strong>Order Again</strong>.
            </li>
            <li>
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#282321]">
                narayani_lang_v1
              </code>{' '}
              — remembers your English / Marathi language selection.
            </li>
          </ul>
          <p className="mt-3 text-xs text-[#777777]">
            You can clear these anytime by clearing your browser site data or emptying the bag.
          </p>
        </article>

        <article className="rounded-2xl border border-[#EAE3DA] bg-[#FCF8F2] p-6">
          <h2 className="flex items-center gap-2 font-editorial text-2xl font-semibold text-[#282321]">
            <MessageCircle className="h-5 w-5 text-[#B8202D]" aria-hidden="true" />
            WhatsApp Ordering Terms
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#777777]">
            Submitting checkout or party enquiry details only opens WhatsApp with a pre-filled
            message. Orders are <strong>not automatically placed, paid, or tracked</strong>. You
            must press <strong>Send</strong> inside WhatsApp, and orders are confirmed only after{' '}
            {siteConfig.businessName} replies with availability, final billing, and preparation
            time.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#777777]">
            Items marked with an asterisk (<strong>*</strong>) show placeholder preview rates
            until verified pricing is published.
          </p>
        </article>

        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex h-11 items-center rounded-full bg-[#B8202D] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#971823]"
          >
            Back to Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
