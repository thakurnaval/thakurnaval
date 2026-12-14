/**
 * Reusable figure templates for the mental model pages: a 2×2 matrix, a cycle, a flow, a curve,
 * a pyramid or funnel, a spectrum, a Venn diagram, concentric rings, a side-by-side comparison,
 * a tree, a causal loop, bars and a layered stack. Each page supplies a small spec
 * (see pages/explore/enrich/), so a new picture is data, not new drawing code.
 *
 * Same visual rules as the tool figures (figureKit.tsx): one hue, gray structure, text in text
 * inks, a caption on every figure, and "illustrative" wherever numbers appear.
 */
import React from 'react';
import { W, MARK_FILL, MARK_STROKE, SURFACE_STROKE, GRID, REF, TEXT, TEXT_STRONG, Figure } from './figureKit';

export type Item = { title: string; text?: string };
type Base = { caption: string; label: string };
export type FigureSpec = Base & (
  | { kind: 'matrix'; xTitle: string; yTitle: string; xAxis: [string, string]; yAxis: [string, string]; cells: [Item, Item, Item, Item]; highlight?: number }
  | { kind: 'cycle'; steps: Item[]; centre?: string }
  | { kind: 'flow'; steps: Item[]; loop?: string; highlight?: number }
  | { kind: 'curve'; xTitle: string; yTitle: string; series: { label: string; f: (x: number) => number; muted?: boolean }[]; marks?: { x: number; label: string }[]; notes?: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' }[]; yMax?: number }
  | { kind: 'pyramid'; levels: Item[]; funnel?: boolean }
  | { kind: 'spectrum'; left: Item; right: Item; marks?: { at: number; label: string }[] }
  | { kind: 'venn'; sets: string[]; centre: string; notes?: string[] }
  | { kind: 'rings'; rings: Item[] }
  | { kind: 'compare'; left: { title: string; items: string[] }; right: { title: string; items: string[] }; better?: 'left' | 'right' }
  | { kind: 'tree'; root: string; branches: { label: string; edge?: string; leaves?: string[] }[] }
  | { kind: 'loop'; nodes: string[]; signs: ('+' | '−')[]; loopType: 'R' | 'B' }
  | { kind: 'bars'; bars: { label: string; value: number; note?: string }[]; unit?: string; fmt?: (v: number) => string; highlight?: number[]; max?: number }
  | { kind: 'layers'; layers: Item[]; waterline?: number; above?: string; below?: string }
);

const LINE = 'stroke-slate-400 dark:stroke-slate-500';
const BOX = 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600';
const BOX_KEY = 'fill-white dark:fill-slate-900 stroke-primary dark:stroke-secondary';
const TINT = 'fill-primary/10 dark:fill-secondary/15';
const MUTED_STROKE = 'stroke-slate-400 dark:stroke-slate-500';

/** Greedy word wrap by an average character width. Good enough for short labels. */
export const wrap = (text: string, maxPx: number, size = 11): string[] => {
  const max = Math.max(6, Math.floor(maxPx / (size * 0.56)));
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (!line) line = word;
    else if ((line + ' ' + word).length <= max) line += ' ' + word;
    else { lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  return lines;
};

/** Multi-line SVG text, vertically centred on y (or starting at y when top is set). */
const T: React.FC<{ x: number; y: number; lines: string[]; size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; muted?: boolean; top?: boolean }> = ({ x, y, lines, size = 11, weight, anchor = 'middle', muted, top }) => {
  const lh = size * 1.3;
  const y0 = top ? y : y - ((lines.length - 1) * lh) / 2;
  return (
    <text x={x} y={y0} textAnchor={anchor} dominantBaseline={top ? 'hanging' : 'middle'} className={muted ? TEXT : TEXT_STRONG} fontSize={size} fontWeight={weight}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>{l}</tspan>)}
    </text>
  );
};

