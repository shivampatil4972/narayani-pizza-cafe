import { useEffect } from 'react';
import { siteConfig } from '../config/site';

interface PageMetaOptions {
  title: string;
  description?: string;
}

/**
 * Updates document title and meta description per route for clean client-side SEO.
 */
export function usePageMeta({ title, description }: PageMetaOptions): void {
  useEffect(() => {
    const fullTitle = title.includes(siteConfig.shortName)
      ? title
      : `${title} | ${siteConfig.businessName}`;
    document.title = fullTitle;

    const metaDesc = description ?? siteConfig.seo.defaultDescription;
    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.setAttribute('name', 'description');
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', metaDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', fullTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDesc);
  }, [title, description]);
}
