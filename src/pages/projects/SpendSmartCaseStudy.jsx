import heroImg from '../../assets/images/spendsmart-prototype.png';
import wireframesImg from '../../assets/images/spendsmart-wireframes.png';
import interfaceImg from '../../assets/images/interface.jpg';
import challengesImg from '../../assets/images/spendsmart-challenges.png';
import expenseImg from '../../assets/images/spendsmart-expense-form.png';
import badgesImg from '../../assets/images/spendsmart-badges.png';
import reportsImg from '../../assets/images/spendsmart-reports.png';
import adminImg from '../../assets/images/spendsmart-admin.png';
import {
  Reveal, Head, CaseHero, Steps, ZoomShot, Annotated, SectionBar, Bullets, NextNav, useLightbox,
} from '../../components/CaseStudy/CaseStudy';

/* =========================================================
   CONTENT
   ========================================================= */

const SECTIONS = [
  { id: 'problem', t: 'Problem' },
  { id: 'idea', t: 'Idea' },
  { id: 'design', t: 'Design' },
  { id: 'testing', t: 'Testing' },
  { id: 'results', t: 'Results' },
];

const META = [
  { k: 'Role', v: 'UX/UI Designer & Developer' },
  { k: 'Context', v: 'Humber College' },
  { k: 'Timeline', v: '8 weeks' },
  { k: 'Stack', v: 'React · Node · MongoDB' },
];

const RESULTS = [
  { v: '83%', l: 'average task completion' },
  { v: '4.0/5', l: 'average ease rating' },
  { v: '4 of 5', l: 'testers would use it often' },
  { v: '3', l: 'UX issues fixed before coding' },
];

const LOOP = [
  { t: 'Pick a challenge', d: 'Start the day with one small goal, like cooking instead of eating out.' },
  { t: 'Log with a mood', d: 'Every purchase gets an amount, a category and how you felt.' },
  { t: 'Earn or lose points', d: '+10 for positive moods, −10 for negative ones. Feelings get a visible cost.' },
  { t: 'Keep the streak', d: 'Daily streaks and badges, from Common to Legendary, bring you back tomorrow.' },
];

const USERS = [
  { tag: 'Student', t: 'Amira', d: 'Buys coffee and snacks when stressed, then regrets it. Needs to see the pattern and a reason to stop.' },
  { tag: 'Instructor / admin', t: 'Sam', d: 'Wants students to build better money habits. Needs to curate challenges and see trends.' },
];

const SCREENS = [
  {
    t: 'Pick a challenge',
    d: 'Logging stays locked until a challenge starts, so every expense counts toward a goal.',
    img: challengesImg,
    spots: [
      { x: 27, y: 25, t: 'Rules up front: +10 points for positive moods, −10 for negative.' },
      { x: 30, y: 58, t: 'Five preset challenges, curated by admins.' },
      { x: 62, y: 87, t: 'A clear nudge explains why logging is locked.' },
    ],
  },
  {
    t: 'Log with a mood',
    d: 'Mood sits right beside amount and category: a core field, not an optional note.',
    img: expenseImg,
    spots: [
      { x: 72, y: 43, t: 'Mood is a core field, next to the amount.' },
      { x: 18, y: 30, t: 'A 24-hour countdown adds gentle urgency.' },
      { x: 14, y: 36, t: 'A streak counter rewards coming back daily.' },
      { x: 72, y: 81, t: 'The button lights up once a challenge is live.' },
    ],
  },
  {
    t: 'Earn badges',
    d: 'Rarity tiers turn one-off wins into a collection worth growing.',
    img: badgesImg,
    spots: [
      { x: 31, y: 45, t: 'Each badge shows what you did, points earned and the date.' },
      { x: 62, y: 83, t: 'Common, Rare, Epic and Legendary give long-term goals.' },
      { x: 12, y: 34, t: 'A progress bar fills as you complete the challenge.' },
    ],
  },
  {
    t: 'Spot patterns',
    d: 'A mood label sits beside every expense, so emotional spending is visible at a glance.',
    img: reportsImg,
    spots: [
      { x: 50, y: 35, t: 'Totals at a glance: entries, total spent, average.' },
      { x: 18, y: 47, t: 'Filter by category, sort by date.' },
      { x: 12, y: 60, t: 'Mood shown with every expense.' },
      { x: 88, y: 57, t: 'Edit or delete any entry.' },
    ],
  },
  {
    t: 'Admin tools',
    d: 'A separate, clearly labelled admin area with one tab per content type.',
    img: adminImg,
    spots: [
      { x: 58, y: 5, t: '"Admin" label in the nav, never confused with the user view.' },
      { x: 50, y: 31, t: 'One tab each for users, challenges, categories and badges.' },
      { x: 50, y: 62, t: 'Colour-coded counts for a quick health check.' },
    ],
  },
];

const TASKS = [
  { t: 'View or edit an expense', v: 100 },
  { t: 'Log a new expense', v: 90 },
  { t: 'Sign up and log in', v: 80 },
  { t: 'Use the admin dashboard', v: 60 },
];

const FIXES = [
  { area: 'Sign-up and login', found: 'No "Forgot password" or "Confirm password". Testers expected both.', fixed: 'Added both to the sign-up and login flow.' },
  { area: 'Admin dashboard', found: 'The weakest task (60%). Admin looked too much like the user view.', fixed: 'A labelled admin nav, distinct colours and one tab per content type.' },
  { area: 'Mood input', found: 'Some testers did not understand why mood mattered.', fixed: 'Helper text and a tooltip explaining it, while keeping it quick.' },
];

