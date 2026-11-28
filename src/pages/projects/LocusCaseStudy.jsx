import heroImg from '../../assets/images/Locus.png';
import connectImg from '../../assets/images/locus-connect.png';
import syncImg from '../../assets/images/locus-sync.png';
import homeImg from '../../assets/images/locus-home.png';
import askImg from '../../assets/images/locus-detail.png';
import explorerImg from '../../assets/images/locus-decision-log.png';
import pulseImg from '../../assets/images/locus-pulse.png';
import {
  Reveal, Head, CaseHero, Steps, ZoomShot, SectionBar, Bullets, NextNav, useLightbox,
} from '../../components/CaseStudy/CaseStudy';
import { Tokens, Playground } from './locus/LocusPlayground';

/* =========================================================
   CONTENT
   ========================================================= */

const SECTIONS = [
  { id: 'problem', t: 'Problem' },
  { id: 'system', t: 'Design system' },
  { id: 'how', t: 'How it works' },
  { id: 'product', t: 'Product' },
  { id: 'reflection', t: 'Reflection' },
];

const META = [
  { k: 'Role', v: 'AI UX/UI Designer' },
  { k: 'Company', v: 'PM Accelerator' },
  { k: 'Timeline', v: 'Jun – Aug 2026' },
  { k: 'Team', v: 'PM · AI/ML engineers · data scientists' },
];

const RESULTS = [
  { v: '70+', l: 'components in the system' },
  { v: '1', l: 'Button with 6 types, replacing 7' },
  { v: '17 / 25', l: 'interviewees asked for early access' },
  { v: '0', l: 'text pairs failing contrast' },
];

const PROBLEM_STATS = [
  { v: '94%', l: 'of PMs and designers lose a key decision a few times a year' },
  { v: '44%', l: 'lose one at least once a month' },
  { v: 'n = 25', l: 'people interviewed by the product team' },
];

const SYSTEM_STEPS = [
  { t: 'Audit', d: 'Listed every colour, font size and button in the file. Most of the mess was duplicates.' },
  { t: 'Foundations', d: 'Turned colour, spacing and type into named variables, so one change updates every screen.' },
  { t: 'Components', d: 'Merged duplicates, cleaned up names and added every missing state.' },
  { t: 'Handoff', d: 'Short notes per component, plus empty, loading and error screens for developers.' },
];

// what the system changed: new value first, the old state as a quiet "from"
const CHANGES = [
  { v: '1 Button', l: 'with 6 types', from: 'from 7 one-off buttons' },
  { v: '16', l: 'text styles', from: 'from 1' },
  { v: '10', l: 'components with every state', from: 'from 0' },
  { v: '0', l: 'contrast failures', from: 'from 10 text pairs' },
  { v: 'Named', l: 'colours, each with one job', from: 'from 44 hand-typed hex codes' },
];

const PRINCIPLES = [
  { t: 'Design every state', d: 'Hover, focus, disabled, loading, error and empty, not just the happy path.' },
  { t: 'Show the AI’s confidence', d: 'Every extracted decision carries a confidence score and a source, so people can check it.' },
  { t: 'Correct, don’t delete', d: 'Flag and Superseded keep the record honest when the AI or the team gets it wrong.' },
];

const HOW = [
  { img: connectImg, t: 'Connect your tools', d: 'Read-only access to Slack, Notion and Gmail in one click.' },
  { img: syncImg, t: 'Locus captures what matters', d: 'AI tags each message as a decision, action item or blocker.' },
  { img: homeImg, t: 'Find any decision', d: 'Search in plain language. Every answer links back to its thread.' },
];

const PRODUCT = [
  {
    img: askImg,
    when: 'Mid-meeting',
    t: 'Dashboard and Ask',
    d: '“What did we decide about the Q3 timeline?” typed into the dashboard’s Ask bar returns plain-language answers, each ending with its source channel and date.',
  },
  {
    img: explorerImg,
    when: 'Before a review',
    t: 'Memory Explorer',
    d: 'Every decision, filterable by type, with a source and status on each row. Old decisions are marked Superseded, not deleted.',
  },
  {
    img: pulseImg,
    when: 'Every Monday',
    t: 'Team Pulse',
    d: 'The week in one minute: top decisions, open action items and active blockers, with a thumbs up or down to tune it.',
  },
];

/* =========================================================
   PAGE
   ========================================================= */