/** A box holding a bold title and optional smaller text, sized to its content. */
const itemHeight = (it: Item, w: number) => wrap(it.title, w - 16, 12).length * 15.6 + (it.text ? wrap(it.text, w - 16, 10.5).length * 13.6 + 4 : 0) + 14;
const ItemBox: React.FC<{ x: number; y: number; w: number; h?: number; it: Item; key_?: boolean; tint?: boolean }> = ({ x, y, w, h, it, key_, tint }) => {
  const tl = wrap(it.title, w - 16, 12), bl = it.text ? wrap(it.text, w - 16, 10.5) : [];
  const height = h ?? itemHeight(it, w);
  const content = tl.length * 15.6 + (bl.length ? bl.length * 13.6 + 4 : 0);
  const top = y + (height - content) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={height} rx={8} className={`${key_ ? BOX_KEY : BOX}`} strokeWidth={key_ ? 2 : 1} />
      {tint && <rect x={x} y={y} width={w} height={height} rx={8} className={TINT} />}
      <T x={x + w / 2} y={top} lines={tl} size={12} weight={600} top />
      {bl.length > 0 && <T x={x + w / 2} y={top + tl.length * 15.6 + 4} lines={bl} size={10.5} muted top />}
    </g>
  );
};

const Arrowhead: React.FC<{ id: string; strong?: boolean }> = ({ id, strong }) => (
  <defs>
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" className={strong ? 'fill-primary dark:fill-secondary' : 'fill-slate-500 dark:fill-slate-400'} />
    </marker>
  </defs>
);

// ── 2×2 matrix ────────────────────────────────────────────────────────────
const Matrix: React.FC<{ s: Extract<FigureSpec, { kind: 'matrix' }>; id: string }> = ({ s, id }) => {
  const x0 = 78, y0 = 12, cw = 232, ch = 132, gap = 4;
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} 350`}>
      <Arrowhead id={`${id}-a`} />
      {s.cells.map((c, i) => {
        const cx = x0 + (i % 2) * (cw + gap), cy = y0 + Math.floor(i / 2) * (ch + gap);
        return <ItemBox key={i} x={cx} y={cy} w={cw} h={ch} it={c} key_={s.highlight === i} tint={s.highlight === i} />;
      })}
      {/* y axis */}
      <line x1={x0 - 14} x2={x0 - 14} y1={y0 + 2 * ch + gap} y2={y0} className={LINE} strokeWidth={1.5} markerEnd={`url(#${id}-a)`} />
      <text transform={`translate(${x0 - 40} ${y0 + ch + gap / 2}) rotate(-90)`} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{s.yTitle}</text>
      <text transform={`translate(${x0 - 24} ${y0 + ch / 2}) rotate(-90)`} textAnchor="middle" className={TEXT} fontSize={10.5}>{s.yAxis[1]}</text>
      <text transform={`translate(${x0 - 24} ${y0 + ch * 1.5 + gap}) rotate(-90)`} textAnchor="middle" className={TEXT} fontSize={10.5}>{s.yAxis[0]}</text>
      {/* x axis */}
      <line x1={x0} x2={x0 + 2 * cw + gap} y1={y0 + 2 * ch + gap + 14} y2={y0 + 2 * ch + gap + 14} className={LINE} strokeWidth={1.5} markerEnd={`url(#${id}-a)`} />
      <text x={x0 + cw / 2} y={y0 + 2 * ch + gap + 30} textAnchor="middle" className={TEXT} fontSize={10.5}>{s.xAxis[0]}</text>
      <text x={x0 + cw * 1.5 + gap} y={y0 + 2 * ch + gap + 30} textAnchor="middle" className={TEXT} fontSize={10.5}>{s.xAxis[1]}</text>
      <text x={x0 + cw + gap / 2} y={y0 + 2 * ch + gap + 48} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{s.xTitle}</text>
    </Figure>
  );
};