/* =========================================================
   PAGE
   ========================================================= */

export default function SpendSmartCaseStudy() {
  const [open, lightbox] = useLightbox();

  return (
    <article className="cs">
      <SectionBar sections={SECTIONS} />

      <CaseHero
        label="SpendSmart · Humber College"
        title="Gamified budgeting web app"
        intro="A budgeting web app that links every purchase to how a student felt, and turns better spending habits into a daily game. I designed, tested and built it end to end in 8 weeks."
        img={heroImg}
        imgAlt="SpendSmart dashboard with today’s challenge and the expense form"
        open={open}
        meta={META}
        results={RESULTS}
      />

      {/* ================= PROBLEM ================= */}
      <section id="problem" className="cs-wrap cs-section">
        <Head label="The problem" title="Trackers show what, not why">
          Students on tight budgets often buy because they feel stressed, bored or excited. Trackers only record
          the amount, so the habit behind it never changes.
        </Head>
        <Reveal className="cs-compare">
          <div>
            <span className="cs-label">A typical tracker</span>
            <p className="cs-entry"><b>Coffee</b><em>$3.50</em></p>
            <small>You know what you spent. That’s it.</small>
          </div>
          <div className="on">
            <span className="cs-label">SpendSmart</span>
            <p className="cs-entry"><b>Coffee</b><em>$3.50</em></p>
            <div className="cs-tags"><span>Stressed</span><span className="neg">−10 points</span></div>
            <small>You see why you spent it, and what it cost you.</small>
          </div>
        </Reveal>
      </section>

      {/* ================= IDEA ================= */}
      <section id="idea" className="cs-wrap cs-section">
        <Head label="The idea" title="One simple daily loop">
          Tag every expense with a mood, and turn spending less into a game you play once a day.
        </Head>
        <Steps items={LOOP} />

        <h3 className="cs-sub">Designed for two people</h3>
        <ul className="cs-cards">
          {USERS.map((u, i) => (
            <Reveal as="li" key={u.t} delay={i * 0.06}>
              <span>{u.tag}</span>
              <b>{u.t}</b>
              <p>{u.d}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ================= DESIGN ================= */}
      <section id="design" className="cs-wrap cs-section">
        <Head label="Design" title="From wireframe to interface">
          I sketched nine wireframes, then kept the two-column core in the final design: the challenge on the
          left, logging on the right, with a dark theme and lime accent to keep focus on the next action.
        </Head>
        <div className="cs-pair">
          <Reveal>
            <ZoomShot src={wireframesImg} alt="SpendSmart wireframes" open={open} crop="cs-crop--fill" />
            <p className="cs-cap"><b>Wireframes:</b> nine screens to agree the structure.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ZoomShot src={interfaceImg} alt="All SpendSmart interface screens" open={open} crop="cs-crop--fill" />
            <p className="cs-cap"><b>Interface:</b> every screen on the same layout, with points and mood built in.</p>
          </Reveal>
        </div>

        <h3 className="cs-sub">The final screens</h3>
        {SCREENS.map((s) => (
          <div className="cs-shotblock" key={s.t}>
            <Reveal>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </Reveal>
            <Annotated img={s.img} alt={`SpendSmart: ${s.t}`} spots={s.spots} open={open} wide />
          </div>
        ))}
      </section>

      {/* ================= TESTING ================= */}
      <section id="testing" className="cs-wrap cs-section">
        <Head label="Usability testing" title="5 testers found what I missed">
          I ran five think-aloud sessions on the Figma prototype, across four key tasks, before writing any code.
        </Head>
        <h3 className="cs-sub cs-sub--first">Task completion</h3>
        <Reveal as="ul" className="cs-bars">
          {TASKS.map((t) => (
            <li key={t.t}>
              <span>{t.t}</span>
              <i><em style={{ width: `${t.v}%` }} /></i>
              <b>{t.v}%</b>
            </li>
          ))}
        </Reveal>

        <h3 className="cs-sub">What I found, what I changed</h3>
        <ul className="cs-fixes">
          {FIXES.map((f, i) => (
            <Reveal as="li" key={f.area} delay={i * 0.05}>
              <b>{f.area}</b>
              <div><span>Found</span><p>{f.found}</p></div>
              <div className="fix"><span>Changed</span><p>{f.fixed}</p></div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ================= RESULTS ================= */}
      <section id="results" className="cs-wrap cs-section">
        <Head label="Outcome" title="Results">
          The tested design shipped as a working MERN app that I built myself: a React front end, a Node and
          Express API with JWT sign-in, and MongoDB for users, expenses, challenges and badges.
        </Head>
        <Reveal className="cs-chips">
          {['React', 'Node + Express', 'MongoDB Atlas', 'JWT auth', 'REST API'].map((c) => <span key={c}>{c}</span>)}
        </Reveal>

        <h3 className="cs-sub">What I'd do differently</h3>
        <Bullets
          items={[
            'Testing in Figma before coding paid off: three issues were far cheaper to fix there.',
            'Reward sticking to the challenge rather than a happy mood, so nobody is pushed to log a mood they didn’t feel.',
          ]}
        />
      </section>

      <NextNav prev={{ to: '/projects/5', t: 'Locus AI' }} next={{ to: '/projects/1', t: 'Airbnb' }} />
      {lightbox}
    </article>
  );
}