export default function LocusCaseStudy() {
  const [open, lightbox] = useLightbox();

  return (
    <article className="cs">
      <SectionBar sections={SECTIONS} />

      <CaseHero
        label="Locus AI · PM Accelerator"
        title="Design system for an AI decision platform"
        intro="Locus AI reads a team’s Slack, Notion and Gmail, finds the decisions, action items and blockers, and makes them searchable. I designed and built its design system, the colours, type and 70+ components every screen is made from, and used it to design onboarding and the core screens."
        img={heroImg}
        imgAlt="The Locus design system: buttons, inputs, pricing cards, calendar and logo"
        open={open}
        meta={META}
        results={RESULTS}
      />

      {/* ================= PROBLEM ================= */}
      <section id="problem" className="cs-wrap cs-section">
        <Head label="The problem" title="Decisions get lost in chat">
          Teams decide things in Slack, Notion and email, then lose them. The same debate happens twice, and
          new hires spend their first week asking questions nobody has time to answer.
        </Head>
        <ul className="cs-stats">
          {PROBLEM_STATS.map((s, i) => (
            <Reveal as="li" key={s.l} delay={i * 0.06}>
              <b>{s.v}</b>
              <span>{s.l}</span>
            </Reveal>
          ))}
        </ul>
        <p className="cs-fine">Research by the product team before I joined, shown for context.</p>
      </section>

      {/* ================= DESIGN SYSTEM ================= */}
      <section id="system" className="cs-wrap cs-section">
        <Head label="My main work" title="The design system">
          I built and looked after the Locus design system in Figma, so the team could design faster and
          every screen looked and behaved the same.
        </Head>
        <Steps items={SYSTEM_STEPS} />

        <h3 className="cs-sub">What it changed</h3>
        <ul className="cs-stats">
          {CHANGES.map((c, i) => (
            <Reveal as="li" key={c.l} delay={(i % 5) * 0.05}>
              <b>{c.v}</b>
              <span>{c.l}</span>
              <small>{c.from}</small>
            </Reveal>
          ))}
        </ul>

        <h3 className="cs-sub">Colours with a job</h3>
        <Reveal>
          <p className="cs-lead cs-lead--tight">Each colour is used for one thing, so the product stays consistent. Click one to copy it.</p>
          <Tokens />
        </Reveal>

        <h3 className="cs-sub">Try the components</h3>
        <Reveal>
          <p className="cs-lead cs-lead--tight">Rebuilt from the Figma file. Pick a component, then change its properties.</p>
          <Playground />
        </Reveal>

        <h3 className="cs-sub">Three rules behind it</h3>
        <ul className="cs-cards">
          {PRINCIPLES.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 0.06}>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="cs-wrap cs-section">
        <Head label="Onboarding" title="Three steps, no new habits">
          Locus works inside the tools a team already uses, so onboarding had to take a minute, not a meeting.
        </Head>
        <div className="cs-grid3">
          {HOW.map((h, i) => (
            <Reveal key={h.t} delay={i * 0.06}>
              <ZoomShot src={h.img} alt={h.t} open={open} />
              <b>{h.t}</b>
              <p>{h.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= PRODUCT ================= */}
      <section id="product" className="cs-wrap cs-section">
        <Head label="Final design" title="One decision, three surfaces">
          Follow one decision, the team’s Q3 timeline, through a normal week.
        </Head>
        {PRODUCT.map((p) => (
          <div className="cs-screen" key={p.t}>
            <Reveal className="cs-screen-text">
              <span className="cs-label">{p.when}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </Reveal>
            <Reveal delay={0.06}>
              <ZoomShot src={p.img} alt={`Locus ${p.t}`} open={open} />
            </Reveal>
          </div>
        ))}
      </section>

      {/* ================= REFLECTION ================= */}
      <section id="reflection" className="cs-wrap cs-section cs-section--tight">
        <Head label="Reflection" title="What I learned">
          Designing for AI changed the job. The interface has to earn trust for an answer it did not write
          itself, so sources, confidence and flagging became core parts of the system, not extras.
        </Head>
        <Bullets
          items={[
            'Next, I would add dark mode. The colour tokens are already set up for it.',
            'Move the older screens onto the new Button, and test the flagging flow with real users.',
          ]}
        />
      </section>

      <NextNav prev={{ to: '/projects/6', t: 'Veritas' }} next={{ to: '/projects/4', t: 'SpendSmart' }} />
      {lightbox}
    </article>
  );
}
