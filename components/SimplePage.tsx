import React from 'react';
import Section from './Section';
import SEO from './SEO';
import { FollowBox } from './SocialLinks';
import Caricature, { type CaricatureName } from './Caricature';

interface SimplePageProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  structuredData?: Record<string, any>;
  type?: 'website' | 'article';
  /** Show the "Follow Naval" social box after the content (default on). */
  follow?: boolean;
  /** Optional illustration shown beside the title on large screens. */
  illustration?: CaricatureName;
  /** Long-form reading text (18px body, standard headings and lists). Turn off for list and card pages. Default on. */
  reading?: boolean;
}

const SimplePage: React.FC<SimplePageProps> = ({ title, subtitle, children, structuredData, type = 'article', follow = true, illustration, reading = true }) => {
  const seoTitle = `${title} | Naval Thakur`;
  const seoDesc = subtitle.length > 150 ? `${subtitle.substring(0, 150)}...` : subtitle;

  return (
    <>
      <SEO title={seoTitle} description={seoDesc} type={type} structuredData={structuredData} />
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-10">
          {/* Title and subtitle share one readable width; balance stops a lone last word on the title. */}
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">{title}</h1>
            <p className="text-xl text-slate-100 max-w-3xl text-pretty">
              {subtitle}
            </p>
          </div>
          {illustration && (
            // Cut-outs sit on the banner's bottom edge; rectangular cartoon scenes are centred as a card.
            <Caricature name={illustration} className={`hidden lg:block w-56 xl:w-64 shrink-0 ${illustration.startsWith('cartoon-') ? 'shadow-xl' : 'self-end -mb-20'}`} />
          )}
        </div>
      </div>

      <Section>
        <div className={`space-y-6 ${reading ? 'article-body' : 'text-slate-600 dark:text-slate-300 leading-relaxed'}`}>
          {children}
          {follow && <FollowBox placement="article-end" />}
        </div>
      </Section>
    </>
  );
};

export default SimplePage;