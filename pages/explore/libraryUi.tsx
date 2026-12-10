/**
 * Building blocks shared by the two thinking libraries (mental models and cognitive biases):
 * URL-backed filter state, filter chips, the list/cards toggle, the A–Z bar, related links
 * and the layout of an entry page.
 */
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, LayoutGrid, List } from 'lucide-react';
import SEO from '../../components/SEO';
import Section from '../../components/Section';
import { modelBySlug } from './modelData';
import { biasBySlug, isBias, libraryHref, resolveAnchor } from './library';

/**
 * Filter state kept in the query string (?q=…&situation=…&view=cards), so a filtered view
 * can be shared and the back button restores it. Pages are prerendered without a query
 * string, so the URL is read only after hydration; until then the defaults apply.
 */
export function useUrlState<K extends string>(keys: readonly K[]) {
  const [params, setParams] = useSearchParams();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const values = Object.fromEntries(keys.map(k => [k, ready ? params.get(k) ?? '' : ''])) as Record<K, string>;
  const set = (patch: Partial<Record<K, string>>) => setParams(prev => {
    const next = new URLSearchParams(prev);
    for (const [k, v] of Object.entries(patch) as [K, string][]) {
      if (v) next.set(k, v); else next.delete(k);
    }
    return next;
  }, { replace: true, preventScrollReset: true });
  return [values, set] as const;
}

export const Chip: React.FC<{ label: string; active: boolean; onClick: () => void; count: number }> = ({ label, active, onClick, count }) => (
  <button type="button" onClick={onClick} aria-pressed={active}
    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${active
      ? 'bg-primary text-white border-primary dark:bg-secondary dark:text-primary dark:border-secondary'
      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-primary dark:hover:border-secondary'}`}>
    {label} <span className="font-normal">{count}</span>
  </button>
);

export type View = 'list' | 'cards';

export const ViewToggle: React.FC<{ view: View; onChange: (v: View) => void }> = ({ view, onChange }) => (
  <div role="group" aria-label="Layout" className="inline-flex shrink-0 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
    {([['list', 'List', List], ['cards', 'Cards', LayoutGrid]] as const).map(([v, label, Icon]) => (
      <button key={v} type="button" onClick={() => onChange(v)} aria-pressed={view === v}
        className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors ${view === v
          ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}>
        <Icon className="w-4 h-4" aria-hidden="true" /> {label}
      </button>
    ))}
  </div>
);

/** Section key for A–Z grouping: the first letter, or "#" for names starting with a digit. */
export const letterOf = (name: string) => {
  const c = name.replace(/^the\s+/i, '').charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : '#';
};
export const letterId = (letter: string) => `az-${letter === '#' ? 'num' : letter.toLowerCase()}`;
const LETTERS = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];

export const AzBar: React.FC<{ present: Set<string> }> = ({ present }) => (
  <nav aria-label="Jump to letter" className="flex gap-0.5 overflow-x-auto text-xs font-semibold">
    {LETTERS.map(l => present.has(l)
      ? <a key={l} href={`#${letterId(l)}`} className="min-w-[1.6rem] text-center px-1 py-1 rounded text-primary dark:text-secondary hover:bg-slate-100 dark:hover:bg-slate-800">{l}</a>
      : <span key={l} aria-hidden="true" className="min-w-[1.6rem] text-center px-1 py-1 text-slate-300 dark:text-slate-600">{l}</span>)}
  </nav>
);

/** Search box, layout toggle, result count and A–Z bar, pinned under the site header while browsing. */
export const StickyBar: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="sticky top-20 z-30 -mx-4 px-4 py-3 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 space-y-2">
    {children}
  </div>
);

/** Display name of a related slug, from either library. */
export const relatedName = (anchor: string) => {
  const a = resolveAnchor(anchor);
  return biasBySlug(a)?.name ?? modelBySlug(a)?.name;
};

