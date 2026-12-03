import heroImg from '../../assets/images/vosyn-hero.jpg';
import sketchMapImg from '../../assets/images/vosyn-sketch-map.jpg';
import sketchHubImg from '../../assets/images/vosyn-sketch-hub.jpg';
import sketchLangImg from '../../assets/images/vosyn-sketch-language.jpg';
import wireHubImg from '../../assets/images/vosyn-wireframe-hub.jpg';
import wireMapImg from '../../assets/images/vosyn-wireframe-map.jpg';
import affinityImg from '../../assets/images/vosyn-affinity-map.jpg';
import lofiImg from '../../assets/images/vosyn-lofi.jpg';
import v1Img from '../../assets/images/vosyn-v1.jpg';
import v2HeroImg from '../../assets/images/vosyn-v2-hero.jpg';
import v2ExploreImg from '../../assets/images/vosyn-v2-explore.jpg';
import v3DashImg from '../../assets/images/vosyn-v3-dashboard.jpg';
import v3WorkImg from '../../assets/images/vosyn-v3-workspace.jpg';
import finalImg from '../../assets/images/vosyn-final.jpg';
import storyboardImg from '../../assets/images/vosyn-storyboard.jpg';
import engage1 from '../../assets/images/vosyn-engage-1.jpg';
import engage2 from '../../assets/images/vosyn-engage-2.jpg';
import engage3 from '../../assets/images/vosyn-engage-3.jpg';
import engage4 from '../../assets/images/vosyn-engage-4.jpg';
import engage5 from '../../assets/images/vosyn-engage-5.jpg';
import engage6 from '../../assets/images/vosyn-engage-6.jpg';
import engage7 from '../../assets/images/vosyn-engage-7.jpg';
import engage8 from '../../assets/images/vosyn-engage-8.jpg';
import buttonsImg from '../../assets/images/vosyn-buttons.jpg';
import colorsImg from '../../assets/images/vosyn-colors.jpg';
import {
  Reveal, Head, CaseHero, Steps, ZoomShot, SectionBar, NextNav, useLightbox,
} from '../../components/CaseStudy/CaseStudy';

/* =========================================================
   CONTENT
   ========================================================= */

const SECTIONS = [
  { id: 'context', t: 'Context' },
  { id: 'research', t: 'Research' },
  { id: 'dashboard', t: 'Dashboard' },
  { id: 'engage', t: 'Engage' },
  { id: 'reflection', t: 'Reflection' },
];

const META = [
  { k: 'Role', v: 'Product Designer' },
  { k: 'I owned', v: 'Home dashboard, engage flow' },
  { k: 'Timeline', v: 'About 8 months' },
  { k: 'Team', v: '15 designers · PM · devs' },
];

const RESULTS = [
  { v: '10', l: 'people in moderated usability tests' },
  { v: '3', l: 'dashboard versions, the third selected' },
  { v: '50+', l: 'components built for the design system' },
  { v: '8', l: 'screens designed for the engage flow' },
];

const PROCESS = [
  { t: 'Explore and sketch', d: 'Principles, hand sketches and first wireframes.' },
  { t: 'Moderated tests', d: '10 people, across every core flow of the product.' },
  { t: 'Shared lo-fi', d: 'The PM finalised one base for all 15 designers.' },
  { t: 'Iterate, then merge', d: 'Dashboard V1 to V3, the engage flow, then the final with Darsh.' },
];

const PRINCIPLES = [
  'Accessibility', 'Global reach', 'Easy to use', 'Minimal', 'Less cognitive load',
  'Personalisation', 'Engagement', 'Curiosity', 'Cultural impact',
];

const SKETCHES = [
  { img: sketchMapImg, t: 'Explore by place', d: 'A world map of what’s trending.' },
  { img: sketchHubImg, t: 'Upload-first hub', d: 'A side menu and an upload box.' },
  { img: sketchLangImg, t: 'Language first', d: 'Pick a language once, then browse.' },
];