// ── Cycle ─────────────────────────────────────────────────────────────────
const Cycle: React.FC<{ s: Extract<FigureSpec, { kind: 'cycle' }>; id: string }> = ({ s, id }) => {
  const n = s.steps.length, cx = W / 2, cy = 175, rx = n > 4 ? 190 : 170, ry = n > 4 ? 128 : 120;
  const bw = n > 5 ? 128 : 146;
  const at = (k: number) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), a] as const; };
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} 350`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" className={MARK_STROKE} strokeWidth={2} strokeOpacity={0.5} />
      {s.steps.map((_, k) => {
        // An arrowhead on the ellipse midway to the next step, pointing clockwise.
        const a = -Math.PI / 2 + ((k + 0.5) * 2 * Math.PI) / n;
        const px = cx + rx * Math.cos(a), py = cy + ry * Math.sin(a);
        const ang = (Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180) / Math.PI;
        return <path key={k} d="M-6,-5 L5,0 L-6,5 z" transform={`translate(${px} ${py}) rotate(${ang})`} className={MARK_FILL} />;
      })}
      {s.steps.map((st, k) => {
        const [x, y] = at(k), h = itemHeight(st, bw);
        return <ItemBox key={st.title} x={x - bw / 2} y={y - h / 2} w={bw} it={{ title: `${k + 1}. ${st.title}`, text: st.text }} key_={k === 0} />;
      })}
      {s.centre && <T x={cx} y={cy} lines={wrap(s.centre, 150, 13)} size={13} weight={700} />}
    </Figure>
  );
};

// ── Flow (horizontal for up to four steps, numbered list beyond) ──────────
const Flow: React.FC<{ s: Extract<FigureSpec, { kind: 'flow' }>; id: string }> = ({ s, id }) => {
  const n = s.steps.length;
  if (n <= 4) {
    const gap = 26, bw = (W - 16 - gap * (n - 1)) / n;
    const h = Math.max(...s.steps.map(st => itemHeight(st, bw)));
    const top = 10, hh = top + h + (s.loop ? 52 : 12);
    return (
      <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${hh}`}>
        <Arrowhead id={`${id}-a`} />
        {s.steps.map((st, k) => {
          const x = 8 + k * (bw + gap);
          return (
            <g key={st.title}>
              {k > 0 && <line x1={x - gap + 3} x2={x - 3} y1={top + h / 2} y2={top + h / 2} className={LINE} strokeWidth={1.5} markerEnd={`url(#${id}-a)`} />}
              <ItemBox x={x} y={top} w={bw} h={h} it={st} key_={s.highlight === k} tint={s.highlight === k} />
            </g>
          );
        })}
        {s.loop && <>
          <polyline points={`${8 + (n - 1) * (bw + gap) + bw / 2},${top + h + 2} ${8 + (n - 1) * (bw + gap) + bw / 2},${top + h + 26} ${8 + bw / 2},${top + h + 26} ${8 + bw / 2},${top + h + 5}`} fill="none" className={MARK_STROKE} strokeWidth={1.5} strokeDasharray="5 4" markerEnd={`url(#${id}-a)`} />
          <text x={W / 2} y={top + h + 42} textAnchor="middle" className={TEXT} fontSize={11}>{s.loop}</text>
        </>}
      </Figure>
    );
  }
  // Numbered vertical list with a connecting rail.
  const tw = W - 90;
  const rows = s.steps.map(st => Math.max(40, wrap(st.title, tw, 12).length * 15.6 + (st.text ? wrap(st.text, tw, 10.5).length * 13.6 + 4 : 0) + 12));
  const ys = rows.reduce<number[]>((acc, h, i) => [...acc, i === 0 ? 8 : acc[i - 1] + rows[i - 1] + 6], []);
  const total = ys[n - 1] + rows[n - 1] + (s.loop ? 34 : 8);
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${total}`}>
      <line x1={30} x2={30} y1={ys[0] + 16} y2={ys[n - 1] + 16} className={MARK_STROKE} strokeWidth={2} strokeOpacity={0.5} />
      {s.steps.map((st, k) => {
        const tl = wrap(st.title, tw, 12), bl = st.text ? wrap(st.text, tw, 10.5) : [];
        const key = s.highlight === k;
        return (
          <g key={st.title}>
            <circle cx={30} cy={ys[k] + 16} r={14} className={key ? `${MARK_FILL}` : `${BOX_KEY}`} strokeWidth={2} />
            <text x={30} y={ys[k] + 16} dy="0.34em" textAnchor="middle" className={key ? 'fill-white dark:fill-slate-950' : TEXT_STRONG} fontSize={12} fontWeight={700}>{k + 1}</text>
            <T x={58} y={ys[k] + 6} lines={tl} size={12} weight={600} anchor="start" top />
            {bl.length > 0 && <T x={58} y={ys[k] + 6 + tl.length * 15.6 + 3} lines={bl} size={10.5} anchor="start" muted top />}
          </g>
        );
      })}
      {s.loop && <text x={58} y={total - 12} className={TEXT} fontSize={11} fontStyle="italic">{`↺ ${s.loop}`}</text>}
    </Figure>
  );
};

// ── Curve ─────────────────────────────────────────────────────────────────
const Curve: React.FC<{ s: Extract<FigureSpec, { kind: 'curve' }>; id: string }> = ({ s, id }) => {
  const H = 260, m = { l: 40, r: 130, t: 14, b: 40 };
  const pw = W - m.l - m.r, ph = H - m.t - m.b;
  const yMax = s.yMax ?? 1;
  const X = (v: number) => m.l + v * pw, Y = (v: number) => m.t + ph - (Math.max(0, Math.min(yMax, v)) / yMax) * ph;
  const pts = (f: (x: number) => number) => Array.from({ length: 81 }, (_, i) => i / 80).map(x => `${X(x)},${Y(f(x))}`).join(' ');
  // End labels: start at each line's end, then push apart (top to bottom) so they never overlap.
  const labelLines = s.series.map(se => wrap(se.label, m.r - 14, 11));
  const ends = s.series.map(se => Y(se.f(1)));
  const order = ends.map((_, i) => i).sort((a, b) => ends[a] - ends[b]);
  order.forEach((idx, k) => {
    if (k === 0) return;
    const prev = order[k - 1];
    const minGap = (labelLines[prev].length + labelLines[idx].length) * 7.2 + 3;
    if (ends[idx] - ends[prev] < minGap) ends[idx] = ends[prev] + minGap;
  });
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${H}`}>
      <Arrowhead id={`${id}-a`} />
      {[0.25, 0.5, 0.75].map(g => <line key={g} x1={m.l} x2={m.l + pw} y1={m.t + ph * g} y2={m.t + ph * g} className={GRID} />)}
      <line x1={m.l} x2={m.l} y1={m.t + ph} y2={m.t - 4} className={LINE} strokeWidth={1.5} markerEnd={`url(#${id}-a)`} />
      <line x1={m.l} x2={m.l + pw + 6} y1={m.t + ph} y2={m.t + ph} className={LINE} strokeWidth={1.5} markerEnd={`url(#${id}-a)`} />
      <text x={m.l + pw / 2} y={H - 10} textAnchor="middle" className={TEXT} fontSize={11.5}>{s.xTitle}</text>
      <text transform={`translate(16 ${m.t + ph / 2}) rotate(-90)`} textAnchor="middle" className={TEXT} fontSize={11.5}>{s.yTitle}</text>
      {s.marks?.map((mk, i) => (
        <g key={i}>
          <line x1={X(mk.x)} x2={X(mk.x)} y1={m.t} y2={m.t + ph} className={REF} strokeDasharray="5 4" strokeWidth={1.25} />
          <text x={X(mk.x) + 5} y={m.t + 10} className={TEXT} fontSize={10.5}>{mk.label}</text>
        </g>
      ))}
      {[...s.series].reverse().map(se => (
        <polyline key={se.label} points={pts(se.f)} fill="none" className={se.muted ? MUTED_STROKE : MARK_STROKE} strokeWidth={se.muted ? 2 : 2.5} strokeDasharray={se.muted ? '6 4' : undefined} strokeLinejoin="round" />
      ))}
      {s.series.map((se, i) => (
        <g key={se.label}>
          <circle cx={X(1)} cy={Y(se.f(1))} r={3.5} className={se.muted ? 'fill-slate-400 dark:fill-slate-500' : MARK_FILL} />
          <T x={X(1) + 10} y={ends[i]} lines={labelLines[i]} size={11} anchor="start" weight={se.muted ? undefined : 600} />
        </g>
      ))}
      {s.notes?.map((nt, i) => <T key={i} x={X(nt.x)} y={Y(nt.y)} lines={wrap(nt.text, 150, 10.5)} size={10.5} anchor={nt.anchor ?? 'middle'} muted />)}
    </Figure>
  );
};

