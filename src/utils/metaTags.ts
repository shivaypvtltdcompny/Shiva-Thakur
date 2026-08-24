import { ServiceItem } from '../types';

export const DEFAULT_META = {
  title: 'Shivay Private Limited | Premium Digital & Creative Agency in Agra',
  description: 'Shivay Private Limited is a premium Agra-based digital and creative agency offering website development, graphic design, social media marketing, video, animation, branding and real estate marketing.',
  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://ais-pre-mfrriwbxo2z5vbtjncx2u6-212939145609.asia-east1.run.app',
};

function setOrUpdateMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  if (typeof document === 'undefined') return;

  let meta = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function updateMetaForService(service: ServiceItem | null) {
  if (typeof document === 'undefined') return;

  if (!service) {
    // Reset to default agency metadata
    document.title = DEFAULT_META.title;
    setOrUpdateMetaTag('name', 'description', DEFAULT_META.description);
    setOrUpdateMetaTag('property', 'og:title', DEFAULT_META.title);
    setOrUpdateMetaTag('property', 'og:description', DEFAULT_META.description);
    setOrUpdateMetaTag('property', 'og:image', DEFAULT_META.image);
    setOrUpdateMetaTag('property', 'og:url', DEFAULT_META.url);
    setOrUpdateMetaTag('name', 'twitter:title', DEFAULT_META.title);
    setOrUpdateMetaTag('name', 'twitter:description', DEFAULT_META.description);
    setOrUpdateMetaTag('name', 'twitter:image', DEFAULT_META.image);
    return;
  }

  const title = service.ogTitle || `${service.title} | Shivay Private Limited Agra`;
  const description = service.ogDescription || service.fullDesc || service.shortDesc;
  const image = service.ogImage || DEFAULT_META.image;
  const origin = window.location.origin;
  const url = `${origin}/?service=${service.id}`;

  // Update Page Title
  document.title = `${title} — Shivay Private Limited`;

  // Standard Meta
  setOrUpdateMetaTag('name', 'description', description);

  // Open Graph Tags
  setOrUpdateMetaTag('property', 'og:title', title);
  setOrUpdateMetaTag('property', 'og:description', description);
  setOrUpdateMetaTag('property', 'og:image', image);
  setOrUpdateMetaTag('property', 'og:url', url);
  setOrUpdateMetaTag('property', 'og:type', 'article');
  setOrUpdateMetaTag('property', 'og:site_name', 'Shivay Private Limited');

  // Twitter Cards Tags
  setOrUpdateMetaTag('name', 'twitter:card', 'summary_large_image');
  setOrUpdateMetaTag('name', 'twitter:title', title);
  setOrUpdateMetaTag('name', 'twitter:description', description);
  setOrUpdateMetaTag('name', 'twitter:image', image);
}