const STATS = [
  { v: '10', l: 'participants, with pre and post interviews' },
  { v: '7', l: 'core flows tested, from onboarding to VosynAssist' },
  { v: '5 / 10', l: 'couldn’t find how to give feedback on a translation' },
];

const FINDINGS = [
  {
    tag: 'On the dashboard',
    q: '“I just wanted to know what it gives me.”',
    who: 'Participant 9, skipping the onboarding tour',
    items: [
      'Layout felt cluttered: trending, genre and recommended blurred together',
      'No back button, so people asked how to go back',
      'VosynAssist was hard to find, and its text too small',
      'Hover previews were liked, and people wanted more',
    ],
  },
  {
    tag: 'On engaging with content',
    q: '“Should I report, rate, or comment?”',
    who: 'Participant 5, on giving feedback',
    items: [
      'Too many similar buttons on the content page',
      'Rate and thumbs up or down felt like two ways to rate',
      'Share was mistaken for watch party, and the reverse',
      'Feedback options weren’t clearly labelled',
    ],
  },
];

const VERSIONS = [
  {
    v: 'V1',
    t: 'Search-first',
    status: 'Rejected',
    tone: 'no',
    d: 'The lo-fi in Vosyn’s brand: one control bar for search, drag and drop, upload and language, with prompt cards showing what you can ask.',
    why: [
      'It leaned on search, but testing showed people didn’t yet know what to ask for.',
      'It read like a search engine. One participant said it looked “similar to Google”.',
    ],
    imgs: [{ src: v1Img, alt: 'Version 1: search-first landing page' }],
  },
  {
    v: 'V2',
    t: 'Explain, then explore',
    status: 'Rejected',
    tone: 'no',
    d: 'A hero that explains translation with a demo video, a home for each format, and VosynAssist as a chat bar on every screen.',
    why: [
      'It felt like a marketing page, not a home people would return to every day.',
      'Separate pages per format added clicks before anything to watch.',
    ],
    imgs: [
      { src: v2HeroImg, alt: 'Version 2 hero with a globe and language picker' },
      { src: v2ExploreImg, alt: 'Version 2 Explore Content page' },
    ],
  },
  {
    v: 'V3',
    t: 'A workspace for content',
    status: 'Partly selected',
    tone: 'mid',
    d: 'The assistant bar leads, Explore and Create Workspace are the two main actions, and every card can be translated or saved in place.',
    imgs: [
      { src: v3DashImg, alt: 'Version 3 workspace dashboard with content cards' },
      { src: v3WorkImg, alt: 'Version 3 workspace mode with a translation panel' },
    ],
  },
];

const FINAL_POINTS = [
  { t: 'Start anywhere', d: 'Search, upload or drag and drop from one bar at the top.' },
  { t: 'Browse by format', d: 'Watch, Listen, Read and News as tabs, instead of blurred categories.' },
  { t: 'Translate in place', d: '“Watch in your language” on every card, so the core value shows first.' },
];

const ENGAGE_POINTS = [
  { t: 'One action bar', d: 'Share, Save to playlist and Comment sit together under the player, each clearly labelled.' },
  { t: 'Review apart from report', d: 'Writing a review lives on the player, away from reporting a problem.' },
  { t: 'Share means share', d: 'Share opens platforms plus a personal message, so it can’t be mistaken for watch party.' },
];

const WIREFRAMES = [
  { img: engage1, t: 'Homepage' },
  { img: engage2, t: 'Select content' },
  { img: engage3, t: 'View and engage' },
  { img: engage4, t: 'Share with a message' },
  { img: engage5, t: 'Comment' },
  { img: engage6, t: 'Review' },
  { img: engage7, t: 'Save to playlist' },
  { img: engage8, t: 'Find the next thing' },
];

const LESSONS = [
  { t: 'Rejection is feedback', d: 'Each rejected version narrowed what the team wanted. V3 landed because of what V1 and V2 ruled out.' },
  { t: 'Co-designing beats competing', d: 'Sitting with Darsh to merge our ideas got to an approved dashboard faster than either of us alone.' },
  { t: 'Storyboard before screens', d: 'Mapping the engage journey first meant the wireframes answered real confusion, not just layout.' },
];

