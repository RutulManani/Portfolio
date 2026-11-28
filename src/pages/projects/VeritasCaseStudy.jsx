import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  EASE, Reveal, Head, Shot as Browser, CaseHero, Annotated, SectionBar, NextNav, useLightbox,
} from '../../components/CaseStudy/CaseStudy';
import heroImg from '../../assets/images/veritas-home-hero.jpg';
import homeImg from '../../assets/images/veritas-home-final.jpg';
import earlyImg from '../../assets/images/veritas-early-vertical.jpg';
import motorImg from '../../assets/images/veritas-motor.jpg';
import healthImg from '../../assets/images/veritas-health.jpg';
import smeImg from '../../assets/images/veritas-sme.jpg';
import mobileImg from '../../assets/images/veritas-mobile.jpg';
import iaBeforeImg from '../../assets/images/veritas-ia-before.jpg';
import iaAfterImg from '../../assets/images/veritas-ia-after.jpg';
import movesImg from '../../assets/images/veritas-five-moves.jpg';

/* =========================================================
   CONTENT
   ========================================================= */

// sticky section bar (labels only, no numbers)
const SECTIONS = [
  { id: 'challenge', t: 'Challenge' },
  { id: 'research', t: 'Research' },
  { id: 'structure', t: 'Structure' },
  { id: 'moves', t: 'Five moves' },
  { id: 'design', t: 'Design' },
  { id: 'results', t: 'Results' },
];

const META = [
  { k: 'Role', v: 'UX/UI Design Lead' },
  { k: 'Company', v: 'Clarion Fintech' },
  { k: 'Timeline', v: '3 months' },
  { k: 'Team', v: '1 PM · 5 developers · 2 QA' },
];

const RESULTS = [
  { v: '~30%', l: 'more quote requests, per the team' },
  { v: '10,000+', l: 'customers on the platform' },
  { v: '25 → 11', l: 'steps from landing to payment' },
  { v: '12 → 0', l: 'dead-end links' },
];

const AUDIENCES = [
  { who: 'Customers', need: 'Compare prices, trust the company, talk to an advisor.', dest: 'Public website', sub: 'veritasins.com' },
  { who: 'Aspiring agents', need: 'Understand the role and earnings, then sign up.', dest: 'Agent recruitment site', sub: 'pos.veritasins.com' },
  { who: 'Field agents', need: 'Statements, renewals, claims and reports in one place.', dest: 'Agent portal and app', sub: 'Behind login' },
];

const STEPS = [
  { t: 'Research', d: 'Mapped the existing site with each team.' },
  { t: 'Structure', d: 'Defined who needs each page, and when.' },
  { t: 'Design', d: 'Designed the website and its key pages.' },
];

const FINDINGS = [
  { n: '12', l: 'dead-end links' },
  { n: '2', l: 'competing headers' },
  { n: '12', l: 'internal tools in public menus' },
  { n: '6', l: 'duplicated product journeys' },
  { n: '25', l: 'steps to payment' },
  { n: '3', l: 'audiences in one menu' },
];

const CONSTRAINTS = [
  { t: 'Serve buyers and agent recruits' },
  { t: 'Lead form before any price', fixed: true },
  { t: 'No links to unfinished pages' },
  { t: 'Internal tools behind login' },
  { t: 'Advisor callback on every page' },
  { t: 'Trust signals up front' },
  { t: 'Renewals and claims in the app' },
  { t: 'Room for new products' },
];

const SURFACES = [
  { t: 'Public website', job: 'Sells' },
  { t: 'Recruitment site', job: 'Signs up agents' },
  { t: 'Agent portal', job: 'Runs operations' },
];