// ── Pyramid or funnel ─────────────────────────────────────────────────────
const Pyramid: React.FC<{ s: Extract<FigureSpec, { kind: 'pyramid' }>; id: string }> = ({ s, id }) => {
  const n = s.levels.length, lh = 54, gap = 4, top = 8, left = 10, base = 280, apex = 60;
  const H = top + n * (lh + gap) + 6;
  const half = (i: number) => {
    // Half-width at level i (0 = top row); a funnel is widest at the top.
    const t = s.funnel ? 1 - i / n : i / n;
    return (apex + (base - apex) * t) / 2;
  };
  const cx = left + base / 2;
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${H}`}>
      {s.levels.map((lv, i) => {
        const y = top + i * (lh + gap), a = half(i), b = s.funnel ? (apex + (base - apex) * (1 - (i + 1) / n)) / 2 : (apex + (base - apex) * ((i + 1) / n)) / 2;
        const op = 0.1 + (0.3 * (s.funnel ? i : n - 1 - i)) / Math.max(1, n - 1);
        return (
          <g key={lv.title}>
            <path d={`M${cx - a},${y} L${cx + a},${y} L${cx + b},${y + lh} L${cx - b},${y + lh} Z`} className={`${MARK_FILL} ${SURFACE_STROKE}`} fillOpacity={op} strokeWidth={2} />
            <T x={cx} y={y + lh / 2} lines={wrap(lv.title, Math.min(a, b) * 2 - 8, 12)} size={12} weight={600} />
            {lv.text && <>
              <line x1={cx + Math.max(a, b) + 6} x2={left + base + 18} y1={y + lh / 2} y2={y + lh / 2} className={GRID} />
              <T x={left + base + 24} y={y + lh / 2} lines={wrap(lv.text, W - base - 40, 11)} size={11} anchor="start" muted />
            </>}
          </g>
        );
      })}
    </Figure>
  );
};

// ── Spectrum ──────────────────────────────────────────────────────────────
const Spectrum: React.FC<{ s: Extract<FigureSpec, { kind: 'spectrum' }>; id: string }> = ({ s, id }) => {
  const stagger = (s.marks?.length ?? 0) > 1;
  const x0 = 20, x1 = W - 20, y = stagger ? 62 : 46, cardW = 230;
  const lh = Math.max(itemHeight(s.left, cardW), itemHeight(s.right, cardW));
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${y + 30 + lh + 8}`}>
      <defs>
        {/* Stops take currentColor from the gradient's text colour, so dark mode follows. */}
        <linearGradient id={`${id}-g`} x1="0" x2="1" y1="0" y2="0" className="text-primary dark:text-secondary">
          <stop offset="0" stopColor="currentColor" stopOpacity={0.08} />
          <stop offset="1" stopColor="currentColor" stopOpacity={0.85} />
        </linearGradient>
      </defs>
      <rect x={x0} y={y - 8} width={x1 - x0} height={16} rx={8} fill={`url(#${id}-g)`} />
      {s.marks?.map((mk, k) => {
        // Several marks: alternate two label rows, and keep labels near the ends inside the figure.
        const mx = x0 + mk.at * (x1 - x0), ly = y - 26 - (stagger && k % 2 ? 16 : 0);
        const anchor = stagger && mk.at < 0.15 ? 'start' : stagger && mk.at > 0.85 ? 'end' : 'middle';
        return (
          <g key={mk.label}>
            <line x1={mx} x2={mx} y1={ly + 8} y2={y + 12} className="stroke-slate-700 dark:stroke-slate-200" strokeWidth={stagger ? 1.5 : 2} />
            <T x={anchor === 'start' ? mx - 4 : anchor === 'end' ? mx + 4 : mx} y={ly} lines={[mk.label]} size={11} anchor={anchor} />
          </g>
        );
      })}
      <ItemBox x={x0} y={y + 26} w={cardW} h={lh} it={s.left} />
      <ItemBox x={x1 - cardW} y={y + 26} w={cardW} h={lh} it={s.right} />
      <text x={W / 2} y={y + 26 + lh / 2} dy="0.32em" textAnchor="middle" className={TEXT} fontSize={18}>↔</text>
    </Figure>
  );
};

