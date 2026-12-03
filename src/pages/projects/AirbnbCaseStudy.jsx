import heroImg from '../../assets/images/Airbnb.png';
import competitiveImg from '../../assets/images/competitive-nalysis.png';
import journeyImg from '../../assets/images/User-journeymap.png';
import screenerImg from '../../assets/images/airbnb-screener.png';
import guide1Img from '../../assets/images/airbnb-discussion-guide-1.jpg';
import guide2Img from '../../assets/images/airbnb-discussion-guide-2.jpg';
import homeFeedImg from '../../assets/images/airbnb-home-feed.jpg';
import suggestImg from '../../assets/images/airbnb-suggest-me.jpg';
import addCompareImg from '../../assets/images/airbnb-add-to-compare.jpg';
import compareImg from '../../assets/images/airbnb-compare.jpg';
import mapImg from '../../assets/images/airbnb-map-and-area.jpg';
import listingImg from '../../assets/images/airbnb-listing-details.jpg';
import reviewsImg from '../../assets/images/airbnb-guest-reviews.jpg';
import { Play, ArrowUpRight } from 'lucide-react';
import {
  Reveal, Head, CaseHero, ZoomShot, SectionBar, Bullets, NextNav, useLightbox,
} from '../../components/CaseStudy/CaseStudy';

/* =========================================================
   CONTENT
   ========================================================= */

const SECTIONS = [
  { id: 'problem', t: 'Problem' },
  { id: 'research', t: 'Research' },
  { id: 'insights', t: 'Insights' },
  { id: 'solution', t: 'Solution' },
  { id: 'next', t: 'Next steps' },
];

const META = [
  { k: 'Role', v: 'UX Researcher & UI Designer' },
  { k: 'Context', v: 'Humber College' },
  { k: 'Methods', v: 'Benchmarking · Interviews · Journey map' },
  { k: 'Platform', v: 'Mobile' },
];

const RESULTS = [
  { v: '10', l: 'user interviews' },
  { v: '3', l: 'platforms benchmarked' },
  { v: '6', l: 'research insights' },
  { v: '7', l: 'design changes' },
];

const HEURISTICS = [
  { t: 'Booking.com', v: 4.5 },
  { t: 'Vrbo', v: 4 },
  { t: 'Airbnb', v: 3 },
];

const GAPS = [
  'No side-by-side comparison',
  'Location hidden until booked',
  'Beds and baths hidden on cards',
  'No saved search history',
  'No loyalty programme',
  'Inconsistent icon labels',
];

const INSIGHTS = [
  { phase: 'Decision', t: 'Verification they can trust', d: 'Users stopped short of booking when a listing had no verified label.' },
  { phase: 'Decision', t: 'Real reviews, not curated ones', d: '“I don’t trust a 4.9 from 12 reviews.” Users wanted guest photos, not just stars.' },
  { phase: 'Exploration', t: 'Price clarity', d: 'Price changes between preview and checkout sent users to competitors.' },
  { phase: 'Exploration', t: 'Group setups up front', d: 'Group planners couldn’t see beds and bathrooms without opening every listing.' },
  { phase: 'Decision', t: 'Confidence in the area', d: 'Not knowing the neighbourhood before booking was a safety dealbreaker.' },
  { phase: 'Decision', t: 'Help before paying', d: 'Unanswered questions before booking killed trust in the stay.' },
];

const SCREENS = [
  { t: 'Home feed', img: homeFeedImg, q: '“I have to open 15 listings just to compare basics.”', d: 'Beds, baths and a Verified check on every card, with Compare and Suggest Me one tap away.' },
  { t: 'Suggest Me', img: suggestImg, q: '“I don’t know where to start looking.”', d: 'A short guided form returns a shortlist instead of thousands of results.' },
  { t: 'Add to compare', img: addCompareImg, q: '“I always check multiple platforms before deciding.”', d: 'Similar stays are suggested to compare, so nobody leaves Airbnb to compare elsewhere.' },
  { t: 'Compare', img: compareImg, q: 'Price surprises sent users to competitors.', d: 'Price, features and amenities side by side, with missing items clearly marked.' },
  { t: 'Map and area', img: mapImg, q: 'Users couldn’t judge the neighbourhood.', d: 'Prices on the map, a Verified badge by the location and nearby attractions before booking.' },
  { t: 'Listing details', img: listingImg, q: '“I don’t book listings without verified labels.”', d: 'When each photo was taken, how many guests were satisfied, and a specialist to ask.' },
  { t: 'Guest reviews', img: reviewsImg, q: '“I don’t trust a 4.9 from 12 reviews.”', d: 'Guest photos, an accuracy score and trip-type tags turn reviews into evidence.' },
];

const RECORDINGS = [
  { t: 'Interview 1', who: 'Group traveller', href: 'https://drive.google.com/file/d/1Vl1GN-76x2HKyPoRKb_-2PUIJqCKB2Cy/view' },
  { t: 'Interview 2', who: 'Group traveller', href: 'https://drive.google.com/file/d/1QhBB0tsgS0Px0YA0V-ZTvkF2e-d48IOC/view' },
];

const NEXT = [
  { t: 'Test the new flows', d: 'Usability-test Suggest Me and Compare with first-time and group bookers.' },
  { t: 'Measure what matters', d: 'Track booking completion and the time it takes to build a shortlist.' },
  { t: 'Solve group decisions', d: 'A shared shortlist with voting, since groups still decide outside the app.' },
];

/* =========================================================
   PAGE
   ========================================================= */

