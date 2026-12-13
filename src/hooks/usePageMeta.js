import { useEffect } from 'react';

/* Sets the tab title, meta description and Open Graph / Twitter tags
   for a page, then restores the previous values when it unmounts.
   (Link previews on LinkedIn come from the static pages written by
   scripts/rationale-pages.js at build time; this covers the browser
   and search engines that run JavaScript.) */
export default function usePageMeta({ title, description, image, url, type = 'website' }) {
  useEffect(() => {
    if (!title) return undefined;

    const prevTitle = document.title;
    document.title = title;

    const tags = [
      ['name', 'description', description],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:type', type],
      ['property', 'og:url', url],
      ['property', 'og:image', image],
      ['name', 'twitter:card', image ? 'summary_large_image' : 'summary'],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', image],
    ];

    const restore = tags.map(([attr, key, value]) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      const created = !el;
      const prev = el?.getAttribute('content');
      if (!value) return null;
      if (created) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
      return () => (created ? el.remove() : el.setAttribute('content', prev));
    });

    return () => {
      document.title = prevTitle;
      restore.forEach((fn) => fn && fn());
    };
  }, [title, description, image, url, type]);
}
