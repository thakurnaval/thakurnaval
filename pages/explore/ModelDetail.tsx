import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Star } from 'lucide-react';
import NotFound from '../NotFound';
import { MODELS, MODELS_AZ, modelBySlug, situationHref } from './modelData';
import { MODEL_DETAILS } from './modelDetails';
import { MODELS_PATH, isBias, libraryHref, resolveAnchor, toolkitsUsing } from './library';
import { Block, EntryPage, RelatedLinks, SideBox, Tag } from './libraryUi';

const LIBRARY = { title: 'Mental Models', to: MODELS_PATH };

/** /explore/mental-models/:slug — one mental model on its own page. */
const ModelDetail: React.FC = () => {
  const { slug = '' } = useParams();
  const navigate = useNavigate();
  const id = resolveAnchor(slug);
  // A renamed model, or a bias that used to live in this library: forward to its page.
  // Such paths are not prerendered (the server answers with the 404 page), so the first
  // render matches that page and the redirect happens once the app has loaded.
  const redirect = id !== slug || isBias(id) ? libraryHref(id) : null;
  useEffect(() => { if (redirect) navigate(redirect, { replace: true }); }, [redirect, navigate]);
  const model = modelBySlug(id);
  if (redirect || !model) return <NotFound />;

  const d = MODEL_DETAILS[model.slug];
  const toolkits = toolkitsUsing(model.slug);
  const sameSituation = MODELS_AZ.filter(m => m.situation === model.situation);
  const i = MODELS_AZ.indexOf(model);
  const prev = MODELS_AZ[i - 1];
  const next = MODELS_AZ[i + 1];
  const more = sameSituation.filter(m => m.slug !== model.slug).slice(0, 8);

  return (
    <EntryPage
      kind="Mental model"
      library={LIBRARY}
      name={model.name}
      description={model.description}
      tags={<>
        {model.top && <Tag to={`${MODELS_PATH}?situation=top-25`} highlight><Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" /> #{model.top.rank} of the Practitioner's 25</Tag>}
        <Tag to={situationHref(model.situation)}>{model.situation}</Tag>
        <Tag>{model.category}</Tag>
      </>}
      prev={prev && { name: prev.name, to: libraryHref(prev.slug) }}
      next={next && { name: next.name, to: libraryHref(next.slug) }}
      sidebar={<>
        {toolkits.length > 0 && (
          <SideBox title="Used in toolkits">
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
        <SideBox title={`More for: ${model.situation}`}>
          <ul className="space-y-1.5 text-sm">
            {more.map(m => (
              <li key={m.slug}><Link to={libraryHref(m.slug)} className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary hover:underline">{m.name}</Link></li>
            ))}
          </ul>
          <Link to={situationHref(model.situation)} className="inline-block mt-3 text-sm font-semibold text-primary dark:text-secondary hover:underline">
            All {sameSituation.length} models →
          </Link>
        </SideBox>
        <Link to={MODELS_PATH} className="block text-sm font-semibold text-primary dark:text-secondary hover:underline">← All {MODELS.length} mental models</Link>
      </>}
    >
      {model.example && <Block title="Example" tone="example"><p>{model.example}</p></Block>}
      {model.top && <Block title="How I use it" tone="note"><p>{model.top.howIUse}</p></Block>}
      {d && <>
        <Block title="When to use it"><p>{d.whenToUse}</p></Block>
        <Block title="How to apply it">
          <ol className="list-decimal pl-5 space-y-2">{d.howTo.map(step => <li key={step}>{step}</li>)}</ol>
        </Block>
        <Block title="Watch out for"><p>{d.watchOut}</p></Block>
      </>}
      {d && d.related.length > 0 && <Block title="Related"><RelatedLinks anchors={d.related} self={model.slug} /></Block>}
    </EntryPage>
  );
};

export default ModelDetail;
