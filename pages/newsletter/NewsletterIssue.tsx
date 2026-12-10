import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Mail } from 'lucide-react';
import Section from '../../components/Section';
import SEO from '../../components/SEO';
import NewsletterSignup from '../../components/NewsletterSignup';
import NotFound from '../NotFound';
import { SOCIAL_LINKS } from '../../constants';
import { NEWSLETTER_ISSUES, NEWSLETTER_PATH, issueBySlug, issuePath, type Block } from './newsletterIssues';

const SITE = 'https://nthakur.com';
const LINKEDIN = SOCIAL_LINKS.find(l => l.name === 'LinkedIn')!.url;

/** A link to a page on this site becomes a router link; anything else opens in a new tab. */
const SmartLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => {
  let internal: string | null = null;
  try {
    const u = new URL(href);
    if (u.protocol === 'https:' && (u.hostname === 'nthakur.com' || u.hostname === 'www.nthakur.com')) internal = `${u.pathname}${u.search}${u.hash}`;
  } catch { /* not a URL: treat as external */ }
  return internal
    ? <Link to={internal}>{children}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
};

/** Inline formatting used in the issue files: **bold**, *italic* and bare URLs. */
function inline(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\*([^*]+)\*|(https?:\/\/[^\s)]+[^\s).,])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${m.index}`;
    if (m[1]) out.push(<strong key={key}>{m[1]}</strong>);
    else if (m[2]) out.push(<em key={key}>{m[2]}</em>);
    else out.push(<SmartLink key={key} href={m[3]}>{m[3].replace(/^https?:\/\//, '')}</SmartLink>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** "Label: https://..." list items (the Go deeper links) read better as a linked label. */
function listItem(text: string): React.ReactNode {
  const m = text.match(/^(.+?):\s+(https?:\/\/\S+)$/);
  return m ? <SmartLink href={m[2]}>{m[1]}</SmartLink> : inline(text);
}

const BlockView: React.FC<{ b: Block }> = ({ b }) => {
  if (b.kind === 'h2') return <h2>{b.text}</h2>;
  if (b.kind === 'p') return <p>{inline(b.text)}</p>;
  const List = b.kind;
  return <List>{b.items.map((t, i) => <li key={i}>{listItem(t)}</li>)}</List>;
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const NewsletterIssuePage: React.FC = () => {
  const { slug } = useParams();
  const issue = issueBySlug(slug);
  if (!issue) return <NotFound />;

  const prev = NEWSLETTER_ISSUES[issue.number - 2];
  const next = NEWSLETTER_ISSUES[issue.number];
  const url = `${SITE}${issuePath(issue.slug)}`;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: issue.title,
        description: issue.preview,
        datePublished: issue.date,
        author: { '@type': 'Person', name: 'Naval Thakur', url: SITE },
        publisher: { '@type': 'Person', name: 'Naval Thakur' },
        isPartOf: { '@type': 'Periodical', name: 'The CognitiveOps Brief', url: `${SITE}${NEWSLETTER_PATH}` },
        mainEntityOfPage: url,
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'The CognitiveOps Brief', item: `${SITE}${NEWSLETTER_PATH}` },
        { '@type': 'ListItem', position: 3, name: `Issue ${issue.number}`, item: url },
      ] },
    ],
  };

  return (
    <>
      <SEO title={`${issue.title} | The CognitiveOps Brief #${issue.number} | Naval Thakur`} description={issue.preview} type="article" structuredData={schema} />

      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-300 mb-4">
            <Link to="/" className="hover:underline">Home</Link> <span aria-hidden="true">/</span>{' '}
            <Link to={NEWSLETTER_PATH} className="hover:underline">The CognitiveOps Brief</Link>
          </nav>
          <div className="eyebrow mb-5">Issue {issue.number} · {issue.tag}</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-4xl">{issue.title}</h1>
          <p className="text-xl text-slate-100 max-w-3xl mb-6">{issue.preview}</p>
          <p className="text-sm text-slate-300 flex items-center gap-2"><Calendar size={14} aria-hidden="true" /> {formatDate(issue.date)} · By Naval Thakur</p>
        </div>
      </div>

      <Section bg="white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <article className="article-body lg:col-span-2">
            {issue.blocks.map((b, i) => <BlockView key={i} b={b} />)}
          </article>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-6">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-2"><Mail size={18} className="text-primary dark:text-secondary" aria-hidden="true" /> Get the next issue</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">One idea for engineering leaders every two weeks, under five minutes to read.</p>
              <a href="#subscribe" className="btn btn-primary">Subscribe free</a>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="font-bold text-slate-900 dark:text-white mb-2">Discuss this issue</div>
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">Questions or a different view? Join the conversation on LinkedIn.</p>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Follow on LinkedIn</a>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <div className="font-bold text-slate-900 dark:text-white mb-3">All issues</div>
              <ol className="space-y-2 text-sm">
                {NEWSLETTER_ISSUES.map(i => (
                  <li key={i.slug}>
                    {i.slug === issue.slug
                      ? <span className="font-bold text-primary dark:text-secondary" aria-current="page">#{i.number} {i.title}</span>
                      : <Link to={issuePath(i.slug)} className="text-slate-700 dark:text-slate-300 hover:text-primary dark:hover:text-secondary">#{i.number} {i.title}</Link>}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>

        <nav aria-label="More issues" className="flex justify-between gap-4 mt-12 pt-6 border-t border-slate-200 dark:border-slate-700 text-sm font-semibold">
          {prev ? <Link to={issuePath(prev.slug)} className="inline-flex items-center gap-1 text-primary dark:text-secondary hover:underline"><ArrowLeft size={14} aria-hidden="true" /> Issue {prev.number}: {prev.title}</Link> : <span />}
          {next ? <Link to={issuePath(next.slug)} className="inline-flex items-center gap-1 text-primary dark:text-secondary hover:underline text-right">Issue {next.number}: {next.title} <ArrowRight size={14} aria-hidden="true" /></Link> : <span />}
        </nav>
      </Section>

      <Section bg="gray">
        <div id="subscribe" className="scroll-mt-24">
          <NewsletterSignup />
        </div>
      </Section>
    </>
  );
};

export default NewsletterIssuePage;
