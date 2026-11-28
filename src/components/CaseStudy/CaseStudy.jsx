import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from 'lucide-react';
import './CaseStudy.css';

/* ============================================================
   Shared building blocks for every case study, so they all
   look and behave the same: hero, headings, screens with zoom,
   annotated screens, sticky section bar, lightbox, next/prev.
   ============================================================ */

export const EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({ children, delay = 0, className, as = 'div', ...rest }) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
};

/* Section heading: small accent label, h2, short lead paragraph */
export const Head = ({ label, title, children }) => (
  <Reveal className="cs-head">
    {label && <span className="cs-label">{label}</span>}
    <h2>{title}</h2>
    {children && <p className="cs-lead">{children}</p>}
  </Reveal>
);

/* A screen on the page: rounded image, with a small expand button in the
   corner that opens it full size. `title` names the button for screen readers. */
export const Shot = ({ children, title, onExpand, className = '' }) => (
  <div className={`cs-browser ${className}`}>
    <div className="cs-browser-body">{children}</div>
    {onExpand && (
      <button type="button" className="cs-expand" onClick={onExpand} aria-label={`Open ${title || 'image'} full size`}>
        <Expand size={16} />
      </button>
    )}
  </div>
);

/* Image that opens full size on click, inside a Shot */
export const ZoomShot = ({ src, alt, open, crop, className = '' }) => (
  <Shot title={alt} onExpand={() => open(src, alt)} className={className}>
    <button type="button" className={crop ? `cs-crop ${crop}` : 'cs-zoom'} onClick={() => open(src, alt)}>
      <img src={src} alt={alt} loading="lazy" />
    </button>
  </Shot>
);