// pins on the full homepage screenshot (x, y in % of the image)
const HOTSPOTS = [
  { x: 4, y: 4, t: 'Product bar', d: 'Every product one tap away, and easy to extend.' },
  { x: 4, y: 12.5, t: 'Value in three lines', d: 'Range, comparison and support, said once.' },
  { x: 4, y: 18.6, t: 'Trust signals', d: 'Google and Facebook ratings and customer count, above the fold.' },
  { x: 47, y: 26.5, t: 'Who we are', d: 'Replaces separate About, Mission and Vision pages.' },
  { x: 4, y: 45.5, t: 'Proof in numbers', d: 'Experience, agent network and clients at a glance.' },
  { x: 55, y: 57.5, t: 'Mobile app', d: 'Renewals and claims move to the app, off the website.' },
  { x: 40, y: 77.5, t: 'Partners', d: 'Insurer logos for credibility.' },
  { x: 2, y: 89.5, t: 'Footer', d: 'Compliance and legal details, out of the main menu.' },
];

const PRODUCTS = [
  { src: motorImg, t: 'Motor', alt: 'Veritas motor insurance page' },
  { src: healthImg, t: 'Health', alt: 'Veritas health insurance page' },
  { src: smeImg, t: 'SME', alt: 'Veritas SME insurance page' },
];

/* =========================================================
   PAGE
   ========================================================= */