/* =========================================================
   PAGE
   ========================================================= */

export default function VosynCaseStudy() {
  const [open, lightbox] = useLightbox();

  return (
    <article className="cs">
      <SectionBar sections={SECTIONS} />

      <CaseHero
        label="VosynVerse · Vosyn"
        title="Designing the home dashboard for an AI translation platform"
        intro="On a team of 15 designers, I owned two parts of VosynVerse: the home dashboard and the flow for engaging with content. Both were shaped by usability testing I co-moderated, and the final dashboard I designed with a teammate was approved."
        img={heroImg}
        imgAlt="Final VosynVerse home dashboard with content cards, music player and language streak"
        open={open}
        meta={META}
        results={RESULTS}
      />

      {/* ================= CONTEXT ================= */}
      <section id="context" className="cs-wrap cs-section">
        <Head label="Context" title="Any content, in your language">
          VosynVerse pulls content from Netflix, Prime Video and others, then translates it into your language with
          AI. I owned two of the places people spend the most time: the home dashboard, where every session starts,
          and engaging with content, where people rate, comment, review, share and save.
        </Head>
        <Steps items={PROCESS} />

        <h3 className="cs-sub">Nine principles, then paper</h3>
        <Reveal className="cs-chips">
          {PRINCIPLES.map((p) => <span key={p}>{p}</span>)}
        </Reveal>
        <div className="cs-grid3 cs-grid3--spaced">
          {SKETCHES.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.06}>
              <ZoomShot src={s.img} alt={`Sketch: ${s.t}`} open={open} />
              <b>{s.t}</b>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
        <div className="cs-pair cs-pair--spaced">
          <Reveal>
            <ZoomShot src={wireHubImg} alt="Wireframe option 1: a hub" open={open} />
            <p className="cs-cap"><b>Option 1, a hub:</b> upload for subtitles and dubbing, with an AI chatbot for recommendations.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ZoomShot src={wireMapImg} alt="Wireframe option 2: explore by place" open={open} />
            <p className="cs-cap"><b>Option 2, explore by place:</b> trending content per country, filtered by platform and language.</p>
          </Reveal>
        </div>
      </section>

      {/* ================= RESEARCH ================= */}
      <section id="research" className="cs-wrap cs-section">
        <Head label="Research" title="Testing with 10 people">
          I co-moderated the sessions with Pamela, Chase and Hannah: running tasks, asking follow-up questions and
          logging time, success and quotes. The team clustered every note into an affinity map, and I pulled the
          findings for my two areas.
        </Head>
        <ul className="cs-stats">
          {STATS.map((s, i) => (
            <Reveal as="li" key={s.l} delay={i * 0.05}>
              <b>{s.v}</b>
              <span>{s.l}</span>
            </Reveal>
          ))}
        </ul>
        <Reveal className="cs-block-gap">
          <ZoomShot src={affinityImg} alt="Section of the affinity map" open={open} />
          <p className="cs-cap">One section of the affinity map. Each sticky is a participant observation; each grey label is a theme.</p>
        </Reveal>
        <ul className="cs-cards cs-block-gap">
          {FINDINGS.map((f, i) => (
            <Reveal as="li" key={f.tag} delay={i * 0.06}>
              <span>{f.tag}</span>
              <b>{f.q}</b>
              <p>{f.who}</p>
              <ul className="cs-ticks">
                {f.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ================= DASHBOARD ================= */}
      <section id="dashboard" className="cs-wrap cs-section">
        <Head label="Workstream 1" title="The home dashboard">
          After testing, our PM finalised one lo-fi for all 15 designers to build on. I designed three versions from
          it. The first two were rejected; parts of the third were selected, and Darsh and I combined them into the
          final, approved dashboard.
        </Head>
        <Reveal>
          <ZoomShot src={lofiImg} alt="The PM’s finalised lo-fi landing page" open={open} />
          <p className="cs-cap"><b>Shared starting point:</b> the PM’s lo-fi, the base every designer iterated on.</p>
        </Reveal>

        {VERSIONS.map((v) => (
          <div className="cs-screen cs-screen--version" key={v.v}>
            <Reveal className="cs-screen-text">
              <span className="cs-label">{v.v}</span>
              <h3>{v.t}</h3>
              <span className={`cs-status cs-status--${v.tone}`}>{v.status}</span>
              <p>{v.d}</p>
              {v.why && (
                <>
                  <b className="cs-why">Why it was rejected</b>
                  <ul className="cs-ticks">
                    {v.why.map((w) => <li key={w}>{w}</li>)}
                  </ul>
                </>
              )}
            </Reveal>
            <div className="cs-stack">
              {v.imgs.map((im, i) => (
                <Reveal key={im.alt} delay={i * 0.06}>
                  <ZoomShot src={im.src} alt={im.alt} open={open} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}

        <h3 className="cs-sub">Final, designed with Darsh</h3>
        <Reveal>
          <p className="cs-lead cs-lead--tight">
            We sat together and combined the selected parts of my V3 with Darsh’s direction. It keeps the workspace
            layout, format tabs and actionable cards, and adds personal touches like recently translated media.
          </p>
          <ZoomShot src={finalImg} alt="Final approved VosynVerse dashboard" open={open} />
        </Reveal>
        <ul className="cs-cards cs-block-gap">
          {FINAL_POINTS.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 0.06}>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ================= ENGAGE ================= */}
      <section id="engage" className="cs-wrap cs-section">
        <Head label="Workstream 2" title="Engaging with content">
          Participants couldn’t tell rate, report, comment and share apart. Before drawing screens, I storyboarded one
          person’s full journey, so the team could agree where each action belongs and in what order.
        </Head>
        <Reveal>
          <ZoomShot src={storyboardImg} alt="Eight-panel storyboard of the engage journey" open={open} />
          <p className="cs-cap">Open the app, pick something, share it with a message, comment, review and save it, then move on.</p>
        </Reveal>
        <ul className="cs-cards cs-block-gap">
          {ENGAGE_POINTS.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 0.06}>
              <b>{p.t}</b>
              <p>{p.d}</p>
            </Reveal>
          ))}
        </ul>

        <h3 className="cs-sub">From storyboard to wireframes</h3>
        <div className="cs-grid4">
          {WIREFRAMES.map((w, i) => (
            <Reveal key={w.t} delay={(i % 4) * 0.05}>
              <ZoomShot src={w.img} alt={`Wireframe ${i + 1}: ${w.t}`} open={open} />
              <p className="cs-cap"><b>{i + 1}</b> {w.t}</p>
            </Reveal>
          ))}
        </div>

        <h3 className="cs-sub">Also contributed: the design system</h3>
        <Reveal>
          <p className="cs-lead cs-lead--tight">
            I contributed accessibility-tested components to VosynVerse’s Material Design 3 based system, on a 4pt grid
            with responsive type for 1024, 1440 and 1920 px screens.
          </p>
        </Reveal>
        <div className="cs-pair">
          <Reveal>
            <ZoomShot src={buttonsImg} alt="Button component states" open={open} />
            <p className="cs-cap"><b>Buttons:</b> primary, secondary and glow, in every state.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ZoomShot src={colorsImg} alt="Colour palette with Figma variable names" open={open} />
            <p className="cs-cap"><b>Colours:</b> named Figma variables with hex values.</p>
          </Reveal>
        </div>
      </section>

      {/* ================= REFLECTION ================= */}
      <section id="reflection" className="cs-wrap cs-section cs-section--tight">
        <Head label="Reflection" title="Two rejections made the third work" />
        <ul className="cs-cards">
          {LESSONS.map((l, i) => (
            <Reveal as="li" key={l.t} delay={i * 0.06}>
              <b>{l.t}</b>
              <p>{l.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <NextNav prev={{ to: '/projects/5', t: 'Locus AI' }} next={{ to: '/projects/4', t: 'SpendSmart' }} />
      {lightbox}
    </article>
  );
}