/* Lightbox: const [open, lightbox] = useLightbox(); render {lightbox} once */
export function useLightbox() {
  const [box, setBox] = useState(null);
  const open = useCallback((src, alt) => setBox({ src, alt }), []);
  useEffect(() => {
    if (!box) return undefined;
    const onKey = (e) => e.key === 'Escape' && setBox(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [box]);
  const el = (
    <AnimatePresence>
      {box && (
        <motion.div
          className="cs-lightbox"
          onClick={() => setBox(null)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={box.alt}
        >
          <button type="button" className="cs-lightbox-close" aria-label="Close" onClick={() => setBox(null)}>
            <X size={20} />
          </button>
          <motion.img
            src={box.src}
            alt={box.alt}
            initial={{ scale: 0.97 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
  return [open, el];
}

/* Hero: label, title, intro on the left, main screen on the right,
   then role/team facts and the result numbers full width. */
export function CaseHero({ label, title, intro, img, imgAlt, open, meta, results }) {
  const navigate = useNavigate();
  return (
    <header className="cs-wrap cs-hero">
      <button type="button" className="cs-back" onClick={() => navigate('/', { state: { scrollToProjects: true } })}>
        <ArrowLeft size={16} /> All work
      </button>
      <div className="cs-hero-grid">
        <Reveal>
          <span className="cs-label">{label}</span>
          <h1>{title}</h1>
          <p className="cs-intro">{intro}</p>
        </Reveal>
        <Reveal delay={0.1} className="cs-hero-shot">
          <Shot title={imgAlt} onExpand={() => open(img, imgAlt)}>
            <img src={img} alt={imgAlt} />
          </Shot>
        </Reveal>
      </div>

      {meta && (
        <Reveal delay={0.08}>
          <dl className="cs-meta">
            {meta.map((m) => (
              <div key={m.k}>
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}

      {results && (
        <Reveal delay={0.14}>
          <ul className="cs-results">
            {results.map((r) => (
              <li key={r.l}>
                <b>{r.v}</b>
                <span>{r.l}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </header>
  );
}

/* Row of short numbered steps (process, approach) */
export const Steps = ({ items }) => (
  <ol className="cs-steps">
    {items.map((s, i) => (
      <Reveal as="li" key={s.t} delay={i * 0.06}>
        <span>{String(i + 1).padStart(2, '0')}</span>
        <b>{s.t}</b>
        <p>{s.d}</p>
      </Reveal>
    ))}
  </ol>
);

/* Screen with numbered pins and matching notes beside it.
   spots: [{ x, y, t, d }] with x/y in % of the image. */
export function Annotated({ img, alt, spots, open, wide = false }) {
  const [spot, setSpot] = useState(null);
  return (
    <div className={`cs-annot${wide ? ' cs-annot--wide' : ''}`}>
      <Reveal className="cs-annot-shot">
        <Shot title={alt} onExpand={() => open(img, alt)}>
          <div className="cs-pins">
            <img src={img} alt={alt} loading="lazy" />
            {spots.map((h, i) => (
              <button
                key={h.t}
                type="button"
                className={`cs-pin${spot === i ? ' on' : ''}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onMouseEnter={() => setSpot(i)}
                onMouseLeave={() => setSpot(null)}
                onFocus={() => setSpot(i)}
                onBlur={() => setSpot(null)}
                aria-label={`${i + 1}. ${h.t}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </Shot>
      </Reveal>
      <ol className="cs-notes">
        {spots.map((h, i) => (
          <li
            key={h.t}
            className={spot === i ? 'on' : ''}
            onMouseEnter={() => setSpot(i)}
            onMouseLeave={() => setSpot(null)}
          >
            <span>{i + 1}</span>
            <div>
              <b>{h.t}</b>
              {h.d && <p>{h.d}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Sticky section bar: slides in under the site nav once the first section
   is reached, highlights the section being read, scrolls on click.
   The site nav stays visible above it, so the logo still goes home. */
export function SectionBar({ sections }) {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState(sections[0].id);
  const [top, setTop] = useState(64);
  const listRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const nav = document.querySelector('.nav-header');
      const navH = nav ? nav.getBoundingClientRect().height : 64;
      setTop(navH);
      const first = document.getElementById(sections[0].id);
      setShow(first ? first.getBoundingClientRect().top < navH + 120 : false);
      // active = last section whose top has passed 35% of the viewport
      const line = window.innerHeight * 0.35;
      let cur = sections[0].id;
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= line) cur = sec.id;
      });
      setActive(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections]);

  // keep the active label in view when the bar scrolls sideways (phones)
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-id="${active}"]`);
    if (el && listRef.current.scrollWidth > listRef.current.clientWidth) {
      el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
  }, [active]);

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className={`cs-bar${show ? ' is-on' : ''}`} style={{ top }} aria-label="Case study sections" aria-hidden={!show}>
      <ul ref={listRef} className="cs-wrap">
        {sections.map((sec) => (
          <li key={sec.id}>
            <a
              href={`#${sec.id}`}
              data-id={sec.id}
              className={active === sec.id ? 'on' : ''}
              aria-current={active === sec.id ? 'true' : undefined}
              tabIndex={show ? 0 : -1}
              onClick={(e) => go(e, sec.id)}
            >
              {sec.t}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* Live links (e.g. the shipped site) */
export const LiveLinks = ({ links }) => (
  <Reveal className="cs-links">
    {links.map((l) => (
      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
        {l.t} <ArrowUpRight size={16} />
      </a>
    ))}
  </Reveal>
);

/* Bulleted reflection list */
export const Bullets = ({ items }) => (
  <Reveal as="ul" className="cs-reflect">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </Reveal>
);

/* Previous / next project */
export const NextNav = ({ prev, next }) => (
  <nav className="cs-wrap cs-next" aria-label="More projects">
    <Link to={prev.to}>
      <ArrowLeft size={16} /> {prev.t}
    </Link>
    <Link to={next.to} className="primary">
      Next: {next.t} <ArrowRight size={16} />
    </Link>
  </nav>
);