export const RelatedLinks: React.FC<{ anchors: string[]; self: string }> = ({ anchors, self }) => {
  const items = [...new Set(anchors.map(resolveAnchor))].filter(a => a !== self && relatedName(a));
  if (!items.length) return null;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map(a => (
        <li key={a}>
          <Link to={libraryHref(a)} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-primary dark:text-secondary hover:border-primary dark:hover:border-secondary">
            {relatedName(a)}
            <span className="text-xs text-slate-500 dark:text-slate-400">{isBias(a) ? 'bias' : 'model'}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

/** One labelled block of an entry page. */
export const Block: React.FC<{ title: string; children: React.ReactNode; tone?: 'plain' | 'example' | 'note' }> = ({ title, children, tone = 'plain' }) => (
  <section className={tone === 'example'
    ? 'p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border-l-4 border-secondary'
    : tone === 'note' ? 'p-5 rounded-xl bg-primary/5 dark:bg-secondary/10 border border-primary/10 dark:border-secondary/20' : ''}>
    <h2 className="text-sm font-bold uppercase tracking-wider text-primary dark:text-secondary mb-2">{title}</h2>
    <div className="text-slate-700 dark:text-slate-300 leading-relaxed">{children}</div>
  </section>
);

export const SideBox: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5">
    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">{title}</h2>
    {children}
  </section>
);

interface EntryPageProps {
  /** e.g. "Mental model" or "Cognitive bias". */
  kind: string;
  library: { title: string; to: string };
  name: string;
  description: string;
  tags: React.ReactNode;
  children: React.ReactNode;
  sidebar: React.ReactNode;
  prev?: { name: string; to: string };
  next?: { name: string; to: string };
}

const SITE_URL = 'https://nthakur.com';

/** The page for one model or bias: breadcrumb, title and tags, then content beside a sidebar. */
export const EntryPage: React.FC<EntryPageProps> = ({ kind, library, name, description, tags, children, sidebar, prev, next }) => {
  const short = description.length > 155 ? `${description.slice(0, 152).replace(/\s+\S*$/, '')}…` : description;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'DefinedTerm',
        name,
        description,
        inDefinedTermSet: { '@type': 'DefinedTermSet', name: library.title, url: `${SITE_URL}${library.to}` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: library.title, item: `${SITE_URL}${library.to}` },
          { '@type': 'ListItem', position: 3, name },
        ],
      },
    ],
  };
  return (
    <>
      <SEO title={`${name}: ${kind} for Engineering Leaders | Naval Thakur`} description={short} type="article" structuredData={structuredData} />
      <div className="bg-primary text-white py-14 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-200">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li><Link to={library.to} className="hover:underline">{library.title}</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
              <li aria-current="page" className="text-white font-semibold">{name}</li>
            </ol>
          </nav>
          <p className="text-sm font-bold uppercase tracking-wider text-secondary mb-2">{kind}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-4xl">{name}</h1>
          <div className="flex flex-wrap gap-2 text-sm">{tags}</div>
        </div>
      </div>
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <article className="lg:col-span-2 space-y-8">
            <p className="text-xl text-slate-700 dark:text-slate-200 leading-relaxed">{description}</p>
            {children}
            {(prev || next) && (
              <nav aria-label="More entries" className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-200 dark:border-slate-700">
                {prev ? (
                  <Link to={prev.to} className="group rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:border-primary dark:hover:border-secondary">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">← Previous</span>
                    <span className="font-semibold text-primary dark:text-secondary group-hover:underline">{prev.name}</span>
                  </Link>
                ) : <span />}
                {next ? (
                  <Link to={next.to} className="group rounded-xl border border-slate-200 dark:border-slate-700 p-4 text-right hover:border-primary dark:hover:border-secondary">
                    <span className="block text-xs text-slate-500 dark:text-slate-400">Next →</span>
                    <span className="font-semibold text-primary dark:text-secondary group-hover:underline">{next.name}</span>
                  </Link>
                ) : <span />}
              </nav>
            )}
          </article>
          <aside className="space-y-6">{sidebar}</aside>
        </div>
      </Section>
    </>
  );
};

/** A pill in an entry page's title area; links when given a destination. */
export const Tag: React.FC<{ to?: string; children: React.ReactNode; highlight?: boolean }> = ({ to, children, highlight }) => {
  const cls = `inline-flex items-center gap-1 px-3 py-1 rounded-full border ${highlight
    ? 'border-amber-300/60 bg-amber-300/15 text-amber-100'
    : 'border-white/25 bg-white/10 text-white'}`;
  return to ? <Link to={to} className={`${cls} hover:bg-white/20`}>{children}</Link> : <span className={cls}>{children}</span>;
};
