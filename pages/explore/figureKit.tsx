/**
 * Shared pieces for the illustrative tool figures (toolFigures.tsx, toolDiagrams.tsx):
 * the frame, scales, colour classes and a few marks.
 *
 * One hue per figure (primary, or turquoise in dark mode); reference lines in gray and
 * labelled directly; hairline gridlines. Each mark has a <title>, the browser's hover tooltip.
 */
import React from 'react';

// ── Shared frame ──────────────────────────────────────────────────────────
export const W = 560;
export const H = 250;
export const M = { l: 48, r: 20, t: 16, b: 40 };
export const PW = W - M.l - M.r;
export const PH = H - M.t - M.b;

export const lin = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

export const MARK_FILL = 'fill-primary dark:fill-secondary';
export const MARK_STROKE = 'stroke-primary dark:stroke-secondary';
export const SURFACE_STROKE = 'stroke-white dark:stroke-slate-950';
export const GRID = 'stroke-slate-200 dark:stroke-slate-700';
export const REF = 'stroke-slate-400 dark:stroke-slate-500';
export const TEXT = 'fill-slate-500 dark:fill-slate-400';
export const TEXT_STRONG = 'fill-slate-700 dark:fill-slate-200';

export const Figure: React.FC<{ id: string; label: string; caption: string; children: React.ReactNode; svg?: boolean; viewBox?: string }> = ({ id, label, caption, children, svg = true, viewBox = `0 0 ${W} ${H}` }) => (
  <figure className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
    {svg
      ? <svg viewBox={viewBox} role="img" aria-labelledby={`fig-${id}`} className="w-full h-auto text-[12px]">{children}</svg>
      : children}
    <figcaption id={`fig-${id}`} className="mt-3 text-sm text-slate-600 dark:text-slate-400">
      <span className="sr-only">{label}. </span>{caption}
    </figcaption>
  </figure>
);

/** Horizontal gridlines with y-axis labels, and an x-axis title. */
export const YGrid: React.FC<{ ticks: number[]; y: (v: number) => number; fmt?: (v: number) => string; xTitle: string; yTitle: string }> = ({ ticks, y, fmt = String, xTitle, yTitle }) => (
  <g>
    {ticks.map(t => (
      <g key={t}>
        <line x1={M.l} x2={W - M.r} y1={y(t)} y2={y(t)} className={GRID} strokeWidth={1} />
        <text x={M.l - 8} y={y(t)} dy="0.32em" textAnchor="end" className={TEXT}>{fmt(t)}</text>
      </g>
    ))}
    <text x={M.l + PW / 2} y={H - 6} textAnchor="middle" className={TEXT}>{xTitle}</text>
    <text transform={`translate(12 ${M.t + PH / 2}) rotate(-90)`} textAnchor="middle" className={TEXT}>{yTitle}</text>
  </g>
);

export const Dot: React.FC<{ x: number; y: number; title: string; r?: number }> = ({ x, y, title, r = 4 }) => (
  <circle cx={x} cy={y} r={r} className={`${MARK_FILL} ${SURFACE_STROKE}`} strokeWidth={2}><title>{title}</title></circle>
);

/** The label for a reference line. Draw it after the data, so its surface-coloured halo
 *  keeps it legible where the data line crosses. */
export const RefLabel: React.FC<{ y: number; label: string }> = ({ y, label }) => (
  <text x={W - M.r} y={y - 5} textAnchor="end" className={`${TEXT_STRONG} ${SURFACE_STROKE}`} strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">{label}</text>
);

/** A horizontal reference line. Give `label` only when no data crosses the label;
 *  otherwise draw a RefLabel after the data. */
export const RefLine: React.FC<{ y: number; label?: string; dashed?: boolean }> = ({ y, label, dashed = true }) => (
  <g>
    <line x1={M.l} x2={W - M.r} y1={y} y2={y} className={REF} strokeWidth={1.5} strokeDasharray={dashed ? '6 4' : undefined} />
    {label && <RefLabel y={y} label={label} />}
  </g>
);
