import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import NotFound from '../NotFound';
import { modelBySlug } from './modelData';
import { MODEL_DETAILS } from './modelDetails';
import {
  BIASES_IN_ORDER, BIASES_PATH, BIAS_COUNT, biasBySlug, biasFilterHref, biasGroupOf, biasProblemOf, libraryHref,
  resolveAnchor, toolkitsUsing,
} from './library';
import { Block, EntryPage, RelatedLinks, SideBox, Tag } from './libraryUi';

const LIBRARY = { title: 'Cognitive Biases', to: BIASES_PATH };

/** /explore/cognitive-biases/:slug — one cognitive bias on its own page. */
const BiasDetail: React.FC = () => {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const id = resolveAnchor(slug);
  const bias = biasBySlug(id);
  // A renamed bias, or a mental model linked under this library: forward to its page once
  // the app has loaded (the server answers such paths with the 404 page, which renders first).
  const redirect = id !== slug || (!bias && modelBySlug(id)) ? libraryHref(id) : null;
  useEffect(() => { if (redirect) navigate(redirect, { replace: true }); }, [redirect, navigate]);
  if (redirect || !bias) return <NotFound />;

  const d = MODEL_DETAILS[bias.slug];
  const group = biasGroupOf(bias);
  const problem = biasProblemOf(bias);
  const toolkits = toolkitsUsing(bias.slug);
  const i = BIASES_IN_ORDER.indexOf(bias);
  const prev = BIASES_IN_ORDER[i - 1];
  const next = BIASES_IN_ORDER[i + 1];
  const sameGroup = BIASES_IN_ORDER.filter(b => b.group === bias.group && b.slug !== bias.slug);
  const related = [...(bias.related ?? []), ...(d?.related ?? [])];

  return (
    <EntryPage
      kind="Cognitive bias"
      library={LIBRARY}
      name={bias.name}
      description={bias.description}
      tags={<>
        <Tag to={biasFilterHref(problem.id)}>{problem.title}</Tag>
        {bias.munger && <Tag to={`${BIASES_PATH}?filter=munger`}>Munger's tendencies</Tag>}
      </>}
      prev={prev && { name: prev.name, to: libraryHref(prev.slug) }}
      next={next && { name: next.name, to: libraryHref(next.slug) }}
      sidebar={<>
        <SideBox title="Why it happens">
          <p className="text-sm text-slate-700 dark:text-slate-300">{group.title}.</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{problem.blurb}</p>
        </SideBox>
        {toolkits.length > 0 && (
          <SideBox title="Countered in toolkits">
            <ul className="space-y-3 text-sm">
              {toolkits.map(t => (
                <li key={t.slug}>
                  <Link to={`/explore/toolkits/${t.slug}`} className="font-semibold text-primary dark:text-secondary hover:underline">{t.title}</Link>
                  <span className="block text-slate-500 dark:text-slate-400">{t.steps.join(' · ')}</span>
                </li>
              ))}
            </ul>
          </SideBox>
        )}
        {sameGroup.length > 0 && (
          <SideBox title="Same root cause">
            <ul className="space-y-1.5 text-sm">
              {sameGroup.map(b => (
                <li key={b.slug}><Link to={libraryHref(b.slug)} className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary hover:underline">{b.name}</Link></li>
              ))}
            </ul>
          </SideBox>
        )}
        <Link to={BIASES_PATH} className="block text-sm font-semibold text-primary dark:text-secondary hover:underline">← All {BIAS_COUNT} cognitive biases</Link>
      </>}
    >
      <Block title="In practice" tone="example"><p>{bias.example}</p></Block>
      <Block title="What to do about it" tone="note"><p>{bias.counter}</p></Block>
      {bias.munger && bias.munger.toLowerCase() !== bias.name.toLowerCase() && (
        <p className="text-sm text-slate-500 dark:text-slate-400">Charlie Munger calls this the <em>{bias.munger}</em>.</p>
      )}
      {d && <>
        <Block title="When it shows up"><p>{d.whenToUse}</p></Block>
        <Block title="How to counter it">
          <ol className="list-decimal pl-5 space-y-2">{d.howTo.map(step => <li key={step}>{step}</li>)}</ol>
        </Block>
        <Block title="Watch out for"><p>{d.watchOut}</p></Block>
      </>}
      {related.length > 0 && <Block title="Related"><RelatedLinks anchors={related} self={bias.slug} /></Block>}
    </EntryPage>
  );
};

export default BiasDetail;