export default function VeritasCaseStudy() {
  const [split, setSplit] = useState(true);
  const [open, lightbox] = useLightbox();

  return (
    <article className="cs">
      <SectionBar sections={SECTIONS} />
      {/* ================= HERO ================= */}
      <CaseHero
        label="Veritas · Clarion Fintech"
        title={<>Simplifying a multi&#8209;insurer insurance website</>}
        intro="I led the redesign of Veritas, an insurance broker selling motor, health, business and life cover from 25+ insurers. I audited the existing site with every team that ran it, defined a simpler structure, and designed the new website on top of it."
        img={heroImg}
        imgAlt="The redesigned Veritas homepage with a product bar, value points and ratings"
        open={open}
        meta={META}
        results={RESULTS}
      />

      {/* ================= CHALLENGE ================= */}
      <section id="challenge" className="cs-wrap cs-section">
        <Head label="The challenge" title="Three audiences, one website">
          Veritas had grown feature by feature. Customers, aspiring agents and field agents all used the same
          website and the same menu, so each group had to dig for what they needed. My brief was to simplify
          the site so a first-time buyer could get a price without help.
        </Head>

        <Reveal className="cs-toggle" >
          <div className="cs-switch" role="tablist" aria-label="Structure">
            {[{ k: false, t: 'One website' }, { k: true, t: 'Three experiences' }].map((o) => (
              <button
                key={o.t}
                type="button"
                role="tab"
                aria-selected={split === o.k}
                className={split === o.k ? 'on' : ''}
                onClick={() => setSplit(o.k)}
              >
                {o.t}
              </button>
            ))}
          </div>

          <div className="cs-router">
            <ul className="cs-aud">
              {AUDIENCES.map((a) => (
                <li key={a.who}>
                  <b>{a.who}</b>
                  <span>{a.need}</span>
                </li>
              ))}
            </ul>
            <svg className="cs-arrows" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
              {[50, 150, 250].map((y, i) => (
                <motion.path
                  key={y}
                  initial={false}
                  animate={{ d: split ? `M0 ${y} C 50 ${y}, 50 ${y}, 100 ${y}` : `M0 ${y} C 55 ${y}, 45 150, 100 150` }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <AnimatePresence mode="wait">
              {split ? (
                <motion.ul
                  key="split"
                  className="cs-dest"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  {AUDIENCES.map((a) => (
                    <li key={a.dest}>
                      <b>{a.dest}</b>
                      <span>{a.sub}</span>
                    </li>
                  ))}
                </motion.ul>
              ) : (
                <motion.div
                  key="one"
                  className="cs-dest cs-dest--one"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <b>One website</b>
                  <span>Public pages, agent tools and internal systems in a single menu.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>

      {/* ================= ROLE ================= */}
      <section className="cs-wrap cs-section cs-section--tight">
        <Head label="My role" title="Leading design end to end">
          I worked with a product manager, five developers and two QA engineers, along with the operations
          and sales teams who ran the site.
        </Head>
        <ol className="cs-steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.06}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <b>{s.t}</b>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* ================= RESEARCH ================= */}
      <section id="research" className="cs-wrap cs-section">
        <Head label="Research" title="Mapping the existing site">
          I ran mapping sessions with each team and put every page, form and flow on one board:{' '}
          <strong>1,011 pages and steps, 610 connections and 77 stakeholder notes.</strong> It gave every team
          the same view of the system.
        </Head>
        <Reveal>
          <Browser title="Audit map" onExpand={() => open(iaBeforeImg, 'Audit map of the existing site')} className="cs-map">
            <button type="button" className="cs-map-img" onClick={() => open(iaBeforeImg, 'Audit map of the existing site')}>
              <img src={iaBeforeImg} alt="Audit map of the existing Veritas site" loading="lazy" />
            </button>
          </Browser>
          <div className="cs-legend">
            <span><i style={{ background: '#f87171' }} />Dead end</span>
            <span><i style={{ background: '#facc15' }} />Duplicate</span>
            <span><i style={{ background: '#a78bfa' }} />Agent tool in a public place</span>
          </div>
        </Reveal>
        <ul className="cs-findings">
          {FINDINGS.map((f, i) => (
            <Reveal as="li" key={f.l} delay={(i % 3) * 0.05}>
              <b>{f.n}</b>
              <span>{f.l}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ================= CONSTRAINTS ================= */}
      <section className="cs-wrap cs-section cs-section--tight">
        <Head label="Constraints" title="Business constraints">
          Stakeholders set eight requirements. One was fixed: the lead form had to come before any price, so I
          designed when and how it appears.
        </Head>
        <Reveal as="ul" className="cs-checks">
          {CONSTRAINTS.map((c) => (
            <li key={c.t}>
              {c.t}
              {c.fixed && <em>Fixed</em>}
            </li>
          ))}
        </Reveal>
      </section>

      {/* ================= STRUCTURE ================= */}
      <section id="structure" className="cs-wrap cs-section">
        <Head label="Information architecture" title="The new structure">
          I asked one question of every page on the map: who needs this, and when? The answer split the site
          into three surfaces, each with one job.
        </Head>
        <ul className="cs-surfaces">
          {SURFACES.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.06}>
              <span>{s.job}</span>
              <b>{s.t}</b>
            </Reveal>
          ))}
        </ul>
        <Reveal>
          <Browser title="Simplified structure" onExpand={() => open(iaAfterImg, 'Simplified site structure')} className="cs-map">
            <button type="button" className="cs-map-img" onClick={() => open(iaAfterImg, 'Simplified site structure')}>
              <img src={iaAfterImg} alt="The simplified Veritas site structure" loading="lazy" />
            </button>
          </Browser>
        </Reveal>
      </section>

      {/* ================= FIVE MOVES ================= */}
      <section id="moves" className="cs-wrap cs-section">
        <Head label="How I simplified it" title="Five moves">
          Every page on the map got one decision: keep, merge, move, rename or remove. On the left is what
          existed, on the right is where it went, and every arrow is one decision.
        </Head>
        <Reveal>
          <Browser title="Five moves" onExpand={() => open(movesImg, 'How I simplified it: the five moves board')} className="cs-map">
            <button type="button" className="cs-board" onClick={() => open(movesImg, 'How I simplified it: the five moves board')}>
              <img src={movesImg} alt="Board of the five moves: what existed on the left, where each item went on the right, and the motor purchase flow before and after" loading="lazy" />
            </button>
          </Browser>
          <p className="cs-cap">Click to see the board full size.</p>
        </Reveal>
      </section>

      {/* ================= HOMEPAGE (annotated) ================= */}
      <section id="design" className="cs-wrap cs-section">
        <Head label="Final design" title="Designing the homepage">
          The homepage had to sell, build trust and route people, all in one scroll. Hover a note to find it on
          the page.
        </Head>
        <Annotated img={homeImg} alt="Full Veritas homepage" spots={HOTSPOTS} open={open} />
      </section>

      {/* ================= ITERATION ================= */}
      <section className="cs-wrap cs-section">
        <Head label="Design iteration" title="One change that scaled">
          My first version stacked products vertically beside the hero. My product lead pointed out that every
          new product would mean redesigning the layout, so I switched to a horizontal product bar that grows
          one tab at a time. <strong>That lesson changed how I design navigation: plan for what comes next.</strong>
        </Head>
        <div className="cs-pair">
          <Reveal>
            <Browser title="Early version" onExpand={() => open(earlyImg, 'Early version with vertical product buttons')}>
              <div className="cs-crop">
                <img src={earlyImg} alt="Early homepage version with products stacked vertically" loading="lazy" />
              </div>
            </Browser>
            <p className="cs-cap"><b>Before:</b> products stacked vertically. Each new one needs a new layout.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <Browser title="Final version" onExpand={() => open(homeImg, 'Final homepage with a horizontal product bar')}>
              <div className="cs-crop">
                <img src={homeImg} alt="Final homepage with a horizontal product bar" loading="lazy" />
              </div>
            </Browser>
            <p className="cs-cap"><b>After:</b> one horizontal bar. A new product is one more tab.</p>
          </Reveal>
        </div>
        <Reveal className="cs-proof">
          <p>Since launch, the team has added new products as tabs, with no layout changes.</p>
          <div className="cs-tabs">
            {['Life', 'Motor', 'Health', 'SME'].map((t) => <span key={t}>{t}</span>)}
            <motion.span
              className="new"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
            >
              + Sampoorna Suraksha
            </motion.span>
            <motion.span
              className="new"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.5, ease: EASE }}
            >
              + SocioKings
            </motion.span>
          </div>
        </Reveal>
      </section>

      {/* ================= PRODUCT PAGES ================= */}
      <section className="cs-wrap cs-section">
        <Head label="Final design" title="One template for every product">
          Motor, health, SME and life share one page template: one promise, one main action and one way to
          reach an advisor. Only the illustration and copy change.
        </Head>
        <div className="cs-products">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06} className={i === 0 ? 'cs-products-main' : ''}>
              <Browser title={`${p.t} insurance`} onExpand={() => open(p.src, p.alt)}>
                <button
                  type="button"
                  className={`cs-crop ${i === 0 ? 'cs-crop--hero' : 'cs-crop--wide'}`}
                  onClick={() => open(p.src, p.alt)}
                >
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </button>
              </Browser>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= MOBILE ================= */}
      <section className="cs-wrap cs-section">
        <div className="cs-mobile">
          <div>
            <Head label="Responsive" title="Designed for mobile too">
              Many customers compare insurance on their phones, so I designed every page responsive. The product
              bar becomes a row of icons, the menu folds into one button, and every section stacks without
              losing the callback or the trust signals.
            </Head>
          </div>
          <Reveal className="cs-phone">
            <div className="cs-phone-screen" tabIndex={0} aria-label="Mobile homepage, scrollable">
              <img src={mobileImg} alt="Veritas homepage on mobile" loading="lazy" />
            </div>
            <span className="cs-phone-hint">Scroll inside</span>
          </Reveal>
        </div>
      </section>

      {/* ================= RESULTS ================= */}
      <section id="results" className="cs-wrap cs-section">
        <Head label="Outcome" title="Results">
          The new website is live and used by more than 10,000 customers. The team reported about 30% more
          quote requests after launch, and the structure has taken on new products without a redesign.
        </Head>
        <Reveal className="cs-links">
          <a href="https://veritasins.com" target="_blank" rel="noopener noreferrer">
            veritasins.com <ArrowUpRight size={16} />
          </a>
          <a href="https://pos.veritasins.com" target="_blank" rel="noopener noreferrer">
            pos.veritasins.com <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>

      {/* ================= REFLECTION ================= */}
      <section className="cs-wrap cs-section cs-section--tight">
        <Head label="Reflection" title="What I'd do differently" />
        <Reveal as="ul" className="cs-reflect">
          <li>Test product names with real buyers through tree testing, not only agree them with stakeholders.</li>
          <li>Track drop-off on the lead form from day one, so decisions run on data.</li>
        </Reveal>
      </section>

      {/* ================= NEXT ================= */}
      <NextNav prev={{ to: '/projects/1', t: 'Airbnb' }} next={{ to: '/projects/5', t: 'Locus AI' }} />

      {/* ================= LIGHTBOX ================= */}
      {lightbox}
    </article>
  );
}
