/**
 * Small illustrative figures for the hands-on tools: what a run chart, control chart,
 * Pareto chart and so on look like. Plain SVG and tables, so they prerender with the page.
 * All data is illustrative and every caption says so.
 *
 * One hue per figure (primary, or turquoise in dark mode); reference lines in gray and
 * labelled directly; hairline gridlines. Each mark has a <title>, the browser's hover tooltip.
 */
import React from 'react';
import { DIAGRAMS, ID_NODES, ID_EDGES } from './toolDiagrams';
import { SpecFigure } from './modelFigures';
import { ENRICH_FIGURES } from './enrich';
import { W, H, M, PW, PH, lin, MARK_FILL, MARK_STROKE, SURFACE_STROKE, GRID, REF, TEXT, TEXT_STRONG, Figure, YGrid, Dot, RefLine, RefLabel } from './figureKit';

// ── Run chart ─────────────────────────────────────────────────────────────
const RUN = [6.1, 5.4, 6.8, 5.9, 7.2, 6.3, 5.7, 6.9, 6.0, 6.6, 5.8, 6.4, 5.2, 4.6, 4.9, 4.1, 4.4, 3.9, 4.3, 3.7, 4.0, 3.6, 3.9, 3.5];
const RunChart = () => {
  const x = lin(1, RUN.length, M.l + 10, W - M.r - 10);
  const y = lin(0, 8, M.t + PH, M.t);
  const median = 6.15; // median of the first 12 weeks, the baseline
  const path = RUN.map((v, i) => `${i ? 'L' : 'M'}${x(i + 1)},${y(v)}`).join(' ');
  return (
    <Figure id="run-chart" label="Run chart of weekly lead time"
      caption="Illustrative data: weekly lead time in days. After the process change in week 13, every point sits below the earlier median: a shift, not noise.">
      <YGrid ticks={[0, 2, 4, 6, 8]} y={y} xTitle="Week" yTitle="Lead time (days)" />
      <line x1={x(12.5)} x2={x(12.5)} y1={M.t} y2={M.t + PH} className={REF} strokeWidth={1} />
      <text x={x(12.5) + 6} y={M.t + 12} className={TEXT_STRONG}>Process change</text>
      <RefLine y={y(median)} />
      <path d={path} fill="none" className={MARK_STROKE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      {RUN.map((v, i) => <Dot key={i} x={x(i + 1)} y={y(v)} title={`Week ${i + 1}: ${v} days`} />)}
      <RefLabel y={y(median)} label={`Median ${median.toFixed(1)}`} />
    </Figure>
  );
};

// ── Control chart ─────────────────────────────────────────────────────────
// Days 20-25 stay below the centre line so its right-hand label sits clear of the data.
const CTRL = [214, 226, 219, 231, 208, 223, 217, 235, 212, 221, 228, 205, 219, 232, 216, 224, 298, 227, 230, 211, 216, 209, 214, 206, 212];
const ControlChart = () => {
  const x = lin(1, CTRL.length, M.l + 10, W - M.r - 10);
  const y = lin(140, 320, M.t + PH, M.t);
  const [cl, ucl, lcl] = [220, 268, 172];
  const path = CTRL.map((v, i) => `${i ? 'L' : 'M'}${x(i + 1)},${y(v)}`).join(' ');
  const out = CTRL.findIndex(v => v > ucl);
  return (
    <Figure id="control-chart" label="Control chart of daily p95 latency"
      caption="Illustrative data: daily p95 latency in milliseconds, with control limits calculated from the process. Day 17 is above the upper limit, a special cause to investigate. The day-to-day wobble inside the limits is common-cause noise.">
      <YGrid ticks={[160, 200, 240, 280, 320]} y={y} xTitle="Day" yTitle="p95 latency (ms)" />
      <RefLine y={y(ucl)} />
      <RefLine y={y(cl)} dashed={false} />
      <RefLine y={y(lcl)} />
      <path d={path} fill="none" className={MARK_STROKE} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      {CTRL.map((v, i) => <Dot key={i} x={x(i + 1)} y={y(v)} r={i === out ? 6 : 4} title={`Day ${i + 1}: ${v} ms${i === out ? ' (outside the limits)' : ''}`} />)}
      <text x={x(out + 1) + 10} y={y(CTRL[out]) + 4} className={TEXT_STRONG}>Special cause</text>
      <RefLabel y={y(ucl)} label={`Upper control limit ${ucl}`} />
      <RefLabel y={y(cl)} label={`Centre line ${cl}`} />
      <RefLabel y={y(lcl)} label={`Lower control limit ${lcl}`} />
    </Figure>
  );
};

// ── Histogram ─────────────────────────────────────────────────────────────
const HIST = [2, 6, 14, 19, 11, 4, 3, 7, 12, 15, 8, 3]; // builds per one-minute bin, from 3 to 15 minutes
const Histogram = () => {
  const x = lin(3, 15, M.l, W - M.r);
  const y = lin(0, 20, M.t + PH, M.t);
  const bw = x(4) - x(3);
  return (
    <Figure id="histogram" label="Histogram of build times"
      caption="Illustrative data: 104 build times in one-minute bins. Two peaks, near 6 and 12 minutes, mean two sources are mixed together (here, cached and uncached runners). Stratify before drawing conclusions.">
      <YGrid ticks={[0, 5, 10, 15, 20]} y={y} xTitle="Build time (minutes)" yTitle="Number of builds" />
      {HIST.map((n, i) => {
        const x0 = x(3 + i) + 1; // 2px surface gap between neighbouring bars
        const top = y(n);
        const h = y(0) - top;
        const w = bw - 2;
        const r = Math.min(4, h);
        return (
          <path key={i} className={MARK_FILL}
            d={`M${x0},${y(0)} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x0 + w - r} Q${x0 + w},${top} ${x0 + w},${top + r} V${y(0)} Z`}>
            <title>{`${3 + i} to ${4 + i} min: ${n} builds`}</title>
          </path>
        );
      })}
      {[3, 6, 9, 12, 15].map(t => <text key={t} x={x(t)} y={M.t + PH + 16} textAnchor="middle" className={TEXT}>{t}</text>)}
    </Figure>
  );
};

// ── Pareto chart ──────────────────────────────────────────────────────────
const PARETO: [string, number][] = [['Password reset', 112], ['SSO error', 86], ['Billing', 41], ['Slow dashboard', 28], ['Export failed', 19], ['Other', 14]];
const ParetoChart = () => {
  const total = PARETO.reduce((s, [, n]) => s + n, 0);
  const band = PW / PARETO.length;
  const y = lin(0, 100, M.t + PH, M.t);
  let cum = 0;
  const pts = PARETO.map(([label, n], i) => {
    cum += n;
    return { label, n, pct: (n / total) * 100, cum: (cum / total) * 100, cx: M.l + band * i + band / 2 };
  });
  const barW = Math.min(44, band - 12);
  return (
    <Figure id="pareto-chart" label="Pareto chart of support tickets by cause"
      caption={`Illustrative data: ${total} support tickets by cause. Bars show each cause's share and the line the running total, both on one percentage scale. The first two causes account for ${Math.round(pts[1].cum)}% of tickets.`}>
      <YGrid ticks={[0, 20, 40, 60, 80, 100]} y={y} fmt={v => `${v}%`} xTitle="Cause, largest first" yTitle="Share of tickets" />
      {pts.map(p => {
        const top = y(p.pct);
        const r = 4;
        const x0 = p.cx - barW / 2;
        return (
          <g key={p.label}>
            <path className={MARK_FILL} fillOpacity={0.85}
              d={`M${x0},${y(0)} V${top + r} Q${x0},${top} ${x0 + r},${top} H${x0 + barW - r} Q${x0 + barW},${top} ${x0 + barW},${top + r} V${y(0)} Z`}>
              <title>{`${p.label}: ${p.n} tickets (${p.pct.toFixed(0)}%)`}</title>
            </path>
            <text x={p.cx} y={M.t + PH + 16} textAnchor="middle" className={TEXT}>{p.label}</text>
          </g>
        );
      })}
      <path d={pts.map((p, i) => `${i ? 'L' : 'M'}${p.cx},${y(p.cum)}`).join(' ')} fill="none" className={REF} strokeWidth={2} strokeLinejoin="round" />
      {pts.map(p => (
        <circle key={p.label} cx={p.cx} cy={y(p.cum)} r={4} className={`fill-slate-500 dark:fill-slate-300 ${SURFACE_STROKE}`} strokeWidth={2}>
          <title>{`Up to ${p.label}: ${p.cum.toFixed(0)}% of tickets`}</title>
        </circle>
      ))}
      <text x={pts[1].cx + 8} y={y(pts[1].cum) + 16} className={TEXT_STRONG}>{`Running total ${Math.round(pts[1].cum)}%`}</text>
    </Figure>
  );
};

// ── Scatter diagram ───────────────────────────────────────────────────────
const PR_SIZES = [40, 60, 80, 90, 110, 120, 150, 160, 180, 200, 210, 230, 250, 260, 280, 300, 320, 340, 350, 380, 400, 420, 450, 470, 500, 520, 560, 600, 640, 700, 120, 90, 300, 450, 250, 180, 520, 620, 380, 150];
const SCATTER = PR_SIZES.map((s, i) => {
  const noise = (((i * 37) % 11) - 5) * 0.3;
  return [s, Math.max(0.3, +(1 + s * 0.012 + Math.max(0, s - 400) * 0.025 + noise).toFixed(1))] as const;
});
const ScatterDiagram = () => {
  const x = lin(0, 750, M.l, W - M.r);
  const y = lin(0, 24, M.t + PH, M.t);
  return (
    <Figure id="scatter-diagram" label="Scatter diagram of pull-request size against review time"
      caption="Illustrative data: 40 pull requests. Review time rises with size, and climbs steeply beyond about 400 changed lines. The pattern shows a relationship, not proof that size causes the delay.">
      <YGrid ticks={[0, 6, 12, 18, 24]} y={y} xTitle="Lines changed" yTitle="Hours to review" />
      {[0, 250, 500, 750].map(t => <text key={t} x={x(t)} y={M.t + PH + 16} textAnchor="middle" className={TEXT}>{t}</text>)}
      {SCATTER.map(([s, h], i) => <Dot key={i} x={x(s)} y={y(h)} title={`${s} lines: ${h} hours`} />)}
    </Figure>
  );
};

// ── Radar chart ───────────────────────────────────────────────────────────
const RADAR: [string, number][] = [['Reliability', 4], ['Security', 3.5], ['Developer experience', 3], ['Cost', 2.5], ['Documentation', 1.5], ['Observability', 3.5]];
const RadarChart = () => {
  const cx = W / 2, cy = 128, R = 92, max = 5;
  const at = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / RADAR.length;
    return [cx + Math.cos(a) * (R * v) / max, cy + Math.sin(a) * (R * v) / max] as const;
  };
  const ring = (v: number) => RADAR.map((_, i) => at(i, v).join(',')).join(' ');
  return (
    <Figure id="radar-chart" label="Radar chart of a platform team's self-assessment"
      caption="Illustrative data: a team's agreed rating, from 0 at the centre to 5 (full performance) at the rim. The gap is largest for documentation (3.5 of 5), so that is the first place to look, if it matters enough.">
      {[1, 2, 3, 4, 5].map(v => <polygon key={v} points={ring(v)} fill="none" className={GRID} strokeWidth={1} />)}
      {RADAR.map(([label], i) => {
        const [ex, ey] = at(i, max);
        const [lx, ly] = at(i, max + 0.55);
        return (
          <g key={label}>
            <line x1={cx} y1={cy} x2={ex} y2={ey} className={GRID} strokeWidth={1} />
            <text x={lx} y={ly} dy="0.32em" textAnchor={Math.abs(lx - cx) < 4 ? 'middle' : lx > cx ? 'start' : 'end'} className={TEXT_STRONG}>{label}</text>
          </g>
        );
      })}
      <polygon points={RADAR.map(([, v], i) => at(i, v).join(',')).join(' ')} className={`${MARK_FILL} ${MARK_STROKE}`} fillOpacity={0.12} strokeWidth={2} strokeLinejoin="round" />
      {RADAR.map(([label, v], i) => { const [px, py] = at(i, v); return <Dot key={label} x={px} y={py} title={`${label}: ${v} of 5 (gap ${max - v})`} />; })}
    </Figure>
  );
};

