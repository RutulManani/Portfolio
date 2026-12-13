/* ============================================================
   A small Markdown renderer for Rationale articles.
   Supports: ## and ### headings, paragraphs, images, - and 1.
   lists, > quotes, --- rules, [links](url), bare URLs, **bold**,
   *italic* and `code`. A paragraph that is just "Sources:" makes
   the list after it render as a quiet source list.
   ============================================================ */

const INLINE = /(\[([^\]]+)\]\(([^)\s]+)\))|(\*\*([^*]+)\*\*)|(\*([^*]+)\*|_([^_]+)_)|(`([^`]+)`)|(https?:\/\/[^\s)]+)/g;

function inline(text, keyBase = 'i') {
  const out = [];
  let last = 0;
  let m;
  let n = 0;
  // a fresh regex per call: nested calls (link text, bold) must not share lastIndex
  const re = new RegExp(INLINE.source, 'g');
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${n++}`;
    if (m[1]) out.push(<a key={key} href={m[3]} target="_blank" rel="noopener noreferrer">{inline(m[2], key)}</a>);
    else if (m[4]) out.push(<strong key={key}>{inline(m[5], key)}</strong>);
    else if (m[6]) out.push(<em key={key}>{inline(m[7] || m[8], key)}</em>);
    else if (m[9]) out.push(<code key={key}>{m[10]}</code>);
    else if (m[11]) out.push(<a key={key} href={m[11]} target="_blank" rel="noopener noreferrer">{m[11]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source, resolveImage = (s) => s }) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let para = [];
  let sourcesNext = false;

  const flush = () => {
    if (!para.length) return;
    const text = para.join(' ').trim();
    para = [];
    if (/^sources?:$/i.test(text)) {
      sourcesNext = true;
      blocks.push(<p key={blocks.length} className="ra-sources-label">{text.replace(/:$/, '')}</p>);
      return;
    }
    blocks.push(<p key={blocks.length}>{inline(text, `p${blocks.length}`)}</p>);
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const t = line.trim();
    let m;

    if (!t) { flush(); continue; }

    if ((m = t.match(/^(#{1,4})\s+(.*)$/))) {
      flush();
      const Tag = m[1].length <= 2 ? 'h2' : 'h3';
      blocks.push(<Tag key={blocks.length}>{inline(m[2], `h${blocks.length}`)}</Tag>);
      continue;
    }

    if ((m = t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      flush();
      blocks.push(
        <figure key={blocks.length} className="ra-figure">
          <img src={resolveImage(m[2])} alt={m[1]} loading="lazy" decoding="async" />
        </figure>,
      );
      continue;
    }

    if (/^(-{3,}|\*{3,})$/.test(t)) { flush(); blocks.push(<hr key={blocks.length} />); continue; }

    const ul = /^[-*]\s+/;
    const ol = /^\d+[.)]\s+/;
    if (ul.test(t) || ol.test(t)) {
      flush();
      const ordered = ol.test(t);
      const re = ordered ? ol : ul;
      const items = [];
      while (i < lines.length && re.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(re, ''));
        i++;
      }
      i--;
      const Tag = ordered ? 'ol' : 'ul';
      const k = blocks.length;
      blocks.push(
        <Tag key={k} className={sourcesNext ? 'ra-sources' : undefined}>
          {items.map((it, j) => <li key={j}>{inline(it, `l${k}-${j}`)}</li>)}
        </Tag>,
      );
      sourcesNext = false;
      continue;
    }

    if (t.startsWith('>')) {
      flush();
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quote.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      i--;
      blocks.push(<blockquote key={blocks.length}><p>{inline(quote.join(' '), `q${blocks.length}`)}</p></blockquote>);
      continue;
    }

    para.push(t);
  }
  flush();

  return <>{blocks}</>;
}