// ── Venn ──────────────────────────────────────────────────────────────────
const Venn: React.FC<{ s: Extract<FigureSpec, { kind: 'venn' }>; id: string }> = ({ s, id }) => {
  const three = s.sets.length === 3, r = three ? 92 : 105;
  const C: [number, number][] = three ? [[218, 115], [342, 115], [280, 215]] : [[215, 150], [345, 150]];
  const labelAt: [number, number][] = three ? [[190, 95], [370, 95], [280, 262]] : [[165, 150], [395, 150]];
  const centre: [number, number] = three ? [280, 150] : [280, 150];
  const H = three ? 320 : 300;
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${H}`}>
      {C.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} className={`${MARK_FILL} ${MARK_STROKE}`} fillOpacity={0.12} strokeOpacity={0.6} strokeWidth={1.5} />)}
      {s.sets.map((t, i) => <T key={t} x={labelAt[i][0]} y={labelAt[i][1]} lines={wrap(t, three ? 84 : 100, 12)} size={12} weight={600} />)}
      <T x={centre[0]} y={centre[1]} lines={wrap(s.centre, three ? 70 : 70, 12)} size={12} weight={700} />
      {s.notes && s.notes.length > 0 && <T x={W - 8} y={H - 8 - (s.notes.length - 1) * 14} lines={s.notes} size={10.5} anchor="end" muted />}
    </Figure>
  );
};

// ── Concentric rings ──────────────────────────────────────────────────────
const Rings: React.FC<{ s: Extract<FigureSpec, { kind: 'rings' }>; id: string }> = ({ s, id }) => {
  const n = s.rings.length, cx = 150, cy = 150, rMax = 140, rMin = 46;
  const r = (i: number) => rMin + ((rMax - rMin) * i) / Math.max(1, n - 1);
  const rowH = 300 / n;
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} 300`}>
      {[...s.rings].map((_, i) => n - 1 - i).map(i => (
        <circle key={i} cx={cx} cy={cy} r={r(i)} className={`${MARK_FILL} ${SURFACE_STROKE}`} fillOpacity={0.08 + (0.27 * (n - 1 - i)) / Math.max(1, n - 1)} strokeWidth={2} />
      ))}
      {s.rings.map((rg, i) => (
        <T key={rg.title} x={cx} y={i === 0 ? cy : cy - (r(i) + r(i - 1)) / 2} lines={wrap(rg.title, i === 0 ? 80 : 110, 11.5)} size={11.5} weight={600} />
      ))}
      {s.rings.map((rg, i) => rg.text && (
        <g key={rg.title}>
          <T x={312} y={i * rowH + rowH / 2 - 9} lines={[rg.title]} size={12} weight={600} anchor="start" />
          <T x={312} y={i * rowH + rowH / 2 + 6} lines={wrap(rg.text, W - 320, 10.5)} size={10.5} anchor="start" muted top />
        </g>
      ))}
    </Figure>
  );
};

