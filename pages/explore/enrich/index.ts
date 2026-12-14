/**
 * Ready-reckoner content for the mental model pages, one file per group of categories.
 * Each file adds detail sections (merged over modelDetails.ts) and figure specs (drawn by
 * modelFigures.tsx).
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';
import * as thinking from './thinking';
import * as decisions from './decisions';
import * as systems from './systems';
import * as strategy from './strategy';
import * as agile from './agile';
import * as people from './people';

export type Enrichment = { DETAILS: Record<string, Partial<ModelDetail>>; FIGURES: Record<string, FigureSpec[]> };

const GROUPS: Enrichment[] = [thinking, decisions, systems, strategy, agile, people];

export const ENRICH_DETAILS: Record<string, Partial<ModelDetail>> = Object.assign({}, ...GROUPS.map(g => g.DETAILS));
export const ENRICH_FIGURES: Record<string, FigureSpec[]> = Object.assign({}, ...GROUPS.map(g => g.FIGURES));