// ── Gantt chart ───────────────────────────────────────────────────────────
const GANTT: [string, number, number, boolean][] = [
  ['Landing zone', 0, 3, true], ['Pilot workloads', 3, 6, true], ['Data sync', 2, 8, false],
  ['Team training', 4, 7, false], ['Cutover rehearsal', 6, 9, true], ['Cutover', 9, 10, true],
];
const GanttChart = () => {
  const left = 130;
  const x = lin(0, 10, left, W - M.r);
  const row = 28;
  const top = 34;
  const today = 5;
  const h = top + GANTT.length * row + 30;
  return (
    <Figure id="gantt-chart" label="Gantt chart of a cloud migration" viewBox={`0 0 ${W} ${h}`}
      caption="Illustrative plan: a ten-week migration. Solid bars are on the critical path; lighter bars have slack. The dashed line marks today, in week 5.">
      {Array.from({ length: 11 }, (_, w) => (
        <g key={w}>
          <line x1={x(w)} x2={x(w)} y1={top - 6} y2={top + GANTT.length * row} className={GRID} strokeWidth={1} />
          {w < 10 && <text x={(x(w) + x(w + 1)) / 2} y={top - 12} textAnchor="middle" className={TEXT}>W{w + 1}</text>}
        </g>
      ))}
      {GANTT.map(([task, s, e, crit], i) => (
        <g key={task}>
          <text x={left - 10} y={top + i * row + row / 2} dy="0.32em" textAnchor="end" className={TEXT_STRONG}>{task}</text>
          <rect x={x(s) + 1} y={top + i * row + 6} width={x(e) - x(s) - 2} height={row - 12} rx={4} className={MARK_FILL} fillOpacity={crit ? 1 : 0.35}>
            <title>{`${task}: weeks ${s + 1} to ${e}${crit ? ', critical path' : ''}`}</title>
          </rect>
        </g>
      ))}
      <line x1={x(today)} x2={x(today)} y1={top - 6} y2={top + GANTT.length * row + 4} className={REF} strokeWidth={1.5} strokeDasharray="6 4" />
      <text x={x(today) + 4} y={top + GANTT.length * row + 16} className={TEXT_STRONG}>Today</text>
      <g transform={`translate(${left} ${h - 8})`}>
        <rect x={0} y={-9} width={14} height={10} rx={2} className={MARK_FILL} /><text x={20} y={0} className={TEXT}>Critical path</text>
        <rect x={110} y={-9} width={14} height={10} rx={2} className={MARK_FILL} fillOpacity={0.35} /><text x={130} y={0} className={TEXT}>Has slack</text>
      </g>
    </Figure>
  );
};

