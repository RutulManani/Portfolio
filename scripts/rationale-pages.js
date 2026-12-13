/* ============================================================
   Runs after `react-scripts build`.

   LinkedIn and other link previewers don't run JavaScript, so they
   only see build/index.html. For each Rationale article this writes
   build/rationale/<slug>/index.html: the same app shell, with the
   article's title, description and Open Graph image baked in. The
   React app then loads and renders the page as usual.
   ============================================================ */
const fs = require('fs');
const path = require('path');

const SITE = (process.env.SITE_URL || 'https://rutulmanani.com').replace(/\/$/, '');
const root = path.join(__dirname, '..');
const build = path.join(root, 'build');
const content = path.join(root, 'src', 'content', 'rationale');

const INTRO =
  'Short breakdowns of design decisions at products people use every day. Why they were made, what I feel about them, and sometimes how I think they could have been done.';

function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data = {};
  if (!m) return data;
  m[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(':');
    if (i < 1) return;
    let v = line.slice(i + 1).trim();
    if (/^(['"]).*\1$/.test(v)) v = v.slice(1, -1);
    data[line.slice(0, i).trim()] = v;
  });
  return data;
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const shellPath = path.join(build, 'index.html');
if (!fs.existsSync(shellPath)) {
  console.error('rationale-pages: build/index.html not found, run react-scripts build first.');
  process.exit(1);
}
const shell = fs.readFileSync(shellPath, 'utf8');

function writePage(dir, { title, description, url, image, type, published }) {
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}"/>`,
    `<link rel="canonical" href="${esc(url)}"/>`,
    `<meta property="og:site_name" content="Rutul Manani"/>`,
    `<meta property="og:type" content="${type}"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(description)}"/>`,
    `<meta property="og:url" content="${esc(url)}"/>`,
    image && `<meta property="og:image" content="${esc(image)}"/>`,
    published && `<meta property="article:published_time" content="${esc(published)}"/>`,
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}"/>`,
    `<meta name="twitter:title" content="${esc(title)}"/>`,
    `<meta name="twitter:description" content="${esc(description)}"/>`,
    image && `<meta name="twitter:image" content="${esc(image)}"/>`,
  ].filter(Boolean).join('');

  const html = shell
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, tags);

  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// The index page
writePage(path.join(build, 'rationale'), {
  title: 'Rationale · Rutul Manani',
  description: INTRO,
  url: `${SITE}/rationale`,
  type: 'website',
});

// One page per article
const folders = fs.existsSync(content) ? fs.readdirSync(content) : [];
let count = 0;
folders.forEach((folder) => {
  const md = path.join(content, folder, 'index.md');
  if (!fs.existsSync(md)) return;
  const data = frontmatter(fs.readFileSync(md, 'utf8'));
  const slug = data.slug || folder;
  const out = path.join(build, 'rationale', slug);

  let image;
  if (data.cover) {
    const src = path.join(content, folder, data.cover);
    if (fs.existsSync(src)) {
      fs.mkdirSync(out, { recursive: true });
      fs.copyFileSync(src, path.join(out, path.basename(data.cover)));
      image = `${SITE}/rationale/${slug}/${encodeURIComponent(path.basename(data.cover))}`;
    } else {
      console.warn(`rationale-pages: cover not found for ${slug}: ${data.cover}`);
    }
  }

  writePage(out, {
    title: `${data.title} · Rutul Manani`,
    description: data.summary || '',
    url: `${SITE}/rationale/${slug}`,
    image,
    type: 'article',
    published: data.date,
  });
  count++;
});

console.log(`rationale-pages: wrote ${count} article page(s) for ${SITE}`);
