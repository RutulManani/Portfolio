import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/CaseStudy/CaseStudy';
import { loadArticles, formatDate } from '../lib/rationale';
import usePageMeta from '../hooks/usePageMeta';
import './Rationale.css';

const INTRO =
  'Short breakdowns of design decisions at products people use every day. Why they were made, what I feel about them, and sometimes how I think they could have been done.';

export default function Rationale() {
  const [articles, setArticles] = useState(null);

  useEffect(() => {
    let live = true;
    loadArticles().then((list) => live && setArticles(list));
    return () => { live = false; };
  }, []);

  usePageMeta({
    title: 'Rationale · Rutul Manani',
    description: INTRO,
    url: `${window.location.origin}/rationale`,
  });

  return (
    <main className="ra">
      <div className="ra-wrap">
        <Reveal as="header" className="ra-head">
          <h1>Rationale</h1>
          <p>{INTRO}</p>
        </Reveal>

        {articles && (
          <>
            <ul className="ra-grid">
              {articles.map((a, i) => (
                <Reveal as="li" key={a.slug} delay={Math.min(i, 3) * 0.06}>
                  <Link to={`/rationale/${a.slug}`} className="ra-card">
                    <span className="ra-card-cover">
                      <img src={a.coverUrl} alt="" loading={i < 4 ? 'eager' : 'lazy'} />
                    </span>
                    <span className="ra-meta">
                      <time dateTime={a.date}>{formatDate(a.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{a.readTime}</span>
                    </span>
                    <span className="ra-card-title">{a.title}</span>
                    <span className="ra-card-summary">{a.summary}</span>
                  </Link>
                </Reveal>
              ))}
            </ul>
            <p className="ra-note">New breakdowns every week.</p>
          </>
        )}
      </div>
    </main>
  );
}