// ── Force field analysis ──────────────────────────────────────────────────
const DRIVING: [string, number][] = [['Faster feedback', 4], ['Fewer merge conflicts', 3], ['Leadership support', 2]];
const RESTRAINING: [string, number][] = [['Flaky tests', 5], ['Fear of breaking main', 3], ['Long-lived release branches', 2]];
const ForceField = () => {
  const mid = W / 2;
  const unit = 26;
  const row = 34;
  const top = 50;
  const h = top + 3 * row + 16;
  const arrow = (x1: number, x2: number, yy: number, dark: boolean, title: string) => {
    const dir = Math.sign(x2 - x1);
    return (
      <g>
        <line x1={x1} x2={x2 - dir * 8} y1={yy} y2={yy} className={dark ? MARK_STROKE : REF} strokeWidth={8} strokeLinecap="round" />
        <polygon points={`${x2},${yy} ${x2 - dir * 12},${yy - 9} ${x2 - dir * 12},${yy + 9}`} className={dark ? MARK_FILL : 'fill-slate-400 dark:fill-slate-500'} />
        <title>{title}</title>
      </g>
    );
  };
  return (
    <Figure id="force-field-analysis" label="Force field analysis for adopting trunk-based development" viewBox={`0 0 ${W} ${h}`}
      caption="Illustrative example: adopting trunk-based development. Arrow length shows the strength the team agreed for each force. The strongest restraining force, flaky tests, is the best place to start.">
      <text x={mid} y={16} textAnchor="middle" className={TEXT_STRONG} fontWeight={600}>Goal: everyone merges to main daily</text>
      <text x={mid - 12} y={38} textAnchor="end" className={TEXT}>Driving forces</text>
      <text x={mid + 12} y={38} className={TEXT}>Restraining forces</text>
      <line x1={mid} x2={mid} y1={top - 8} y2={h - 6} className={REF} strokeWidth={2} />
      {DRIVING.map(([label, s], i) => {
        const yy = top + i * row + row / 2;
        return (
          <g key={label}>
            {arrow(mid - s * unit - 4, mid - 4, yy, true, `${label}: strength ${s}`)}
            <text x={mid - s * unit - 12} y={yy} dy="0.32em" textAnchor="end" className={TEXT_STRONG}>{label}</text>
          </g>
        );
      })}
      {RESTRAINING.map(([label, s], i) => {
        const yy = top + i * row + row / 2;
        return (
          <g key={label}>
            {arrow(mid + s * unit + 4, mid + 4, yy, false, `${label}: strength ${s}`)}
            <text x={mid + s * unit + 12} y={yy} dy="0.32em" className={TEXT_STRONG}>{label}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Interrelationship digraph ─────────────────────────────────────────────
const Digraph = () => {
  const cx = W / 2, cy = 150, rx = 190, ry = 100;
  const pos = ID_NODES.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / ID_NODES.length;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as const;
  });
  const out = ID_NODES.map((_, i) => ID_EDGES.filter(([a]) => a === i).length);
  const inn = ID_NODES.map((_, i) => ID_EDGES.filter(([, b]) => b === i).length);
  // Each box is sized to its label (about 6.5px per character at 11px).
  const boxW = ID_NODES.map(label => Math.max(150, Math.ceil(label.length * 6.5) + 24));
  const boxH = 44;
  // Shorten an arrow so it stops at the edge of the box it starts or ends at.
  const inset = (w: number, dx: number, dy: number) =>
    Math.min((w / 2 + 6) / Math.abs(dx || 1e-9), (boxH / 2 + 6) / Math.abs(dy || 1e-9));
  const clip = (a: number, b: number) => {
    const [x1, y1] = pos[a], [x2, y2] = pos[b];
    const dx = x2 - x1, dy = y2 - y1;
    const ta = inset(boxW[a], dx, dy), tb = inset(boxW[b], dx, dy);
    return [x2 - dx * tb, y2 - dy * tb, x1 + dx * ta, y1 + dy * ta] as const;
  };
  return (
    <Figure id="interrelationship-digraph" label="Interrelationship digraph of causes of slow releases" viewBox={`0 0 ${W} 300`}
      caption="Illustrative example: five issues behind slow releases, with one arrow for each cause-and-influence link. 'No on-demand test environments' has the most outgoing arrows (the driver); 'Slow releases' has the most incoming (the outcome).">
      <defs>
        <marker id="id-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="fill-slate-500 dark:fill-slate-400" />
        </marker>
      </defs>
      {ID_EDGES.map(([a, b]) => {
        const [x2, y2, x1, y1] = clip(a, b);
        return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-slate-400 dark:stroke-slate-500" strokeWidth={1.5} markerEnd="url(#id-arrow)" />;
      })}
      {ID_NODES.map((label, i) => {
        const [px, py] = pos[i];
        const key = i === 0 || i === ID_NODES.length - 1;
        return (
          <g key={label}>
            <rect x={px - boxW[i] / 2} y={py - boxH / 2} width={boxW[i]} height={boxH} rx={8}
              className={key ? 'fill-white dark:fill-slate-900 stroke-primary dark:stroke-secondary' : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600'} strokeWidth={key ? 2.5 : 1} />
            <text x={px} y={py - 6} textAnchor="middle" className={TEXT_STRONG} fontSize={11}>{label}</text>
            <text x={px} y={py + 11} textAnchor="middle" className={TEXT} fontSize={11}>{`In ${inn[i]} · Out ${out[i]}${i === 0 ? ' · driver' : key ? ' · outcome' : ''}`}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Process capability ────────────────────────────────────────────────────
const Capability = () => {
  const mean = 180, sd = 35, usl = 300;
  const x = lin(40, 340, M.l, W - M.r);
  const pdf = (v: number) => Math.exp(-0.5 * ((v - mean) / sd) ** 2);
  const y = lin(0, 1.1, M.t + PH, M.t);
  const xs = Array.from({ length: 121 }, (_, i) => 40 + i * 2.5);
  const curve = xs.map((v, i) => `${i ? 'L' : 'M'}${x(v)},${y(pdf(v))}`).join(' ');
  const tail = xs.filter(v => v >= usl);
  const tailPath = `M${x(usl)},${y(0)} ` + tail.map(v => `L${x(v)},${y(pdf(v))}`).join(' ') + ` L${x(tail[tail.length - 1])},${y(0)} Z`;
  const cpk = (usl - mean) / (3 * sd);
  return (
    <Figure id="process-capability" label="Process capability of API latency against a 300 ms target"
      caption={`Illustrative data: latency with a mean of ${mean} ms and a standard deviation of ${sd} ms, against an upper limit of ${usl} ms. Cpk = (${usl} - ${mean}) / (3 x ${sd}) = ${cpk.toFixed(2)}: capable, but below the usual 1.33, so little margin. The shaded tail is the share of requests expected to miss.`}>
      <line x1={M.l} x2={W - M.r} y1={y(0)} y2={y(0)} className={GRID} strokeWidth={1} />
      {[50, 100, 150, 200, 250, 300].map(t => <text key={t} x={x(t)} y={M.t + PH + 16} textAnchor="middle" className={TEXT}>{t}</text>)}
      <text x={M.l + PW / 2} y={H - 6} textAnchor="middle" className={TEXT}>Latency (ms)</text>
      <path d={curve + ` L${x(340)},${y(0)} L${x(40)},${y(0)} Z`} className={MARK_FILL} fillOpacity={0.1} />
      <path d={curve} fill="none" className={MARK_STROKE} strokeWidth={2} />
      <path d={tailPath} className={MARK_FILL} fillOpacity={0.6}><title>Requests above the 300 ms limit</title></path>
      <line x1={x(mean)} x2={x(mean)} y1={y(0)} y2={y(1.02)} className={REF} strokeWidth={1} />
      <text x={x(mean)} y={y(1.06)} textAnchor="middle" className={TEXT_STRONG}>Mean {mean}</text>
      <line x1={x(usl)} x2={x(usl)} y1={y(0)} y2={y(1.02)} className={REF} strokeWidth={1.5} strokeDasharray="6 4" />
      <text x={x(usl)} y={y(1.06)} textAnchor="middle" className={TEXT_STRONG}>Upper limit {usl}</text>
    </Figure>
  );
};

// ── Check sheet (a table) ─────────────────────────────────────────────────
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const CHECKS: [string, number[]][] = [
  ['Disk full', [3, 1, 2, 4, 2]], ['Failed deploy', [1, 4, 0, 5, 1]], ['Dependency down', [0, 1, 2, 0, 1]], ['Alert noise', [6, 5, 7, 6, 4]],
];
/** Tally marks in groups of five, e.g. 7 → "||||| ||". */
const tally = (n: number) => [...Array(Math.floor(n / 5)).fill('|||||'), '|'.repeat(n % 5)].filter(Boolean).join(' ') || '–';
const CheckSheet = () => {
  const colTotals = DAYS.map((_, d) => CHECKS.reduce((s, [, c]) => s + c[d], 0));
  const grand = colTotals.reduce((a, b) => a + b, 0);
  const cell = 'px-3 py-2 border-t border-slate-200 dark:border-slate-700';
  return (
    <Figure id="check-sheet" label="Check sheet of pages by cause" svg={false}
      caption="Illustrative check sheet: on-call pages by cause for one week, tallied as they happened, with totals. Alert noise is the biggest category, which no one had measured before.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200">
          <caption className="text-left text-xs text-slate-500 dark:text-slate-400 pb-2">Project: on-call load · Recorded by: on-call engineer · Week 23</caption>
          <thead><tr>
            <th scope="col" className="text-left px-3 py-2">Cause</th>
            {DAYS.map(d => <th key={d} scope="col" className="px-3 py-2">{d}</th>)}
            <th scope="col" className="px-3 py-2">Total</th>
          </tr></thead>
          <tbody>
            {CHECKS.map(([cause, counts]) => (
              <tr key={cause}>
                <th scope="row" className={`${cell} text-left font-medium`}>{cause}</th>
                {counts.map((c, d) => <td key={d} className={`${cell} text-center font-mono tracking-widest`} title={`${cause}, ${DAYS[d]}: ${c}`}><span aria-hidden="true">{tally(c)}</span><span className="sr-only">{c}</span></td>)}
                <td className={`${cell} text-center font-semibold`}>{counts.reduce((a, b) => a + b, 0)}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" className={`${cell} text-left font-semibold`}>Total</th>
              {colTotals.map((t, d) => <td key={d} className={`${cell} text-center font-semibold`}>{t}</td>)}
              <td className={`${cell} text-center font-bold`}>{grand}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Figure>
  );
};

// ── Matrix diagram (a table) ──────────────────────────────────────────────
const ROLES = ['Incident lead', 'On-call engineer', 'Comms lead', 'Service owner'];
const STEPS: [string, string[]][] = [
  ['Declare the incident', ['P', 'C', '', 'I']],
  ['Stabilise the service', ['C', 'P', '', 'C']],
  ['Update customers', ['C', '', 'P', 'I']],
  ['Hold the review', ['P', 'C', 'I', 'C']],
  ['Track the actions', ['', '', '', 'P']],
];
const SYMBOL: Record<string, [string, string]> = { P: ['●', 'Primary owner'], C: ['○', 'Contributes'], I: ['△', 'Kept informed'] };
const MatrixDiagram = () => {
  const cell = 'px-3 py-2 border-t border-slate-200 dark:border-slate-700 text-center';
  return (
    <Figure id="matrix-diagram" label="L-shaped matrix of incident steps and roles" svg={false}
      caption="Illustrative L-shaped matrix: incident-process steps against roles. Each step has exactly one primary owner; a row without one would be a gap, and a column full of them an overload.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200">
          <thead><tr>
            <th scope="col" className="text-left px-3 py-2">Step</th>
            {ROLES.map(r => <th key={r} scope="col" className="px-3 py-2">{r}</th>)}
          </tr></thead>
          <tbody>
            {STEPS.map(([step, marks]) => (
              <tr key={step}>
                <th scope="row" className="px-3 py-2 border-t border-slate-200 dark:border-slate-700 text-left font-medium">{step}</th>
                {marks.map((m, i) => (
                  <td key={i} className={cell}>
                    {m && <><span aria-hidden="true" className="text-lg text-primary dark:text-secondary">{SYMBOL[m][0]}</span><span className="sr-only">{SYMBOL[m][1]}</span></>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400" aria-hidden="true">● Primary owner · ○ Contributes · △ Kept informed</p>
    </Figure>
  );
};

const FIGURES: Record<string, React.FC> = {
  'run-chart': RunChart,
  'control-chart': ControlChart,
  'common-cause-vs-special-cause-variation': ControlChart,
  'histogram': Histogram,
  'pareto-chart': ParetoChart,
  'pareto-principle': ParetoChart,
  'scatter-diagram': ScatterDiagram,
  'radar-chart': RadarChart,
  'gantt-chart': GanttChart,
  'force-field-analysis': ForceField,
  'interrelationship-digraph': Digraph,
  'process-capability': Capability,
  'check-sheet': CheckSheet,
  'matrix-diagram': MatrixDiagram,
};

/** The figures for a library entry: its chart (if any), its worked-example diagrams, then any spec-driven figures. */
export const ToolFigure: React.FC<{ slug: string }> = ({ slug }) => {
  const figures = [FIGURES[slug], ...(DIAGRAMS[slug] ?? [])].filter(Boolean);
  const specs = ENRICH_FIGURES[slug] ?? [];
  if (!figures.length && !specs.length) return null;
  return (
    <div className="space-y-6">
      {figures.map((F, i) => <F key={i} />)}
      {specs.map((spec, i) => <SpecFigure key={`s${i}`} spec={spec} id={`${slug}-fig-${i}`} />)}
    </div>
  );
};