// ── Side-by-side comparison ───────────────────────────────────────────────
const Compare: React.FC<{ s: Extract<FigureSpec, { kind: 'compare' }>; id: string }> = ({ s, id }) => (
  <Figure id={id} label={s.label} caption={s.caption} svg={false}>
    <div className="grid gap-4 sm:grid-cols-2">
      {(['left', 'right'] as const).map(side => {
        const col = s[side], good = s.better === side;
        return (
          <section key={side} aria-label={col.title} className={`rounded-lg p-4 ${good ? 'border-2 border-primary dark:border-secondary' : 'border border-slate-200 dark:border-slate-700'}`}>
            <h4 className="font-semibold text-slate-800 dark:text-slate-100">{col.title}</h4>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {col.items.map(it => <li key={it} className="flex gap-2"><span aria-hidden="true" className={good ? 'text-primary dark:text-secondary' : 'text-slate-400'}>{good ? '✓' : '•'}</span><span>{it}</span></li>)}
            </ul>
          </section>
        );
      })}
    </div>
  </Figure>
);

// ── Tree ──────────────────────────────────────────────────────────────────
const Tree: React.FC<{ s: Extract<FigureSpec, { kind: 'tree' }>; id: string }> = ({ s, id }) => {
  const rowH = 40, top = 8, bh = 32;
  const hasLeaves = s.branches.some(b => b.leaves?.length);
  const rootW = 120, midX = hasLeaves ? 175 : 210, midW = hasLeaves ? 170 : 330, leafX = 390, leafW = 160;
  const rows = s.branches.map(b => Math.max(1, b.leaves?.length ?? 1));
  const starts = rows.reduce<number[]>((acc, r, i) => [...acc, i === 0 ? 0 : acc[i - 1] + rows[i - 1]], []);
  const total = rows.reduce((a, b) => a + b, 0);
  const H = top * 2 + total * rowH;
  const rowY = (r: number) => top + r * rowH + rowH / 2;
  const midY = (i: number) => (rowY(starts[i]) + rowY(starts[i] + rows[i] - 1)) / 2;
  const rootY = (midY(0) + midY(s.branches.length - 1)) / 2;
  const elbow = (x1: number, y1: number, x2: number, y2: number, k: string) => {
    const xm = (x1 + x2) / 2;
    return <polyline key={k} points={`${x1},${y1} ${xm},${y1} ${xm},${y2} ${x2},${y2}`} fill="none" className={LINE} strokeWidth={1.25} />;
  };
  const rootLines = wrap(s.root, rootW - 14, 12);
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${H}`}>
      {s.branches.map((b, i) => (
        <g key={b.label}>
          {elbow(8 + rootW, rootY, midX, midY(i), 'r' + i)}
          {b.edge && <text x={(8 + rootW + midX) / 2 + 6} y={midY(i) - 5} className={TEXT} fontSize={10.5} fontWeight={600}>{b.edge}</text>}
          <rect x={midX} y={midY(i) - bh / 2} width={midW} height={bh} rx={6} className={BOX} />
          <T x={midX + midW / 2} y={midY(i)} lines={wrap(b.label, midW - 12, 11).slice(0, 2)} size={11} />
          {b.leaves?.map((l, j) => (
            <g key={l}>
              {elbow(midX + midW, midY(i), leafX, rowY(starts[i] + j), `l${i}-${j}`)}
              <rect x={leafX} y={rowY(starts[i] + j) - bh / 2} width={leafW} height={bh} rx={6} className={BOX} />
              <T x={leafX + leafW / 2} y={rowY(starts[i] + j)} lines={wrap(l, leafW - 12, 10.5).slice(0, 2)} size={10.5} />
            </g>
          ))}
        </g>
      ))}
      <rect x={8} y={rootY - Math.max(bh, rootLines.length * 15.6 + 12) / 2} width={rootW} height={Math.max(bh, rootLines.length * 15.6 + 12)} rx={6} className={BOX_KEY} strokeWidth={2} />
      <T x={8 + rootW / 2} y={rootY} lines={rootLines} size={12} weight={600} />
    </Figure>
  );
};

// ── Causal loop ───────────────────────────────────────────────────────────
const Loop: React.FC<{ s: Extract<FigureSpec, { kind: 'loop' }>; id: string }> = ({ s, id }) => {
  const n = s.nodes.length, cx = W / 2, cy = 160, rx = 175, ry = 115, bw = 140;
  const at = (k: number) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as const; };
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} 320`}>
      <Arrowhead id={`${id}-a`} strong />
      {s.nodes.map((_, k) => {
        // Curved arrow from node k to node k+1 along the ellipse, stopping short of each box.
        const a1 = -Math.PI / 2 + ((k + 0.28) * 2 * Math.PI) / n, a2 = -Math.PI / 2 + ((k + 0.72) * 2 * Math.PI) / n;
        const p = (a: number) => `${cx + rx * Math.cos(a)},${cy + ry * Math.sin(a)}`;
        const am = -Math.PI / 2 + ((k + 0.5) * 2 * Math.PI) / n;
        const lx = cx + (rx + 18) * Math.cos(am), ly = cy + (ry + 14) * Math.sin(am);
        return (
          <g key={k}>
            <path d={`M${p(a1)} A${rx},${ry} 0 0 1 ${p(a2)}`} fill="none" className={MARK_STROKE} strokeWidth={2} markerEnd={`url(#${id}-a)`} />
            <circle cx={lx} cy={ly} r={10} className={`fill-white dark:fill-slate-900 ${MARK_STROKE}`} strokeWidth={1.5} />
            <text x={lx} y={ly} dy="0.34em" textAnchor="middle" className={TEXT_STRONG} fontSize={13} fontWeight={700}>{s.signs[k]}</text>
          </g>
        );
      })}
      {s.nodes.map((t, k) => {
        const [x, y] = at(k), lines = wrap(t, bw - 14, 11.5), h = lines.length * 15 + 14;
        return (
          <g key={t}>
            <rect x={x - bw / 2} y={y - h / 2} width={bw} height={h} rx={8} className={BOX} />
            <T x={x} y={y} lines={lines} size={11.5} weight={600} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={30} className={TINT} />
      <text x={cx} y={cy - 2} textAnchor="middle" dominantBaseline="middle" className={TEXT_STRONG} fontSize={22} fontWeight={800}>{s.loopType}</text>
      <text x={cx} y={cy + 19} textAnchor="middle" className={TEXT} fontSize={9.5}>{s.loopType === 'R' ? 'reinforcing' : 'balancing'}</text>
    </Figure>
  );
};

// ── Bars ──────────────────────────────────────────────────────────────────
const Bars: React.FC<{ s: Extract<FigureSpec, { kind: 'bars' }>; id: string }> = ({ s, id }) => {
  const lw = 170, top = 8, max = s.max ?? Math.max(...s.bars.map(b => b.value));
  const pw = W - lw - 120;
  // Rows grow when a label wraps onto two lines.
  const rowHs = s.bars.map(b => (wrap(b.label, lw - 14, 11.5).length > 1 ? 40 : 30));
  const ys = rowHs.reduce<number[]>((acc, h, i) => [...acc, i === 0 ? top : acc[i - 1] + rowHs[i - 1]], []);
  const H = top * 2 + rowHs.reduce((a, b) => a + b, 0);
  const fmt = s.fmt ?? ((v: number) => `${v}${s.unit ?? ''}`);
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${H}`}>
      <line x1={lw} x2={lw} y1={top} y2={H - top} className={REF} />
      {s.bars.map((b, i) => {
        const y = ys[i], rowH = rowHs[i], w = (b.value / max) * pw, hi = !s.highlight || s.highlight.includes(i);
        return (
          <g key={b.label}>
            <title>{`${b.label}: ${fmt(b.value)}`}</title>
            <T x={lw - 8} y={y + rowH / 2} lines={wrap(b.label, lw - 14, 11.5).slice(0, 2)} size={11.5} anchor="end" />
            <rect x={lw} y={y + rowH / 2 - 10} width={Math.max(2, w)} height={20} rx={3} className={hi ? MARK_FILL : 'fill-slate-300 dark:fill-slate-600'} />
            <text x={lw + w + 6} y={y + rowH / 2} dy="0.32em" className={TEXT} fontSize={11}>{`${fmt(b.value)}${b.note ? ` · ${b.note}` : ''}`}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Layers (a stack, or an iceberg when a waterline is given) ─────────────
const Layers: React.FC<{ s: Extract<FigureSpec, { kind: 'layers' }>; id: string }> = ({ s, id }) => {
  const n = s.layers.length, lh = 46, gap = 4, top = s.waterline !== undefined ? 22 : 8, x = 10, w = W - 20, tw = 170;
  const H = top + n * (lh + gap) + 8;
  return (
    <Figure id={id} label={s.label} caption={s.caption} viewBox={`0 0 ${W} ${H}`}>
      {s.layers.map((ly, i) => {
        const y = top + i * (lh + gap), deep = s.waterline !== undefined && i >= s.waterline;
        return (
          <g key={ly.title}>
            <rect x={x} y={y} width={w} height={lh} rx={6} className={`${MARK_FILL}`} fillOpacity={0.08 + (0.4 * i) / Math.max(1, n - 1)} />
            <T x={x + 12} y={y + lh / 2} lines={wrap(ly.title, tw, 12)} size={12} weight={600} anchor="start" />
            {ly.text && <T x={x + tw + 24} y={y + lh / 2} lines={wrap(ly.text, w - tw - 36 - (s.below ? 90 : 0), 11).slice(0, 3)} size={11} anchor="start" muted={!deep && i / Math.max(1, n - 1) < 0.5} />}
          </g>
        );
      })}
      {s.waterline !== undefined && <>
        <path d={`M${x},${top + s.waterline * (lh + gap) - gap / 2} ${Array.from({ length: 28 }, (_, k) => `q ${w / 56} ${k % 2 ? 5 : -5} ${w / 28} 0`).join(' ')}`} fill="none" className={MARK_STROKE} strokeWidth={2} />
        {s.above && <text x={W - 12} y={14} textAnchor="end" className={TEXT} fontSize={10.5} fontWeight={600}>{s.above}</text>}
        {s.below && <text x={W - 12} y={top + s.waterline * (lh + gap) + 12} textAnchor="end" className={TEXT} fontSize={10.5} fontWeight={600}>{s.below}</text>}
      </>}
    </Figure>
  );
};

/** Renders one figure spec. `id` must be unique on the page. */
export const SpecFigure: React.FC<{ spec: FigureSpec; id: string }> = ({ spec, id }) => {
  switch (spec.kind) {
    case 'matrix': return <Matrix s={spec} id={id} />;
    case 'cycle': return <Cycle s={spec} id={id} />;
    case 'flow': return <Flow s={spec} id={id} />;
    case 'curve': return <Curve s={spec} id={id} />;
    case 'pyramid': return <Pyramid s={spec} id={id} />;
    case 'spectrum': return <Spectrum s={spec} id={id} />;
    case 'venn': return <Venn s={spec} id={id} />;
    case 'rings': return <Rings s={spec} id={id} />;
    case 'compare': return <Compare s={spec} id={id} />;
    case 'tree': return <Tree s={spec} id={id} />;
    case 'loop': return <Loop s={spec} id={id} />;
    case 'bars': return <Bars s={spec} id={id} />;
    case 'layers': return <Layers s={spec} id={id} />;
  }
};
