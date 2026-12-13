/* ============================================================
   RATIONALE articles

   To publish a new one, add a folder, nothing else:

     src/content/rationale/<slug>/index.md   ← frontmatter + body
     src/content/rationale/<slug>/*.jpg      ← its images

   Frontmatter: title, slug, date (YYYY-MM-DD), summary, cover,
   linkedinUrl (may be empty), readTime. In the body, images are
   written as ![alt text](file-name.jpg), relative to the folder.
   ============================================================ */

// Webpack turns each file into a URL at build time, so new folders are
// picked up automatically.
const docs = require.context('../content/rationale', true, /\/index\.md$/);
const images = require.context('../content/rationale', true, /\.(png|jpe?g|webp|gif)$/i);

/* "key: value" lines between two --- fences */
export function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: text };
  const data = {};
  match[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':');
    if (i < 1) return;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
    data[key] = value;
  });
  return { data, body: match[2] };
}

/* Resolves an image path written in an article to its built URL */
function imageResolver(dir) {
  const keys = images.keys();
  return (src) => {
    if (!src || /^(https?:)?\/\//.test(src) || src.startsWith('/')) return src;
    const key = `${dir}${src.replace(/^\.\//, '')}`;
    return keys.includes(key) ? images(key) : src;
  };
}

let cache;

/* Every article, newest first. Fetched once, then cached. */
export function loadArticles() {
  if (!cache) {
    cache = Promise.all(
      docs.keys().map(async (key) => {
        const dir = key.replace(/index\.md$/, '');
        const text = await fetch(docs(key)).then((r) => r.text());
        const { data, body } = parseFrontmatter(text);
        const resolve = imageResolver(dir);
        return {
          ...data,
          slug: data.slug || dir.replace(/^\.\/|\/$/g, ''),
          coverUrl: resolve(data.cover),
          body,
          resolve,
        };
      }),
    ).then((list) => list.sort((a, b) => (a.date < b.date ? 1 : -1)));
  }
  return cache;
}

/* "2026-12-11" → "Dec 11, 2026", without time-zone drift */
export function formatDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