export default function AirbnbCaseStudy() {
  const [open, lightbox] = useLightbox();

  return (
    <article className="cs">
      <SectionBar sections={SECTIONS} />

      <CaseHero
        label="Airbnb · Humber College"
        title="Building trust so guests book with confidence"
        intro="Guests explored Airbnb but left right before booking, because they couldn’t trust what they saw. I benchmarked competitors, interviewed 10 travellers, found where trust breaks, and designed small changes that rebuild it at the moment of decision."
        img={heroImg}
        imgAlt="Two phones showing Airbnb listing concepts with verified details"
        open={open}
        meta={META}
        results={RESULTS}
      />

      {/* ================= PROBLEM ================= */}
      <section id="problem" className="cs-wrap cs-section">
        <Head label="The problem" title="Browsing, but not booking">
          The brief was to make Airbnb the first choice for authentic travel. Early benchmarking showed people
          browsed Airbnb, then booked elsewhere, and that Airbnb lagged its competitors on the basics.
        </Head>
        <h3 className="cs-sub cs-sub--first">Usability heuristics score, out of 5</h3>
        <Reveal as="ul" className="cs-bars">
          {HEURISTICS.map((s) => (
            <li key={s.t}>
              <span>{s.t}</span>
              <i><em style={{ width: `${(s.v / 5) * 100}%` }} /></i>
              <b>{s.v}</b>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ================= RESEARCH ================= */}
      <section id="research" className="cs-wrap cs-section">
        <Head label="Research" title="Competitors first, then travellers">
          I compared Airbnb, Vrbo and Booking.com on value, business goals, key tasks and Nielsen’s heuristics.
          Six gaps stood out.
        </Head>
        <Reveal>
          <ZoomShot src={competitiveImg} alt="Competitive analysis of Airbnb, Vrbo and Booking.com" open={open} crop="cs-crop--board" />
        </Reveal>
        <Reveal className="cs-chips cs-chips--gaps">
          {GAPS.map((g) => <span key={g}>{g}</span>)}
        </Reveal>

        <h3 className="cs-sub">10 interviews about the last trip people booked</h3>
        <Reveal>
          <p className="cs-lead cs-lead--tight">
            I screened for 18 to 40 year olds who had recently booked a group or first-time trip and paid for it,
            then walked through their last booking with a discussion guide.
          </p>
        </Reveal>
        <div className="cs-recordings">
          {RECORDINGS.map((r, i) => (
            <Reveal key={r.href} delay={i * 0.06}>
              <a className="cs-recording" href={r.href} target="_blank" rel="noopener noreferrer">
                <span className="cs-play" aria-hidden="true"><Play size={22} fill="currentColor" /></span>
                <span className="cs-recording-text">
                  <span className="cs-label">{r.who}</span>
                  <b>{r.t}: watch the recording</b>
                  <small>Real session from my research, on Google Drive</small>
                </span>
                <ArrowUpRight className="cs-recording-arrow" size={22} aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>

        <div className="cs-grid3">
          {[
            { src: screenerImg, t: 'Screener' },
            { src: guide1Img, t: 'Discussion guide, page 1' },
            { src: guide2Img, t: 'Discussion guide, page 2' },
          ].map((d, i) => (
            <Reveal key={d.t} delay={i * 0.06}>
              <ZoomShot src={d.src} alt={d.t} open={open} crop="cs-crop--doc" />
              <b>{d.t}</b>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= INSIGHTS ================= */}
      <section id="insights" className="cs-wrap cs-section">
        <Head label="Insights" title="A trust problem, not a navigation problem">
          People found options easily. They just couldn’t trust them enough to book.
        </Head>
        <ul className="cs-cards">
          {INSIGHTS.map((n, i) => (
            <Reveal as="li" key={n.t} delay={(i % 3) * 0.05}>
              <span>{n.phase}</span>
              <b>{n.t}</b>
              <p>{n.d}</p>
            </Reveal>
          ))}
        </ul>

        <h3 className="cs-sub">Where confidence collapses</h3>
        <Reveal>
          <p className="cs-lead cs-lead--tight">
            Mapping the full booking journey showed travellers are happiest while exploring, then confidence drops
            sharply at the Decision stage, right before they pay.
          </p>
          <ZoomShot src={journeyImg} alt="Journey map of the Airbnb booking path" open={open} crop="cs-crop--board" />
        </Reveal>
      </section>

      {/* ================= SOLUTION ================= */}
      <section id="solution" className="cs-wrap cs-section">
        <Head label="Solution" title="Earning trust before asking for it">
          Seven small changes across the booking path, each answering something travellers told me.
        </Head>
        <div className="cs-phones">
          {SCREENS.map((s, i) => (
            <Reveal key={s.t} delay={(i % 4) * 0.05} className="cs-phone-item">
              <button type="button" className="cs-screen-card" onClick={() => open(s.img, `Airbnb: ${s.t}`)} aria-label={`Open ${s.t} full size`}>
                <img src={s.img} alt={`Airbnb concept: ${s.t}`} loading="lazy" />
              </button>
              <b>{s.t}</b>
              <q>{s.q}</q>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= NEXT STEPS ================= */}
      <section id="next" className="cs-wrap cs-section">
        <Head label="Next steps" title="What I would do next" />
        <ul className="cs-cards">
          {NEXT.map((n, i) => (
            <Reveal as="li" key={n.t} delay={i * 0.06}>
              <b>{n.t}</b>
              <p>{n.d}</p>
            </Reveal>
          ))}
        </ul>
        <h3 className="cs-sub">What I learned</h3>
        <Bullets
          items={[
            'The problem people describe is rarely the real one: they said they couldn’t find options, but they couldn’t trust them.',
            'Trust is a system, not a feature. Badges, guest photos, comparison and photo dates only work together.',
          ]}
        />
      </section>

      <NextNav prev={{ to: '/projects/4', t: 'SpendSmart' }} next={{ to: '/projects/6', t: 'Veritas' }} />
      {lightbox}
    </article>
  );
}
