import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
}

/**
 * Dynamically updates document title, meta description, Open Graph,
 * and Twitter Card metadata on route changes.
 */
export function PageSEO({ title, description }: PageSEOProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (typeof window !== 'undefined') {
      setMeta('meta[property="og:url"]', 'property', 'og:url', window.location.origin + window.location.pathname);
    }
  }, [title, description]);

  return null;
}
