import React, { useEffect } from 'react';
import { SEOData } from '../../types/content';
import { STUDIO_ASSETS } from '../../content/assets';

export const SITE_ORIGIN = 'https://candygame.bond';

export interface SEOHeadProps {
  seo?: Partial<SEOData>;
  fallbackTitle?: string;
  fallbackDescription?: string;
  robots?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  if (!content) return;
  let el = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function resolveAbsoluteUrl(value?: string, fallbackPath = '/'): string {
  const raw = (value || fallbackPath).trim();
  if (/^https?:\/\//i.test(raw)) return raw;
  const cleaned = raw.startsWith('./') ? raw.slice(1) : raw;
  return `${SITE_ORIGIN}${cleaned.startsWith('/') ? cleaned : `/${cleaned}`}`;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  seo,
  fallbackTitle = 'CandyGame — Mobile Game Studio | Brain Hero & Stickman Painter',
  fallbackDescription = 'CandyGame is an independent mobile game studio crafting Brain Hero and Stickman Painter—playful brain puzzle and kids coloring games for Android on Google Play.',
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  jsonLd,
}) => {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : '';
  const keywordsString = (seo?.keywords || []).join(', ');

  useEffect(() => {
    const title = seo?.title || fallbackTitle;
    const description = seo?.description || fallbackDescription;
    const resolvedCanonical = resolveAbsoluteUrl(seo?.canonicalUrl, '/');
    const resolvedImage = resolveAbsoluteUrl(
      seo?.ogImage || STUDIO_ASSETS.homeHeroStudio.url
    );

    document.title = title;

    upsertMetaTag('name', 'description', description);
    upsertMetaTag('name', 'robots', robots);
    if (keywordsString) {
      upsertMetaTag('name', 'keywords', keywordsString);
    }

    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', 'CandyGame');
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:url', resolvedCanonical);
    upsertMetaTag('property', 'og:image', resolvedImage);

    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', resolvedImage);

    let canonicalTag = document.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', resolvedCanonical);

    if (jsonLdString) {
      let ldScript = document.getElementById('cg-jsonld');
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.setAttribute('id', 'cg-jsonld');
        ldScript.setAttribute('type', 'application/ld+json');
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = jsonLdString;
    }
  }, [
    seo?.title,
    seo?.description,
    seo?.canonicalUrl,
    seo?.ogImage,
    keywordsString,
    fallbackTitle,
    fallbackDescription,
    robots,
    jsonLdString,
  ]);

  return null;
};
