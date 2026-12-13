import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/CaseStudy/CaseStudy';
import { loadArticles, formatDate } from '../lib/rationale';
import { Markdown } from '../lib/markdown';
import usePageMeta from '../hooks/usePageMeta';
import './Rationale.css';

export default function RationaleArticle() {
  const { slug } = useParams();
  // undefined while loading, null when no article has this slug
  const [article, setArticle] = useState();

  useEffect(() => {
    let live = true;
    setArticle(undefined);
    loadArticles().then((list) => live && setArticle(list.find((a) => a.slug === slug) || null));
    return () => { live = false; };
  }, [slug]);

  usePageMeta({
    title: article ? `${article.title} · Rutul Manani` : undefined,
    description: article?.summary,
    image: article?.coverUrl ? new URL(article.coverUrl, window.location.origin).href : undefined,
    url: `${window.location.origin}/rationale/${slug}`,
    type: 'article',
  });

  if (article === undefined) return <main className="ra ra--article" />;

  if (article === null) {
    return (
      <main className="ra ra--article">
        <div className="ra-col">
          <h1 className="ra-title">This breakdown doesn’t exist</h1>
          <div className="ra-end">
            <Link to="/rationale" className="ra-btn"><ArrowLeft size={16} /> Back to Rationale</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="ra ra--article">
      <article className="ra-col">
        <Reveal as="header" className="ra-article-head">
          <Link to="/rationale" className="ra-back"><ArrowLeft size={16} /> Rationale</Link>
          <h1 className="ra-title">{article.title}</h1>
          <p className="ra-meta">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </p>
        </Reveal>

        <div className="ra-body">
          <Markdown source={article.body} resolveImage={article.resolve} />
        </div>

        <footer className="ra-end">
          {article.linkedinUrl && (
            <a href={article.linkedinUrl} target="_blank" rel="noopener noreferrer" className="ra-btn ra-btn--primary">
              Discuss on LinkedIn <ArrowUpRight size={16} />
            </a>
          )}
          <Link to="/rationale" className="ra-btn"><ArrowLeft size={16} /> Back to Rationale</Link>
        </footer>
      </article>
    </main>
  );
}
