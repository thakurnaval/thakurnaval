/**
 * Worked-example diagrams for the quality and team tools: the "what it looks like when it's
 * done" pictures (fishbone, flowchart, tree, PDPC, activity network, ranking tables and so on),
 * plus reading guides such as histogram shapes and scatter patterns.
 *
 * Every example is original and illustrative, set in software teams, and every caption says so.
 * Same visual rules as toolFigures.tsx: one hue, gray structure, text in text inks.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { W, MARK_FILL, MARK_STROKE, SURFACE_STROKE, GRID, REF, TEXT, TEXT_STRONG, Figure } from './figureKit';
import { MODELS_PATH } from './library';

const LINE = 'stroke-slate-400 dark:stroke-slate-500';
const BOX = 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600';
const BOX_KEY = 'fill-white dark:fill-slate-900 stroke-primary dark:stroke-secondary';
const TINT = 'fill-primary/10 dark:fill-secondary/15';

/** Centred multi-line SVG text: one tspan per line. */
const Lines: React.FC<{ x: number; y: number; lines: string[]; className?: string; size?: number; anchor?: 'start' | 'middle' | 'end'; weight?: number }> = ({ x, y, lines, className = TEXT_STRONG, size = 11, anchor = 'middle', weight }) => (
  <text x={x} y={y - ((lines.length - 1) * size * 1.25) / 2} textAnchor={anchor} dominantBaseline="middle" className={className} fontSize={size} fontWeight={weight}>
    {lines.map((l, i) => <tspan key={i} x={x} dy={i === 0 ? 0 : size * 1.25}>{l}</tspan>)}
  </text>
);

/** A box with centred, pre-wrapped text. */
const Box: React.FC<{ x: number; y: number; w: number; h: number; lines: string[]; key_?: boolean; rx?: number; dashed?: boolean; muted?: boolean; title?: string }> = ({ x, y, w, h, lines, key_, rx = 6, dashed, muted, title }) => (
  <g>
    {title && <title>{title}</title>}
    <rect x={x} y={y} width={w} height={h} rx={rx} className={key_ ? BOX_KEY : BOX} strokeWidth={key_ ? 2 : 1} strokeDasharray={dashed ? '4 3' : undefined} />
    <Lines x={x + w / 2} y={y + h / 2} lines={lines} className={muted ? TEXT : TEXT_STRONG} weight={key_ ? 600 : undefined} />
  </g>
);

/** An arrowhead marker; each figure gets its own id so several can share a page. */
const Arrow: React.FC<{ id: string; strong?: boolean }> = ({ id, strong }) => (
  <defs>
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" className={strong ? 'fill-primary dark:fill-secondary' : 'fill-slate-500 dark:fill-slate-400'} />
    </marker>
  </defs>
);

const toolLink = (slug: string, label: string) => (
  <Link to={`${MODELS_PATH}/${slug}`} className="text-primary dark:text-secondary hover:underline">{label}</Link>
);

// ── Shared example data ──────────────────────────────────────────────────
/** The slow-releases example, drawn as a network (toolFigures.tsx) and as a matrix (below). */
export const ID_NODES = ['No on-demand test environments', 'Flaky tests', 'Long review queues', 'Big-batch releases', 'Slow releases'];
export const ID_EDGES: [number, number][] = [[0, 1], [0, 3], [0, 4], [0, 2], [1, 2], [1, 4], [2, 3], [3, 4], [2, 4]];

// ── Fishbone ──────────────────────────────────────────────────────────────
// Top bones run from a label down to the spine; bottom bones run up. Causes hang off each bone.
const BONES: [string, string[], 'top' | 'bottom'][] = [
  ['People', ['Release owner rotates', 'Checklist skipped'], 'top'],
  ['Process', ['Big-batch merges', 'No freeze window'], 'top'],
  ['Tooling', ['Flaky integration tests', 'Manual DB migrations'], 'bottom'],
  ['Environment', ['Staging ≠ production', 'Config drift'], 'bottom'],
];
const Fishbone = () => {
  const spineY = 135, top = 40, bottom = 230, run = 70;
  const boneX = [165, 335];
  return (
    <Figure id="fishbone" label="Fishbone diagram of failed Friday deploys" viewBox={`0 0 ${W} 270`}
      caption="Illustrative fishbone: the problem sits at the head, the major cause categories are the bones, and the brainstormed causes hang off each bone. Next you would ask 'why?' of each cause and check the likeliest ones with data.">
      <Arrow id="fb-arrow" />
      <line x1={20} x2={444} y1={spineY} y2={spineY} className={MARK_STROKE} strokeWidth={2.5} markerEnd="url(#fb-arrow)" />
      <rect x={448} y={spineY - 30} width={104} height={60} rx={6} className={BOX_KEY} strokeWidth={2} />
      <Lines x={500} y={spineY} lines={['Deploys fail', 'on Fridays']} weight={600} />
      {BONES.map(([cat, causes, side], i) => {
        const x0 = boneX[i % 2], y0 = side === 'top' ? top : bottom;
        const at = (t: number) => [x0 + run * t, y0 + (spineY - y0) * t] as const;
        return (
          <g key={cat}>
            <line x1={x0} y1={y0} x2={x0 + run} y2={spineY} className={MARK_STROKE} strokeWidth={2} />
            <text x={x0} y={side === 'top' ? y0 - 10 : y0 + 18} textAnchor="middle" className={TEXT_STRONG} fontWeight={600}>{cat}</text>
            {causes.map((c, j) => {
              const [px, py] = at(0.3 + j * 0.38);
              return (
                <g key={c}>
                  <line x1={px - 30} x2={px - 3} y1={py} y2={py} className={LINE} strokeWidth={1.25} markerEnd="url(#fb-arrow)" />
                  <text x={px - 34} y={py} dy="0.32em" textAnchor="end" className={TEXT_STRONG} fontSize={11}>{c}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </Figure>
  );
};

// ── Flowchart ─────────────────────────────────────────────────────────────
const Flowchart = () => {
  const cx = 190, lx = 430;
  const oval = (y: number, label: string) => (
    <g><ellipse cx={cx} cy={y} rx={70} ry={18} className={BOX_KEY} strokeWidth={2} /><Lines x={cx} y={y} lines={[label]} weight={600} /></g>
  );
  const rect = (x: number, y: number, label: string[]) => <Box x={x - 75} y={y - 20} w={150} h={40} lines={label} />;
  const diamond = (y: number, label: string[]) => (
    <g>
      <path d={`M${cx},${y - 30} L${cx + 75},${y} L${cx},${y + 30} L${cx - 75},${y} Z`} className={BOX} strokeWidth={1} />
      <Lines x={cx} y={y} lines={label} />
    </g>
  );
  const down = (y1: number, y2: number) => <line x1={cx} x2={cx} y1={y1} y2={y2} className={LINE} strokeWidth={1.5} markerEnd="url(#fc-arrow)" />;
  const lbl = (x: number, y: number, t: string) => <text x={x} y={y} className={TEXT} fontSize={11} fontWeight={600}>{t}</text>;
  return (
    <Figure id="flowchart" label="Flowchart of merging a pull request" viewBox={`0 0 ${W} 470`}
      caption="Illustrative flowchart: getting a pull request merged, using the three basic symbols. The two 'No' loops are where the waiting happens, so they are where to look first.">
      <Arrow id="fc-arrow" />
      {oval(28, 'Pull request opened')}
      {down(46, 68)}
      {rect(cx, 90, ['CI runs the tests'])}
      {down(110, 128)}
      {diamond(160, ['Checks pass?'])}
      {down(190, 212)}{lbl(cx + 8, 205, 'Yes')}
      {rect(cx, 234, ['Peer review'])}
      {down(254, 272)}
      {diamond(304, ['Approved?'])}
      {down(334, 356)}{lbl(cx + 8, 349, 'Yes')}
      {oval(376, 'Merged')}
      {/* No loops */}
      {rect(lx, 160, ['Fix and push'])}
      <line x1={cx + 75} x2={lx - 78} y1={160} y2={160} className={LINE} strokeWidth={1.5} markerEnd="url(#fc-arrow)" />{lbl(cx + 82, 152, 'No')}
      <polyline points={`${lx},140 ${lx},90 ${cx + 78},90`} fill="none" className={LINE} strokeWidth={1.5} markerEnd="url(#fc-arrow)" />
      {rect(lx, 304, ['Address comments'])}
      <line x1={cx + 75} x2={lx - 78} y1={304} y2={304} className={LINE} strokeWidth={1.5} markerEnd="url(#fc-arrow)" />{lbl(cx + 82, 296, 'No')}
      <polyline points={`${lx},284 ${lx},234 ${cx + 78},234`} fill="none" className={LINE} strokeWidth={1.5} markerEnd="url(#fc-arrow)" />
      {/* Symbol key */}
      <line x1={20} x2={W - 20} y1={412} y2={412} className={GRID} />
      <ellipse cx={50} cy={442} rx={28} ry={12} className={BOX} />
      <text x={86} y={442} dy="0.32em" className={TEXT} fontSize={11}>Start or end</text>
      <rect x={210} y={430} width={52} height={24} rx={4} className={BOX} />
      <text x={272} y={442} dy="0.32em" className={TEXT} fontSize={11}>A step</text>
      <path d="M392,428 L420,442 L392,456 L364,442 Z" className={BOX} />
      <text x={430} y={442} dy="0.32em" className={TEXT} fontSize={11}>A decision (yes/no)</text>
    </Figure>
  );
};

// ── Affinity diagram ──────────────────────────────────────────────────────
const AFFINITY: [string, string[]][] = [
  ['Access takes days to arrive', ['Waiting on repo permissions', 'Laptop not ready on day one', 'VPN request needs two approvals']],
  ['The docs are scattered and stale', ['Setup guide is out of date', 'Answers live in old chat threads', 'No map of which service does what']],
  ['No one owns the first week', ['Manager is in meetings all day', 'No starter task picked out', 'Unclear who to ask for help']],
];
const AffinityDiagram = () => (
  <Figure id="affinity" label="Affinity diagram of why onboarding is slow" svg={false}
    caption="Illustrative affinity diagram, partly done: ideas written on separate notes, sorted in silence into groups, then given a header card that says what the group is really about. A full one usually has five to ten groups.">
    <p className="mx-auto mb-4 max-w-md rounded-lg border-2 border-slate-300 dark:border-slate-600 px-4 py-2 text-center font-semibold text-slate-800 dark:text-slate-100">Why does it take new engineers so long to ship their first change?</p>
    <div className="grid gap-4 sm:grid-cols-3">
      {AFFINITY.map(([header, notes]) => (
        <section key={header} aria-label={header} className="rounded-lg border border-slate-200 dark:border-slate-700 p-3">
          <h4 className="rounded-md border-2 border-primary dark:border-secondary bg-white dark:bg-slate-900 px-3 py-2 text-center text-sm font-semibold text-slate-800 dark:text-slate-100">{header}</h4>
          <ul className="mt-3 space-y-2">
            {notes.map(n => <li key={n} className="rounded-md bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 px-3 py-2 text-center text-sm text-slate-700 dark:text-slate-200">{n}</li>)}
          </ul>
        </section>
      ))}
    </div>
  </Figure>
);

// ── Tree diagram ──────────────────────────────────────────────────────────
const TREE: [string[], string[][]][] = [
  [['Automate access'], [['One form for all access'], ['Pre-provision laptops']]],
  [['Write a first-week guide'], [['Day-by-day plan'], ['Scripted local setup']]],
  [['Give every starter a buddy'], [['Pick buddies each quarter'], ['Daily 15-minute check-in']]],
];
const TreeDiagram = () => {
  const goal = { x: 10, w: 120 }, mid = { x: 175, w: 160 }, leaf = { x: 385, w: 165 };
  const rowH = 46, top = 16, boxH = 34;
  const leafY = (i: number, j: number) => top + (i * 2 + j) * rowH;
  const midY = (i: number) => (leafY(i, 0) + leafY(i, 1)) / 2;
  const goalY = (midY(0) + midY(2)) / 2;
  const elbow = (x1: number, y1: number, x2: number, y2: number) => {
    const xm = (x1 + x2) / 2;
    return <polyline points={`${x1},${y1} ${xm},${y1} ${xm},${y2} ${x2},${y2}`} fill="none" className={LINE} strokeWidth={1.25} />;
  };
  return (
    <Figure id="tree" label="Tree diagram breaking down a goal to cut onboarding time" viewBox={`0 0 ${W} ${top * 2 + 6 * rowH - (rowH - boxH)}`}
      caption="Illustrative tree diagram: the goal on the left, the main ways to reach it in the middle, and concrete tasks on the right. Read it right to left and ask 'if we do all of these, do we get the thing on the left?'">
      {TREE.map(([m, leaves], i) => (
        <g key={m[0]}>
          {elbow(goal.x + goal.w, goalY + boxH / 2, mid.x, midY(i) + boxH / 2)}
          {leaves.map((l, j) => <g key={l[0]}>{elbow(mid.x + mid.w, midY(i) + boxH / 2, leaf.x, leafY(i, j) + boxH / 2)}<Box x={leaf.x} y={leafY(i, j)} w={leaf.w} h={boxH} lines={l} /></g>)}
          <Box x={mid.x} y={midY(i)} w={mid.w} h={boxH} lines={m} />
        </g>
      ))}
      <Box x={goal.x} y={goalY - 12} w={goal.w} h={boxH + 24} lines={['Onboard a new', 'engineer in', 'one week']} key_ />
    </Figure>
  );
};

// ── PDPC ──────────────────────────────────────────────────────────────────
const PDPC: [string, string[], [string, boolean][]][] = [
  ['1. Pilot one repo', ['The pilot repo', "isn't typical"], [['Pilot two unlike repos', true], ['Pilot every repo at once', false]]],
  ['2. Migrate all repos', ["Secrets don't", 'carry across'], [['Script the secret copy', true], ['Re-enter them by hand', false]]],
  ['3. Retire the old CI', ['Teams keep using', 'the old jobs'], [['Set a read-only date', true], ['Wait until it goes quiet', false]]],
];
const ProcessDecisionProgramChart = () => {
  const colW = 172, gap = 12, x0 = (W - (3 * colW + 2 * gap)) / 2;
  const cx = (i: number) => x0 + i * (colW + gap) + colW / 2;
  return (
    <Figure id="pdpc" label="Process decision program chart for a CI migration" viewBox={`0 0 ${W} 292`}
      caption="Illustrative PDPC: the plan's steps, what could go wrong at each (shaded), and the possible countermeasures. ✓ marks the countermeasure chosen and built into the plan; ✗ marks one judged impractical.">
      <Box x={W / 2 - 90} y={8} w={180} h={32} lines={['Goal: move to the new CI']} key_ />
      <polyline points={`${cx(0)},62 ${cx(0)},52 ${cx(2)},52 ${cx(2)},62`} fill="none" className={LINE} strokeWidth={1.25} />
      <line x1={W / 2} x2={W / 2} y1={40} y2={62} className={LINE} strokeWidth={1.25} />
      {PDPC.map(([step, risk, counters], i) => {
        const x = cx(i) - colW / 2;
        return (
          <g key={step}>
            <Box x={x} y={62} w={colW} h={30} lines={[step]} />
            <line x1={cx(i)} x2={cx(i)} y1={92} y2={108} className={LINE} strokeWidth={1.25} />
            <rect x={x + 16} y={108} width={colW - 32} height={42} rx={4} className={TINT} />
            <Lines x={cx(i)} y={129} lines={risk} />
            {/* Both countermeasures branch from the risk: a bracket down the left of the column. */}
            <polyline points={`${cx(i)},150 ${cx(i)},162 ${x + 6},162 ${x + 6},${176 + 56 + 17}`} fill="none" className={LINE} strokeWidth={1.25} />
            {counters.map(([c, ok], j) => {
              const y = 176 + j * 56, bx = x + 16, bw = colW - 16;
              return (
                <g key={c}>
                  <line x1={x + 6} x2={bx} y1={y + 17} y2={y + 17} className={LINE} strokeWidth={1.25} />
                  <Box x={bx} y={y} w={bw} h={34} lines={[c]} rx={17} key_={ok} dashed={!ok} muted={!ok} title={`${c}: ${ok ? 'chosen' : 'impractical'}`} />
                  <text x={bx + bw / 2} y={y + 48} textAnchor="middle" className={ok ? 'fill-primary dark:fill-secondary' : TEXT} fontSize={13} fontWeight={700}>{ok ? '✓ chosen' : '✗ impractical'}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </Figure>
  );
};

// ── Activity network (critical path) ─────────────────────────────────────
type Task = { id: string; name: string[]; d: number; x: number; y: number; after: string[] };
const TASKS: Task[] = [
  { id: 'A', name: ['Design'], d: 3, x: 10, y: 110, after: [] },
  { id: 'B', name: ['Build API'], d: 5, x: 160, y: 20, after: ['A'] },
  { id: 'C', name: ['Build UI'], d: 4, x: 160, y: 110, after: ['A'] },
  { id: 'F', name: ['Write docs'], d: 2, x: 160, y: 200, after: ['A'] },
  { id: 'D', name: ['Test'], d: 2, x: 310, y: 65, after: ['B', 'C'] },
  { id: 'E', name: ['Release'], d: 1, x: 450, y: 110, after: ['D', 'F'] },
];
const schedule = () => {
  const es: Record<string, number> = {}, ef: Record<string, number> = {}, ls: Record<string, number> = {}, lf: Record<string, number> = {};
  for (const t of TASKS) { es[t.id] = Math.max(0, ...t.after.map(a => ef[a])); ef[t.id] = es[t.id] + t.d; }
  const end = Math.max(...TASKS.map(t => ef[t.id]));
  for (const t of [...TASKS].reverse()) {
    const next = TASKS.filter(n => n.after.includes(t.id));
    lf[t.id] = next.length ? Math.min(...next.map(n => ls[n.id])) : end;
    ls[t.id] = lf[t.id] - t.d;
  }
  return { es, ef, ls, lf, end };
};
const ActivityNetwork = () => {
  const { es, ef, ls, lf, end } = schedule();
  const bw = 100, bh = 70;
  const byId = Object.fromEntries(TASKS.map(t => [t.id, t]));
  const crit = (id: string) => es[id] === ls[id];
  return (
    <Figure id="activity-network" label="Activity network with earliest and latest start and finish times" viewBox={`0 0 ${W} 330`}
      caption={`Illustrative activity network for a small feature, in days. Each box shows the task, its duration, and its earliest start and finish (top) and latest start and finish (bottom). Where they match there is no slack: that chain, Design → Build API → Test → Release, is the critical path and sets the ${end}-day finish.`}>
      <Arrow id="an-arrow" /><Arrow id="an-arrow-c" strong />
      {TASKS.flatMap(t => t.after.map(a => {
        const s = byId[a], c = crit(a) && crit(t.id) && ef[a] === es[t.id];
        return <line key={a + t.id} x1={s.x + bw} y1={s.y + bh / 2} x2={t.x - 3} y2={t.y + bh / 2}
          className={c ? MARK_STROKE : LINE} strokeWidth={c ? 2.5 : 1.25} markerEnd={`url(#${c ? 'an-arrow-c' : 'an-arrow'})`} />;
      }))}
      {TASKS.map(t => {
        const c = crit(t.id), gx = t.x + 44, cw = 28, ch = 17, gy = t.y + 36;
        return (
          <g key={t.id}>
            <title>{`${t.name.join(' ')}: ${t.d} days, earliest ${es[t.id]}–${ef[t.id]}, latest ${ls[t.id]}–${lf[t.id]}, slack ${ls[t.id] - es[t.id]}`}</title>
            <rect x={t.x} y={t.y} width={bw} height={bh} rx={6} className={c ? BOX_KEY : BOX} strokeWidth={c ? 2.5 : 1} />
            <text x={t.x + bw / 2} y={t.y + 18} textAnchor="middle" className={TEXT_STRONG} fontWeight={600} fontSize={12}>{t.name[0]}</text>
            <line x1={t.x} x2={t.x + bw} y1={gy - 2} y2={gy - 2} className={GRID} />
            <text x={t.x + 22} y={gy + ch} textAnchor="middle" dominantBaseline="middle" className={TEXT} fontSize={11}>{`${t.d}d`}</text>
            {[[es, ef], [ls, lf]].map(([a, b], r) => (
              <g key={r}>
                <text x={gx + cw / 2} y={gy + ch / 2 + r * ch} textAnchor="middle" dominantBaseline="middle" className={TEXT_STRONG} fontSize={11}>{a[t.id]}</text>
                <text x={gx + cw * 1.5} y={gy + ch / 2 + r * ch} textAnchor="middle" dominantBaseline="middle" className={TEXT_STRONG} fontSize={11}>{b[t.id]}</text>
              </g>
            ))}
            <line x1={gx} x2={gx} y1={gy - 2} y2={t.y + bh} className={GRID} />
            <line x1={gx} x2={t.x + bw} y1={gy + ch} y2={gy + ch} className={GRID} />
            {!c && <text x={t.x + bw / 2} y={t.y + bh + 14} textAnchor="middle" className={TEXT} fontSize={10}>{`slack ${ls[t.id] - es[t.id]}d`}</text>}
          </g>
        );
      })}
      <g transform="translate(10 290)">
        <rect width={64} height={34} className={BOX} />
        <line x1={32} x2={32} y1={0} y2={34} className={GRID} /><line x1={0} x2={64} y1={17} y2={17} className={GRID} />
        {[['ES', 16, 9], ['EF', 48, 9], ['LS', 16, 26], ['LF', 48, 26]].map(([t, x, y]) => <text key={t as string} x={x as number} y={y as number} textAnchor="middle" dominantBaseline="middle" className={TEXT} fontSize={10}>{t}</text>)}
        <text x={76} y={9} dominantBaseline="middle" className={TEXT} fontSize={11}>ES, EF: earliest start and finish (EF = ES + duration)</text>
        <text x={76} y={26} dominantBaseline="middle" className={TEXT} fontSize={11}>LS, LF: latest start and finish that don't delay the end · Slack = LS − ES</text>
      </g>
    </Figure>
  );
};

// ── Nominal group technique ───────────────────────────────────────────────
const NGT_PEOPLE = ['Ana', 'Ben', 'Chen', 'Dev', 'Eli'];
const NGT_ITEMS: [string, number[]][] = [
  ['A. Flaky tests', [4, 5, 3, 2, 4]],
  ['B. Unclear priorities', [5, 4, 5, 3, 5]],
  ['C. Slow code review', [3, 2, 4, 5, 2]],
  ['D. Too many meetings', [1, 1, 2, 1, 3]],
  ['E. Manual releases', [2, 3, 1, 4, 1]],
];
const NominalGroup = () => {
  const totals = NGT_ITEMS.map(([, r]) => r.reduce((a, b) => a + b, 0));
  const best = Math.max(...totals);
  const cell = 'px-3 py-2 border-t border-slate-200 dark:border-slate-700 text-center';
  return (
    <Figure id="ngt" label="Nominal group technique ranking table" svg={false}
      caption="Illustrative ranking: five people each rank five issues from 5 (most important) to 1, privately, and the ranks are added up. 'Unclear priorities' comes out on top, and no one had to argue for it out loud.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200">
          <caption className="text-left text-xs text-slate-500 dark:text-slate-400 pb-2">What slows our delivery most? 5 = most important</caption>
          <thead><tr>
            <th scope="col" className="text-left px-3 py-2">Issue</th>
            {NGT_PEOPLE.map(p => <th key={p} scope="col" className="px-3 py-2">{p}</th>)}
            <th scope="col" className="px-3 py-2">Total</th>
          </tr></thead>
          <tbody>
            {NGT_ITEMS.map(([item, ranks], i) => {
              const top = totals[i] === best;
              return (
                <tr key={item} className={top ? 'bg-primary/5 dark:bg-secondary/10' : undefined}>
                  <th scope="row" className={`${cell.replace(' text-center', '')} text-left font-medium`}>{item}</th>
                  {ranks.map((r, j) => <td key={j} className={cell}>{r}</td>)}
                  <td className={`${cell} font-bold ${top ? 'text-primary dark:text-secondary' : ''}`}>{totals[i]}{top && <span className="sr-only"> (highest)</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Figure>
  );
};

// ── Multivoting ───────────────────────────────────────────────────────────
const VOTES: [string, number][] = [
  ['Self-service test environments', 6], ['Smaller pull requests', 5], ['On-call handbook', 4],
  ['Dependency update bot', 2], ['Quarterly hack day', 2], ['New dashboard theme', 1], ['Team wiki clean-up', 1], ['Slack bot for standups', 0],
];
const Multivoting = () => {
  const lx = 200, rowH = 26, top = 14, cut = 3;
  const h = top + VOTES.length * rowH + 14;
  return (
    <Figure id="multivoting" label="Dot-vote results for eight ideas" viewBox={`0 0 ${W} ${h}`}
      caption="Illustrative multivote: seven people, three dots each, spread over eight ideas. The top three go forward to a closer look; the rest are parked, not deleted. With a long list you can repeat the vote on the survivors.">
      {VOTES.map(([idea, n], i) => {
        const y = top + i * rowH + rowH / 2;
        return (
          <g key={idea}>
            <title>{`${idea}: ${n} vote${n === 1 ? '' : 's'}`}</title>
            <text x={lx - 12} y={y} dy="0.32em" textAnchor="end" className={TEXT_STRONG} fontSize={12}>{idea}</text>
            {Array.from({ length: n }, (_, k) => <circle key={k} cx={lx + 10 + k * 22} cy={y} r={8} className={`${MARK_FILL} ${SURFACE_STROKE}`} strokeWidth={2} />)}
            <text x={lx + 10 + Math.max(n, 0) * 22 + (n ? 0 : -10)} y={y} dy="0.32em" className={TEXT} fontSize={11}>{n}</text>
          </g>
        );
      })}
      <line x1={10} x2={W - 10} y1={top + cut * rowH} y2={top + cut * rowH} className={REF} strokeWidth={1.5} strokeDasharray="6 4" />
      <text x={W - 10} y={top + cut * rowH - 5} textAnchor="end" className={TEXT_STRONG} fontSize={11}>Shortlist: 4+ votes</text>
    </Figure>
  );
};

// ── Prioritisation: criterion against criterion ──────────────────────────
const CRITERIA = ['Cost', 'Time to deliver', 'Risk', 'Team skills'];
// Row compared with column: 1 equal, 5 more important, 10 much more, 1/5 less, 1/10 much less.
const PAIRS: (number | null)[][] = [
  [null, 1 / 5, 1 / 5, 5],
  [5, null, 1, 5],
  [5, 1, null, 10],
  [1 / 5, 1 / 5, 1 / 10, null],
];
const frac = (v: number) => (v >= 1 ? String(v) : `1/${Math.round(1 / v)}`);
const CriteriaMatrix = () => {
  const rows = PAIRS.map(r => r.reduce<number>((s, v) => s + (v ?? 0), 0));
  const grand = rows.reduce((a, b) => a + b, 0);
  const cell = 'px-3 py-2 border border-slate-200 dark:border-slate-700 text-center';
  return (
    <Figure id="criteria-matrix" label="Criterion-against-criterion weighting matrix" svg={false}
      caption="Illustrative weighting: each criterion in a row is compared with each one in a column (1 equal, 5 more important, 10 much more, 1/5 less, 1/10 much less). Row totals divided by the grand total give each criterion's weight. Here risk carries half the decision and team skills almost none.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200 border-collapse">
          <thead><tr>
            <th scope="col" className="px-3 py-2 text-left text-xs text-slate-500 dark:text-slate-400">Row vs column</th>
            {CRITERIA.map(c => <th key={c} scope="col" className="px-3 py-2">{c}</th>)}
            <th scope="col" className="px-3 py-2">Row total</th>
            <th scope="col" className="px-3 py-2">Weight</th>
          </tr></thead>
          <tbody>
            {PAIRS.map((r, i) => (
              <tr key={CRITERIA[i]}>
                <th scope="row" className={`${cell.replace(' text-center', '')} text-left font-medium`}>{CRITERIA[i]}</th>
                {r.map((v, j) => v === null
                  ? <td key={j} className={`${cell} bg-slate-200 dark:bg-slate-700`}><span className="sr-only">not compared</span></td>
                  : <td key={j} className={cell}>{frac(v)}</td>)}
                <td className={cell}>{Number(rows[i].toFixed(1))}</td>
                <td className={`${cell} font-bold ${rows[i] === Math.max(...rows) ? 'text-primary dark:text-secondary' : ''}`}>{(rows[i] / grand).toFixed(2)}</td>
              </tr>
            ))}
            <tr>
              <th scope="row" colSpan={CRITERIA.length + 1} className="px-3 py-2 text-right font-semibold">Grand total</th>
              <td className={`${cell} font-semibold`}>{Number(grand.toFixed(1))}</td>
              <td className={cell}>1.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Next, score each option against each criterion the same way, multiply by the weights and add up. The highest total is the front-runner, not an automatic winner.</p>
    </Figure>
  );
};

// ── Which kind of data? ───────────────────────────────────────────────────
const DATA_KINDS: { title: string; sub: string; examples: string; tools: [string, string][] }[] = [
  { title: 'Words', sub: 'Ideas, opinions, causes', examples: 'Retro notes, survey comments, incident timelines',
    tools: [['affinity-diagram', 'Affinity diagram'], ['fishbone-diagram', 'Fishbone'], ['interrelationship-digraph', 'Interrelationship digraph'], ['nominal-group-technique', 'Nominal group technique']] },
  { title: 'Counted', sub: 'Attribute data: yes/no, pass/fail, how many', examples: 'Failed builds per day, tickets by category, % of deploys rolled back',
    tools: [['check-sheet', 'Check sheet'], ['pareto-chart', 'Pareto chart'], ['run-chart', 'Run chart'], ['control-chart', 'Control chart (p, np, c, u)']] },
  { title: 'Measured', sub: 'Variable data: on a continuous scale', examples: 'Build time, latency, lead time, cost per request',
    tools: [['histogram', 'Histogram'], ['run-chart', 'Run chart'], ['scatter-diagram', 'Scatter diagram'], ['control-chart', 'Control chart (XmR, X̄–R)'], ['process-capability', 'Process capability']] },
];
const DataKinds = () => (
  <Figure id="data-kinds" label="Which tools suit which kind of data" svg={false}
    caption="Ready reckoner: first decide whether you have words, counts or measurements, then pick from that column. If you are collecting data rather than using what exists, sample at random, every nth item, or by layer (stratified), and write down how.">
    <p className="mx-auto mb-4 max-w-xs rounded-lg border-2 border-primary dark:border-secondary px-4 py-2 text-center font-semibold text-slate-800 dark:text-slate-100">What kind of data do you have?</p>
    <div className="grid gap-4 sm:grid-cols-3">
      {DATA_KINDS.map(k => (
        <section key={k.title} aria-label={k.title} className="rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <h4 className="font-semibold text-slate-800 dark:text-slate-100">{k.title}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">{k.sub}</p>
          <p className="mt-2 text-sm italic text-slate-600 dark:text-slate-300">{k.examples}</p>
          <ul className="mt-3 space-y-1 text-sm">
            {k.tools.map(([slug, label]) => <li key={label}>→ {toolLink(slug, label)}</li>)}
          </ul>
        </section>
      ))}
    </div>
  </Figure>
);

// ── Which control chart? ──────────────────────────────────────────────────
const CHART_LEAVES: [string, string, string][] = [
  // branch, condition, chart
  ['Measured', 'One reading at a time', 'XmR chart'],
  ['Measured', 'Small subgroups, 2–9', 'X̄–R chart'],
  ['Measured', 'Large subgroups, 10+', 'X̄–s chart'],
  ['Defective units', 'Same sample size', 'np chart'],
  ['Defective units', 'Sample size varies', 'p chart'],
  ['Defects (flaws)', 'Same area of opportunity', 'c chart'],
  ['Defects (flaws)', 'Area of opportunity varies', 'u chart'],
];
const ControlChartChooser = () => {
  const rowH = 32, top = 10, h = top * 2 + CHART_LEAVES.length * rowH;
  const ly = (i: number) => top + i * rowH + rowH / 2;
  const branches = [...new Set(CHART_LEAVES.map(l => l[0]))];
  const by = (b: string) => { const idx = CHART_LEAVES.map((l, i) => (l[0] === b ? i : -1)).filter(i => i >= 0); return (ly(idx[0]) + ly(idx[idx.length - 1])) / 2; };
  const counted = (by('Defective units') + by('Defects (flaws)')) / 2;
  const rootY = (by('Measured') + counted) / 2;
  const el = (x1: number, y1: number, x2: number, y2: number, k: string) => {
    const xm = x1 + 10;
    return <polyline key={k} points={`${x1},${y1} ${xm},${y1} ${xm},${y2} ${x2},${y2}`} fill="none" className={LINE} strokeWidth={1.25} />;
  };
  return (
    <Figure id="control-chart-chooser" label="Decision tree for choosing a control chart" viewBox={`0 0 ${W} ${h}`}
      caption="Ready reckoner for choosing a control chart: measured data uses a pair of charts, one for the average and one for the spread (XmR is individuals and moving range); counted data depends on whether you count defective units or individual defects, and whether the sample size stays the same.">
      {el(80, rootY, 100, by('Measured'), 'r1')}
      {el(80, rootY, 100, counted, 'r2')}
      {el(170, counted, 186, by('Defective units'), 'c1')}
      {el(170, counted, 186, by('Defects (flaws)'), 'c2')}
      <Box x={4} y={rootY - 18} w={76} h={36} lines={['Your data']} key_ />
      <Box x={100} y={by('Measured') - 16} w={70} h={32} lines={['Measured']} />
      <Box x={100} y={counted - 16} w={70} h={32} lines={['Counted']} />
      {branches.filter(b => b !== 'Measured').map(b => <Box key={b} x={186} y={by(b) - 16} w={100} h={32} lines={[b]} />)}
      {CHART_LEAVES.map(([b, cond, chart], i) => {
        const fromX = b === 'Measured' ? 170 : 286;
        return (
          <g key={chart}>
            {el(fromX, by(b), 300, ly(i), chart)}
            <text x={304} y={ly(i)} dy="0.32em" className={TEXT} fontSize={11}>{cond}</text>
            <text x={W - 6} y={ly(i)} dy="0.32em" textAnchor="end" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{chart}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Histogram shapes ─────────────────────────────────────────────────────
const SHAPES: [string, string[], number[]][] = [
  ['Bell-shaped', ['One stable process'], [1, 3, 6, 10, 13, 10, 6, 3, 1]],
  ['Two peaks', ['Two processes mixed', '(two teams, two servers)'], [2, 6, 10, 6, 3, 6, 11, 7, 2]],
  ['Skewed', ['A natural limit on one side', '(time can’t go below zero)'], [5, 13, 11, 8, 5, 3, 2, 1, 1]],
  ['Cut off', ['Trimmed data or a hard limit', '(timeouts, inspection)'], [1, 2, 4, 7, 10, 13, 14, 0, 0]],
  ['Plateau', ['Several processes', 'blended evenly'], [2, 8, 9, 9, 10, 9, 9, 8, 2]],
  ['Isolated island', ['A one-off cause or', 'a recording error'], [2, 6, 11, 13, 9, 4, 0, 0, 3]],
];
const HistogramShapes = () => {
  const cols = 3, cw = W / cols, ch = 120, bars = 9, bw = 14;
  return (
    <Figure id="histogram-shapes" label="Six common histogram shapes and what they suggest" viewBox={`0 0 ${W} ${ch * 2}`}
      caption="Ready reckoner for reading a histogram's shape. These are hints about where to look, not verdicts: check what changed or got mixed in before you act.">
      {SHAPES.map(([name, hint, data], i) => {
        const ox = (i % cols) * cw, oy = Math.floor(i / cols) * ch;
        const max = 14, base = oy + 60, x0 = ox + (cw - bars * (bw + 2)) / 2;
        return (
          <g key={name}>
            <title>{`${name}: ${hint.join(" ")}`}</title>
            <line x1={x0 - 4} x2={x0 + bars * (bw + 2) + 2} y1={base} y2={base} className={REF} />
            {data.map((v, j) => v > 0 && <rect key={j} x={x0 + j * (bw + 2)} y={base - (v / max) * 48} width={bw} height={(v / max) * 48} rx={2} className={MARK_FILL} />)}
            <text x={ox + cw / 2} y={base + 18} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{name}</text>
            <text x={ox + cw / 2} y={base + 34} textAnchor="middle" className={TEXT} fontSize={11}>
              {hint.map((l, k) => <tspan key={l} x={ox + cw / 2} dy={k === 0 ? 0 : 14}>{l}</tspan>)}
            </text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Scatter patterns ─────────────────────────────────────────────────────
// Deterministic jitter so the prerendered HTML and the client render match.
const jitter = (i: number, k: number) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 - 0.5;
const PATTERNS: [string, string, (t: number, i: number) => number][] = [
  ['Positive', 'Y rises with X', (t, i) => t * 0.8 + 0.1 + jitter(i, 1) * 0.1],
  ['Negative', 'Y falls as X rises', (t, i) => 0.9 - t * 0.8 + jitter(i, 2) * 0.1],
  ['None', 'No link to chase', (_t, i) => 0.5 + jitter(i, 3) * 0.4],
  ['Curved', 'Rises, then falls', (t, i) => 0.9 - 3.2 * (t - 0.5) ** 2 + jitter(i, 4) * 0.08],
];
const ScatterPatterns = () => {
  const cols = 4, cw = W / cols, s = 90;
  return (
    <Figure id="scatter-patterns" label="Four scatter diagram patterns" viewBox={`0 0 ${W} 150`}
      caption="Ready reckoner for scatter diagrams. A tight band means a strong relationship, a loose cloud a weak one, and even a strong one doesn't prove that X causes Y.">
      {PATTERNS.map(([name, hint, f], p) => {
        const ox = p * cw + (cw - s) / 2, oy = 8;
        return (
          <g key={name}>
            <title>{`${name}: ${hint}`}</title>
            <polyline points={`${ox},${oy} ${ox},${oy + s} ${ox + s},${oy + s}`} fill="none" className={REF} />
            {Array.from({ length: 22 }, (_, i) => {
              const t = (i + 0.5) / 22 + jitter(i, 9) * 0.03;
              const v = Math.min(0.97, Math.max(0.03, f(t, i)));
              return <circle key={i} cx={ox + t * s} cy={oy + s - v * s} r={3} className={MARK_FILL} />;
            })}
            <text x={p * cw + cw / 2} y={oy + s + 20} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{name}</text>
            <text x={p * cw + cw / 2} y={oy + s + 36} textAnchor="middle" className={TEXT} fontSize={11}>{hint}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── PDCA with the improvement storyboard ─────────────────────────────────
const PDCA_Q: [string, string[], number][] = [
  // label, storyboard steps, quadrant start angle (degrees, clockwise from 12 o'clock)
  ['Plan', ['1  Choose the problem', '2  Map the current process', '3  Find the root causes', '4  Plan a fix and a measure'], 0],
  ['Do', ['5  Try it, small scale first'], 90],
  ['Check', ['6  Compare the results', 'with the plan'], 180],
  ['Act', ['7  Standardise it,', 'or go round again'], 270],
];
const Pdca = () => {
  const cx = W / 2, cy = 125, r = 78;
  const pt = (deg: number, rad = r) => [cx + rad * Math.sin((deg * Math.PI) / 180), cy - rad * Math.cos((deg * Math.PI) / 180)] as const;
  const opacity = [0.1, 0.18, 0.26, 0.34];
  return (
    <Figure id="pdca" label="Plan-Do-Check-Act cycle with the seven storyboard steps" viewBox={`0 0 ${W} 250`}
      caption="The PDCA cycle with the seven steps of an improvement storyboard placed in it. Most of the work, four of the seven steps, is in Plan, and step 7 either locks the gain in or starts the next turn.">
      {PDCA_Q.map(([label, steps, a], i) => {
        const [x1, y1] = pt(a), [x2, y2] = pt(a + 90), [lx, ly] = pt(a + 45, r * 0.55);
        const right = a < 180;
        const tx = right ? cx + r + 18 : cx - r - 18;
        const ty0 = a === 0 || a === 270 ? cy - r + 10 : cy + 30;
        return (
          <g key={label}>
            <path d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2} Z`} className={`${MARK_FILL} ${SURFACE_STROKE}`} fillOpacity={opacity[i]} strokeWidth={3} />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className={TEXT_STRONG} fontSize={15} fontWeight={700}>{label}</text>
            {steps.map((s, j) => <text key={s} x={tx} y={ty0 + j * 18} textAnchor={right ? 'start' : 'end'} className={/^\d/.test(s) ? TEXT_STRONG : TEXT} fontSize={12}>{s}</text>)}
          </g>
        );
      })}
      <Arrow id="pdca-arrow" strong />
      <path d={`M${pt(-20, r + 10).join(',')} A${r + 10},${r + 10} 0 0 1 ${pt(20, r + 10).join(',')}`} fill="none" className={MARK_STROKE} strokeWidth={2} markerEnd="url(#pdca-arrow)" />
    </Figure>
  );
};

// ── Team charter ──────────────────────────────────────────────────────────
const CHARTER: [string, string][] = [
  ['Purpose', 'Cut the median CI time on the main repo from 24 to under 10 minutes by the end of Q3.'],
  ['Scope', 'In: the main repo’s pipeline and test suite. Out: other repos, the release process.'],
  ['Customers', 'Product engineers (first), the platform team, release managers.'],
  ['Measures of progress', 'Weekly median and 90th-percentile CI time; flaky-test count; developer survey at the end.'],
  ['Members and roles', 'Sponsor: head of engineering. Lead: platform engineer. Three engineers from product teams. Facilitator rotates.'],
  ['Ground rules', 'Decide with data where we have it; disagree in the room; cameras optional; notes in the team channel within a day.'],
  ['Checkpoints', 'Plan reviewed with the sponsor in week 2; demo in week 6; close-out and hand-over in week 12.'],
];
const TeamCharter = () => (
  <Figure id="team-charter" label="An example team charter" svg={false}
    caption="Illustrative one-page charter for a short improvement team. Writing it takes an hour and saves weeks of people working on slightly different problems.">
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[11rem_1fr] text-sm">
      {CHARTER.map(([k, v]) => (
        <React.Fragment key={k}>
          <dt className="font-semibold text-slate-800 dark:text-slate-100">{k}</dt>
          <dd className="text-slate-600 dark:text-slate-300 sm:border-l sm:border-slate-200 sm:dark:border-slate-700 sm:pl-4">{v}</dd>
        </React.Fragment>
      ))}
    </dl>
  </Figure>
);

// ── Team lifecycle ────────────────────────────────────────────────────────
const LIFECYCLE: [string, string, string[]][] = [
  ['Start', 'Get clear before getting busy', ['Agree the purpose, scope and charter', 'Pick members for skills, not availability', 'Name the customers and what they need', 'Agree how progress will be measured']],
  ['Sustain', 'Keep the energy on the purpose', ['Use one agreed improvement method', 'Keep roles and ground rules visible', 'Review progress at fixed checkpoints', 'Deal with conflict early and in the room']],
  ['Close', 'Finish on purpose, not by fading', ['Hand over to the people who will own it', 'Measure results against the charter', 'Write down and share what you learned', 'Celebrate, then disband']],
];
const TeamLifecycle = () => (
  <Figure id="team-lifecycle" label="The three phases of a team's life" svg={false}
    caption="A checklist for each phase of a project team's life. Most teams that fizzle out skipped something in Start; most that drag on never planned their Close.">
    <ol className="grid gap-4 sm:grid-cols-3">
      {LIFECYCLE.map(([phase, line, items], i) => (
        <li key={phase} className="relative rounded-lg border border-slate-200 dark:border-slate-700 p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-secondary">{`Phase ${i + 1}`}</p>
          <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100">{phase}</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">{line}</p>
          <ul className="mt-3 list-disc pl-4 space-y-1 text-sm text-slate-600 dark:text-slate-300">
            {items.map(it => <li key={it}>{it}</li>)}
          </ul>
          {i < LIFECYCLE.length - 1 && <span aria-hidden="true" className="hidden sm:block absolute -right-3.5 top-1/2 -translate-y-1/2 text-xl text-slate-400">→</span>}
        </li>
      ))}
    </ol>
  </Figure>
);

// ── Control chart zones and signals ──────────────────────────────────────
const SIGNALS = [
  'One point outside a control limit',
  'Two of three points in a row in zone A or beyond, on the same side',
  'Four of five points in a row in zone B or beyond, on the same side',
  'Nine points in a row on the same side of the centre line',
  'Six points in a row all rising or all falling',
  'Fourteen points in a row alternating up and down',
  'Fifteen points in a row inside zone C, either side (suspiciously calm)',
];
const ControlZones = () => {
  const x0 = 34, x1 = 220, cy = 110, z = 25;
  const bands: [number, string][] = [[-3, 'A'], [-2, 'B'], [-1, 'C'], [0, 'C'], [1, 'B'], [2, 'A']];
  return (
    <Figure id="control-zones" label="Control chart zones and the signals of a special cause" svg={false}
      caption="Ready reckoner: split the space between the centre line and each control limit into three equal zones (one standard deviation each). Any of these patterns says something has changed: find out what before you adjust the process. Nothing else is a signal, however tempting.">
      <div className="grid gap-4 sm:grid-cols-[minmax(0,15rem)_1fr] items-center">
        <svg viewBox="0 0 280 220" role="img" aria-label="Zones A, B and C either side of the centre line" className="w-full h-auto text-[12px]">
          {bands.map(([k, zone]) => (
            <g key={k}>
              <rect x={x0} y={cy + k * z} width={x1 - x0} height={z} className={zone === 'A' ? TINT : 'fill-transparent'} />
              <text x={(x0 + x1) / 2} y={cy + k * z + z / 2} dy="0.32em" textAnchor="middle" className={TEXT_STRONG} fontWeight={600}>{`Zone ${zone}`}</text>
            </g>
          ))}
          {[-3, -2, -1, 1, 2, 3].map(k => <line key={k} x1={x0} x2={x1} y1={cy + k * z} y2={cy + k * z} className={Math.abs(k) === 3 ? REF : GRID} strokeWidth={Math.abs(k) === 3 ? 1.5 : 1} strokeDasharray={Math.abs(k) === 3 ? '6 4' : undefined} />)}
          <line x1={x0} x2={x1} y1={cy} y2={cy} className={REF} strokeWidth={1.5} />
          {[[-3, 'UCL'], [0, 'Centre'], [3, 'LCL']].map(([k, t]) => <text key={t as string} x={x1 + 6} y={cy + (k as number) * z} dy="0.32em" className={TEXT} fontSize={11}>{t}</text>)}
          {[[-2, '+2σ'], [-1, '+1σ'], [1, '−1σ'], [2, '−2σ']].map(([k, t]) => <text key={t as string} x={x0 - 4} y={cy + (k as number) * z} dy="0.32em" textAnchor="end" className={TEXT} fontSize={10}>{t}</text>)}
        </svg>
        <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
          {SIGNALS.map(t => <li key={t}>{t}</li>)}
        </ol>
      </div>
    </Figure>
  );
};

// ── Deployment (swimlane) flowchart ──────────────────────────────────────
const DeploymentFlowchart = () => {
  const lanes = ['Author', 'Reviewer', 'CI'], laneH = 70, top = 10, lx = 88;
  const ly = (i: number) => top + i * laneH + laneH / 2;
  const col = (i: number) => lx + 6 + 94 * i + 47;
  const bw = 84, bh = 36;
  const box = (c: number, l: number, lines: string[], key_?: boolean) => <Box x={col(c) - bw / 2} y={ly(l) - bh / 2} w={bw} h={bh} lines={lines} key_={key_} />;
  const path = (pts: [number, number][], k: string) => <polyline key={k} points={pts.map(p => p.join(',')).join(' ')} fill="none" className={LINE} strokeWidth={1.5} markerEnd="url(#df-arrow)" />;
  const lbl = (x: number, y: number, t: string) => <text x={x} y={y} className={TEXT} fontSize={11} fontWeight={600}>{t}</text>;
  return (
    <Figure id="deployment-flowchart" label="Deployment flowchart of a pull request across author, reviewer and CI" viewBox={`0 0 ${W} ${top * 2 + lanes.length * laneH}`}
      caption="Illustrative deployment (swimlane) flowchart: the same kind of process with one lane per role, so every hand-off is an arrow that crosses a lane. Hand-offs are where work waits, so count them.">
      <Arrow id="df-arrow" />
      {lanes.map((l, i) => (
        <g key={l}>
          <rect x={4} y={top + i * laneH} width={W - 8} height={laneH} className={i % 2 ? 'fill-slate-50 dark:fill-slate-900/60' : 'fill-transparent'} />
          <line x1={4} x2={W - 4} y1={top + i * laneH} y2={top + i * laneH} className={GRID} />
          <text x={12} y={ly(i)} dy="0.32em" className={TEXT_STRONG} fontWeight={600}>{l}</text>
        </g>
      ))}
      <line x1={4} x2={W - 4} y1={top + lanes.length * laneH} y2={top + lanes.length * laneH} className={GRID} />
      <line x1={lx} x2={lx} y1={top} y2={top + lanes.length * laneH} className={GRID} />
      {path([[col(0) + bw / 2, ly(0)], [col(1), ly(0)], [col(1), ly(2) - bh / 2 - 2]], 'a')}
      {path([[col(1) + bw / 2, ly(2)], [col(2), ly(2)], [col(2), ly(1) + bh / 2 + 2]], 'b')}
      {path([[col(2) + bw / 2, ly(1)], [col(3) - 44, ly(1)]], 'c')}
      {path([[col(3) + 42, ly(1)], [col(4), ly(1)], [col(4), ly(2) - bh / 2 - 2]], 'd')}{lbl(col(3) + 46, ly(1) - 6, 'Yes')}
      {path([[col(3), ly(1) - 24], [col(3), ly(0) + bh / 2 + 2]], 'e')}{lbl(col(3) + 6, ly(0) + bh / 2 + 14, 'No')}
      {path([[col(3) - bw / 2, ly(0)], [col(2), ly(0)], [col(2), ly(1) - bh / 2 - 2]], 'f')}
      {box(0, 0, ['Open PR'], true)}
      {box(1, 2, ['Run checks'])}
      {box(2, 1, ['Review'])}
      <path d={`M${col(3)},${ly(1) - 24} L${col(3) + 42},${ly(1)} L${col(3)},${ly(1) + 24} L${col(3) - 42},${ly(1)} Z`} className={BOX} />
      <Lines x={col(3)} y={ly(1)} lines={['Approve?']} />
      {box(3, 0, ['Address', 'comments'])}
      {box(4, 2, ['Merge and', 'deploy'], true)}
    </Figure>
  );
};

// ── Pareto before and after ──────────────────────────────────────────────
const PARETO_BA: [string, number, number][] = [
  ['Password reset', 112, 18], ['SSO error', 86, 80], ['Billing', 41, 44], ['Slow dashboard', 28, 25], ['Other', 33, 30],
];
const ParetoBeforeAfter = () => {
  const lw = 112, pw = 190, gap = 24, rowH = 26, top = 30, max = 120;
  const panels: [string, number][] = [['Before', 1], ['After self-service reset', 2]];
  const h = top + PARETO_BA.length * rowH + 8;
  return (
    <Figure id="pareto-before-after" label="Pareto chart before and after a fix, on the same scale" viewBox={`0 0 ${W} ${h}`}
      caption={`Illustrative before-and-after Pareto: the same categories in the same order and on the same scale, one month either side of shipping self-service password reset. Tickets fell from ${PARETO_BA.reduce((a, r) => a + r[1], 0)} to ${PARETO_BA.reduce((a, r) => a + r[2], 0)}, and SSO errors are now the biggest bar: the next target.`}>
      {panels.map(([title, k], pi) => {
        const ox = lw + pi * (pw + gap);
        return (
          <g key={title}>
            <text x={ox} y={14} className={TEXT_STRONG} fontWeight={600}>{`${title} (${PARETO_BA.reduce((a, r) => a + (r[k] as number), 0)})`}</text>
            <line x1={ox} x2={ox} y1={top - 4} y2={top + PARETO_BA.length * rowH} className={REF} />
            {PARETO_BA.map((r, i) => {
              const v = r[k] as number, y = top + i * rowH, w = (v / max) * (pw - 34);
              return (
                <g key={r[0]}>
                  <title>{`${r[0]}, ${title.toLowerCase()}: ${v}`}</title>
                  <rect x={ox} y={y + 3} width={w} height={rowH - 8} rx={3} className={MARK_FILL} />
                  <text x={ox + w + 5} y={y + rowH / 2} dy="0.1em" className={TEXT} fontSize={11}>{v}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      {PARETO_BA.map((r, i) => <text key={r[0]} x={lw - 8} y={top + i * rowH + rowH / 2} dy="0.1em" textAnchor="end" className={TEXT_STRONG} fontSize={12}>{r[0]}</text>)}
    </Figure>
  );
};

// ── Stratification ───────────────────────────────────────────────────────
const TEAM_A = [20, 24, 28, 32, 36, 40], TEAM_B = [40, 36, 32, 28, 24, 20];
const Stratification = () => {
  const pw = 230, ph = 120, oy = 28, months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const panel = (ox: number, title: string, series: [string, number[], boolean][]) => {
    const x = (i: number) => ox + 10 + (i * (pw - 60)) / 5, y = (v: number) => oy + ph - (v / 50) * ph;
    return (
      <g>
        <text x={ox} y={14} className={TEXT_STRONG} fontWeight={600}>{title}</text>
        {[0, 25, 50].map(t => <line key={t} x1={ox} x2={ox + pw - 46} y1={y(t)} y2={y(t)} className={GRID} />)}
        {months.map((m, i) => <text key={m} x={x(i)} y={oy + ph + 16} textAnchor="middle" className={TEXT} fontSize={10}>{m}</text>)}
        {series.map(([name, d, strong]) => (
          <g key={name}>
            <polyline points={d.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" className={strong ? MARK_STROKE : 'stroke-slate-400 dark:stroke-slate-500'} strokeWidth={2} />
            {d.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={3.5} className={`${strong ? MARK_FILL : 'fill-slate-400 dark:fill-slate-500'} ${SURFACE_STROKE}`} strokeWidth={1.5}><title>{`${name}, ${months[i]}: ${v}`}</title></circle>)}
            <text x={x(5) + 8} y={y(d[5])} dy="0.32em" className={TEXT_STRONG} fontSize={11}>{name}</text>
          </g>
        ))}
      </g>
    );
  };
  return (
    <Figure id="stratification" label="The same data combined and split by team" viewBox={`0 0 ${W} ${oy + 120 + 24}`}
      caption="Illustrative stratification: escaped defects per month. Combined, the line is flat and looks like nothing is happening. Split by team, one team is getting steadily worse and the other steadily better. Record where each data point came from so you can split it later.">
      {panel(0, 'All teams combined', [['Both', TEAM_A.map((a, i) => (a + TEAM_B[i]) / 2), true]])}
      {panel(W / 2 + 10, 'Split by team', [['Team A', TEAM_A, true], ['Team B', TEAM_B, false]])}
    </Figure>
  );
};

// ── Matrix shapes ────────────────────────────────────────────────────────
const MatrixShapes = () => {
  const cell = 14, n = 4, strip = 14;
  // A grid of n×n cells with its top-left corner at (x, y).
  const grid = (x: number, y: number, k: string) => (
    <g key={k}>
      <rect x={x} y={y} width={cell * n} height={cell * n} className={BOX} />
      {Array.from({ length: n - 1 }, (_, i) => <g key={i}>
        <line x1={x + cell * (i + 1)} x2={x + cell * (i + 1)} y1={y} y2={y + cell * n} className={GRID} />
        <line x1={x} x2={x + cell * n} y1={y + cell * (i + 1)} y2={y + cell * (i + 1)} className={GRID} />
      </g>)}
    </g>
  );
  const strip_ = (x: number, y: number, w: number, h: number, label: string) => (
    <g key={label + x + y}><rect x={x} y={y} width={w} height={h} className={TINT} /><text x={x + w / 2} y={y + h / 2} dy="0.32em" textAnchor="middle" className={TEXT_STRONG} fontSize={10} fontWeight={700}>{label}</text></g>
  );
  const S = cell * n, cw = W / 3;
  const panels: [string, string, (ox: number, oy: number) => React.ReactNode][] = [
    ['L-shaped', 'Two sets: A against B', (ox, oy) => <>{strip_(ox + strip, oy, S, strip, 'B')}{strip_(ox, oy + strip, strip, S, 'A')}{grid(ox + strip, oy + strip, 'l')}</>],
    ['T-shaped', 'B and C each against A', (ox, oy) => <>{grid(ox + strip, oy, 't1')}{strip_(ox + strip, oy + S, S, strip, 'A')}{grid(ox + strip, oy + S + strip, 't2')}{strip_(ox, oy, strip, S, 'B')}{strip_(ox, oy + S + strip, strip, S, 'C')}</>],
    ['X-shaped', 'Four sets, each against two', (ox, oy) => <>{grid(ox, oy, 'x1')}{grid(ox + S + strip, oy, 'x2')}{grid(ox, oy + S + strip, 'x3')}{grid(ox + S + strip, oy + S + strip, 'x4')}{strip_(ox, oy + S, S, strip, 'A')}{strip_(ox + S + strip, oy + S, S, strip, 'C')}{strip_(ox + S, oy, strip, S, 'B')}{strip_(ox + S, oy + S + strip, strip, S, 'D')}</>],
  ];
  const tallest = S * 2 + strip;
  return (
    <Figure id="matrix-shapes" label="L, T and X-shaped matrix layouts" viewBox={`0 0 ${W} ${tallest + 54}`}
      caption="Ready reckoner for matrix shapes. Start with an L (most matrices are one); use a T when two lists share a third, and an X only when four lists really do interlock. A Y-shaped matrix compares three sets with each other, and a C-shaped one all three at once in three dimensions; both are rare.">
      {panels.map(([name, hint, draw], i) => {
        const w = name === 'X-shaped' ? S * 2 + strip : S + strip;
        const ox = i * cw + (cw - w) / 2, oy = (tallest - (name === 'L-shaped' ? S + strip : tallest)) / 2 + 4;
        return (
          <g key={name}>
            {draw(ox, oy)}
            <text x={i * cw + cw / 2} y={tallest + 26} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{name}</text>
            <text x={i * cw + cw / 2} y={tallest + 42} textAnchor="middle" className={TEXT} fontSize={11}>{hint}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Capability cases ─────────────────────────────────────────────────────
const CapabilityCases = () => {
  const cw = W / 3, lslX = 40, uslX = 146, spec = uslX - lslX, base = 110;
  const cases: [string, string, number, number][] = [
    // title, verdict, Cp, Cpk
    ['Capable and centred', 'Cp 1.7 · Cpk 1.7', 1.7, 1.7],
    ['Tight but off-centre', 'Cp 1.7 · Cpk 0.6: re-centre it', 1.7, 0.6],
    ['Too much variation', 'Cp 0.7 · Cpk 0.7: reduce spread', 0.7, 0.7],
  ];
  return (
    <Figure id="capability-cases" label="Three capability cases against the same specification limits" viewBox={`0 0 ${W} 160`}
      caption="Ready reckoner for capability. Cp compares the width of the spec with the width of the process (six standard deviations); Cpk also accounts for where the process sits. When Cp is good but Cpk is poor, move the average; when both are poor, reduce the variation.">
      {cases.map(([title, verdict, cp, cpk], i) => {
        const ox = i * cw + (cw - 186) / 2;
        const sd = spec / (6 * cp), mean = lslX + spec - 3 * sd * cpk;
        const peak = 70 * (spec / (6 * 1.7)) / sd;
        const xs = Array.from({ length: 61 }, (_, k) => mean - 4 * sd + (8 * sd * k) / 60).filter(x => x >= 4 && x <= 182);
        const d = xs.map((x, k) => `${k ? 'L' : 'M'}${ox + x},${base - peak * Math.exp(-0.5 * ((x - mean) / sd) ** 2)}`).join(' ');
        return (
          <g key={title}>
            <title>{`${title}: ${verdict}`}</title>
            <path d={`${d} L${ox + xs[xs.length - 1]},${base} L${ox + xs[0]},${base} Z`} className={MARK_FILL} fillOpacity={0.25} />
            <path d={d} fill="none" className={MARK_STROKE} strokeWidth={2} />
            <line x1={ox + 4} x2={ox + 182} y1={base} y2={base} className={REF} />
            {[[lslX, 'LSL'], [uslX, 'USL']].map(([x, t]) => <g key={t as string}><line x1={ox + (x as number)} x2={ox + (x as number)} y1={20} y2={base} className={REF} strokeDasharray="4 3" strokeWidth={1.5} /><text x={ox + (x as number)} y={14} textAnchor="middle" className={TEXT} fontSize={10}>{t}</text></g>)}
            <text x={i * cw + cw / 2} y={base + 20} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>{title}</text>
            <text x={i * cw + cw / 2} y={base + 36} textAnchor="middle" className={TEXT} fontSize={11}>{verdict}</text>
          </g>
        );
      })}
    </Figure>
  );
};

// ── Inputs, process, outputs ─────────────────────────────────────────────
const ProcessModel = () => {
  const inputs = ['People', 'Code', 'Tools', 'Standards', 'Environments'];
  const iy = (i: number) => 34 + i * 26;
  const midY = iy(2);
  const box = (x: number, w: number, lines: string[], key_?: boolean) => <Box x={x} y={midY - 22} w={w} h={44} lines={lines} key_={key_} />;
  const arrow = (x1: number, x2: number, k: string) => <line key={k} x1={x1} x2={x2 - 3} y1={midY} y2={midY} className={LINE} strokeWidth={1.5} markerEnd="url(#pm-arrow)" />;
  return (
    <Figure id="process-model" label="A process as inputs, value-adding steps and outputs" viewBox={`0 0 ${W} 170`}
      caption="What a process is: inputs go into a step that adds value, its output becomes the input to the next step, and the chain ends in the result the customer wanted. A flowchart draws the steps in between; improvement means changing the inputs or the steps, not just inspecting the output.">
      <Arrow id="pm-arrow" />
      {[[48, 'Inputs'], [175, 'Value-adding step'], [315, 'Output, next input'], [495, 'Final output']].map(([x, t]) => <text key={t as string} x={x as number} y={14} textAnchor="middle" className={TEXT} fontSize={11} fontWeight={600}>{t}</text>)}
      {inputs.map((t, i) => (
        <g key={t}>
          <text x={82} y={iy(i)} dy="0.32em" textAnchor="end" className={TEXT_STRONG} fontSize={11}>{t}</text>
          <line x1={88} y1={iy(i)} x2={122} y2={midY + (i - 2) * 6} className={LINE} strokeWidth={1.25} markerEnd="url(#pm-arrow)" />
        </g>
      ))}
      {box(125, 100, ['Build and test'])}
      {arrow(225, 265, 'a1')}
      {box(265, 100, ['Release', 'candidate'])}
      {arrow(365, 385, 'a2')}
      <text x={398} y={midY} dy="0.32em" textAnchor="middle" className={TEXT_STRONG} fontWeight={700}>…</text>
      {arrow(410, 435, 'a3')}
      {box(435, 120, ['Feature in', "users' hands"], true)}
    </Figure>
  );
};

// ── Defect-location check sheet ──────────────────────────────────────────
// Where each bug report on a checkout page pointed: x, y on a 300 × 210 wireframe.
const DEFECT_MARKS: [number, number][] = [
  [208, 172], [216, 168], [222, 175], [204, 166], [214, 178], [226, 170], [210, 160], [219, 163], [230, 176],
  [96, 104], [104, 110], [112, 101], [88, 108], [100, 98], [118, 107],
  [250, 30], [40, 140],
];
const DefectLocation = () => {
  const ox = 20, oy = 12;
  const mark = (x: number, y: number, k: number) => (
    <g key={k}><path d={`M${ox + x - 4},${oy + y - 4} L${ox + x + 4},${oy + y + 4} M${ox + x + 4},${oy + y - 4} L${ox + x - 4},${oy + y + 4}`} className={MARK_STROKE} strokeWidth={2} strokeLinecap="round" /></g>
  );
  const field = (x: number, y: number, w: number, label: string) => (
    <g key={label}><text x={ox + x} y={oy + y - 4} className={TEXT} fontSize={9}>{label}</text><rect x={ox + x} y={oy + y} width={w} height={18} rx={3} className={BOX} /></g>
  );
  return (
    <Figure id="defect-location" label="Defect-location check sheet on a checkout page wireframe" viewBox={`0 0 ${W} 240`}
      caption="Illustrative defect-location check sheet: instead of a tally, each bug report is marked where it happened on a picture of the thing. Here a month of checkout bugs clusters around the Pay button and the address field, which a list of tickets would never have shown.">
      <rect x={ox} y={oy} width={300} height={210} rx={8} className={BOX} />
      <line x1={ox} x2={ox + 300} y1={oy + 22} y2={oy + 22} className={GRID} />
      {[0, 1, 2].map(i => <circle key={i} cx={ox + 12 + i * 10} cy={oy + 11} r={3} className="fill-slate-300 dark:fill-slate-600" />)}
      <text x={ox + 150} y={oy + 46} textAnchor="middle" className={TEXT_STRONG} fontSize={12} fontWeight={600}>Checkout</text>
      {field(30, 70, 240, 'Name')}
      {field(30, 100, 240, 'Address')}
      {field(30, 130, 110, 'Card number')}
      {field(160, 130, 110, 'Expiry')}
      <rect x={ox + 180} y={oy + 158} width={90} height={26} rx={5} className={TINT} />
      {DEFECT_MARKS.map(([x, y], k) => mark(x, y, k))}
      <text x={ox + 255} y={oy + 171} dy="0.32em" textAnchor="middle" className={`${TEXT_STRONG} ${SURFACE_STROKE}`} strokeWidth={3} paintOrder="stroke" fontSize={11} fontWeight={600}>Pay</text>
      <g transform="translate(350 40)">
        <path d="M0,0 L8,8 M8,0 L0,8" className={MARK_STROKE} strokeWidth={2} strokeLinecap="round" />
        <text x={16} y={4} dy="0.32em" className={TEXT} fontSize={11}>One bug report,
          <tspan x={16} dy={14}>marked where it happened</tspan></text>
        {[['Pay button', 9], ['Address field', 6], ['Elsewhere', 2]].map(([t, n], i) => (
          <g key={t as string} transform={`translate(0 ${40 + i * 24})`}>
            <text x={0} y={0} className={TEXT_STRONG} fontSize={12}>{t}</text>
            <text x={180} y={0} textAnchor="end" className={TEXT_STRONG} fontSize={12} fontWeight={700}>{n}</text>
          </g>
        ))}
        <line x1={0} x2={180} y1={102} y2={102} className={GRID} />
        <text x={0} y={120} className={TEXT} fontSize={11}>Project: checkout bugs · June</text>
      </g>
    </Figure>
  );
};

// ── Stem-and-leaf plot ───────────────────────────────────────────────────
const BUILD_TIMES = [3.8, 4.2, 4.5, 4.8, 5.0, 5.1, 5.3, 5.4, 5.6, 5.7, 5.9, 6.0, 6.0, 6.2, 6.3, 6.3, 6.5, 6.6, 6.6, 6.8, 6.9, 7.1, 7.2, 7.4, 7.4, 7.5, 7.7, 7.8, 8.0, 8.3, 8.6, 9.1];
const StemLeaf = () => {
  const sorted = [...BUILD_TIMES].sort((a, b) => a - b);
  const n = sorted.length;
  const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  const stems = [...new Set(sorted.map(v => Math.floor(v)))];
  return (
    <Figure id="stem-leaf" label="Stem-and-leaf plot of build times" svg={false}
      caption={`Illustrative stem-and-leaf plot of ${n} build times in minutes: the stem is the whole minute and each leaf is one build's tenths. It has a histogram's shape turned on its side, but keeps every value, so you can read off the minimum (${sorted[0]}), maximum (${sorted[n - 1]}) and median (${median.toFixed(2).replace(/0$/, '')}) directly.`}>
      <div className="overflow-x-auto">
        <table className="font-mono text-sm text-slate-700 dark:text-slate-200">
          <caption className="text-left font-sans text-xs text-slate-500 dark:text-slate-400 pb-2">Minutes | tenths (6 | 3 = 6.3)</caption>
          <thead className="sr-only"><tr><th scope="col">Stem (minutes)</th><th scope="col">Leaves (tenths)</th></tr></thead>
          <tbody>
            {stems.map(st => {
              const leaves = sorted.filter(v => Math.floor(v) === st).map(v => Math.round((v - st) * 10));
              return (
                <tr key={st}>
                  <th scope="row" className="pr-3 text-right font-semibold border-r-2 border-slate-400 dark:border-slate-500">{st}</th>
                  <td className="pl-3 tracking-[0.35em]">{leaves.join(' ')}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Figure>
  );
};

// ── Interrelationship digraph as a matrix ────────────────────────────────
const ID_SHORT = ['No test environments', 'Flaky tests', 'Review queues', 'Big batches', 'Slow releases'];
const DigraphMatrix = () => {
  const outs = ID_SHORT.map((_, i) => ID_EDGES.filter(([a]) => a === i).length);
  const ins = ID_SHORT.map((_, i) => ID_EDGES.filter(([, b]) => b === i).length);
  const cell = 'px-2 py-2 border border-slate-200 dark:border-slate-700 text-center';
  return (
    <Figure id="digraph-matrix" label="Interrelationship digraph in matrix format" svg={false}
      caption="The same five issues as the digraph above, in matrix format: useful once there are too many arrows to follow. Read across a row: → means the row issue drives the column issue, ← means it is driven by it. The row with the most outgoing arrows is the driver; the most incoming, the outcome. A fuller version also scores how strong each link is.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200 border-collapse">
          <thead><tr>
            <th scope="col" className="px-2 py-2 text-left text-xs text-slate-500 dark:text-slate-400">Row → column</th>
            {ID_SHORT.map(c => <th key={c} scope="col" className="px-2 py-2 text-xs">{c}</th>)}
            <th scope="col" className="px-2 py-2">Out</th><th scope="col" className="px-2 py-2">In</th>
          </tr></thead>
          <tbody>
            {ID_SHORT.map((r, i) => {
              const role = i === 0 ? 'driver' : i === ID_SHORT.length - 1 ? 'outcome' : '';
              return (
                <tr key={r}>
                  <th scope="row" className={`${cell.replace(' text-center', '')} text-left font-medium`}>{r}{role && <span className="ml-1 text-xs font-semibold text-primary dark:text-secondary">({role})</span>}</th>
                  {ID_SHORT.map((_, j) => {
                    if (i === j) return <td key={j} className={`${cell} bg-slate-200 dark:bg-slate-700`}><span className="sr-only">same issue</span></td>;
                    const out = ID_EDGES.some(([a, b]) => a === i && b === j), inn = ID_EDGES.some(([a, b]) => a === j && b === i);
                    return <td key={j} className={cell}>{out ? <><span aria-hidden="true">→</span><span className="sr-only">drives</span></> : inn ? <><span aria-hidden="true" className="text-slate-400">←</span><span className="sr-only">driven by</span></> : ''}</td>;
                  })}
                  <td className={`${cell} font-bold ${outs[i] === Math.max(...outs) ? 'text-primary dark:text-secondary' : ''}`}>{outs[i]}</td>
                  <td className={`${cell} font-bold ${ins[i] === Math.max(...ins) ? 'text-primary dark:text-secondary' : ''}`}>{ins[i]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Figure>
  );
};

// ── Improvement storyboard, worked through ───────────────────────────────
const STORY: [string, string, [string, string][]][] = [
  ['Choose the problem', 'CI time was the top complaint in the developer survey. A run chart showed the median creeping from 14 to 24 minutes over six months.', [['run-chart', 'Run chart'], ['pareto-chart', 'Pareto chart']]],
  ['Map the current process', 'The team drew the pipeline stage by stage and timed each one for a week.', [['flowchart', 'Flowchart']]],
  ['Find the root causes', 'A fishbone gave 14 candidate causes; a check sheet of 200 runs showed integration tests took 60% of the time and flaky retries another 15%.', [['fishbone-diagram', 'Fishbone'], ['check-sheet', 'Check sheet']]],
  ['Plan a fix and a measure', 'Three options were weighed against cost, time, risk and skills. Parallelising the tests and quarantining flaky ones won. Target: median under 10 minutes.', [['weighted-decision-matrix', 'Weighted decision matrix'], ['gantt-chart', 'Gantt chart']]],
  ['Try it, small scale first', 'Rolled out on one repo for two weeks, with daily times plotted.', [['run-chart', 'Run chart']]],
  ['Check the results', 'Median fell from 24 to 9 minutes. A new Pareto showed slow dependency installs were now the biggest remaining delay.', [['control-chart', 'Control chart'], ['pareto-chart', 'Pareto chart']]],
  ['Standardise, then go round again', 'The change went into the shared pipeline template, the flaky-test quarantine got an owner, and the next cycle took on dependency caching.', [['pdca', 'PDCA'], ['team-charter', 'Team charter']]],
];
const Storyboard = () => (
  <Figure id="storyboard" label="An improvement storyboard worked through for slow CI" svg={false}
    caption="Illustrative storyboard: one improvement project told step by step, with the tool used at each step. A storyboard on a wall, or a page like this, lets anyone see where the team is and why it decided what it did.">
    <ol className="space-y-3">
      {STORY.map(([step, what, tools], i) => (
        <li key={step} className="grid gap-x-4 gap-y-1 sm:grid-cols-[2rem_11rem_1fr_11rem] items-baseline border-t border-slate-200 dark:border-slate-700 pt-3 first:border-0 first:pt-0">
          <span className="text-lg font-bold text-primary dark:text-secondary">{i + 1}</span>
          <span className="font-semibold text-slate-800 dark:text-slate-100">{step}</span>
          <span className="text-sm text-slate-600 dark:text-slate-300">{what}</span>
          <span className="text-sm">{tools.map(([slug, label], k) => <React.Fragment key={slug}>{k > 0 && ', '}{toolLink(slug, label)}</React.Fragment>)}</span>
        </li>
      ))}
    </ol>
  </Figure>
);

// ── Responsibility matrix combined with a Gantt chart ────────────────────
const PEOPLE = ['Lead', 'Engineer A', 'Engineer B'];
const PLAN: [string, string[], number, number][] = [
  // task, role per person (P primary, C contributes, I informed, '' none), start week, end week
  ['Agree scope and target', ['P', 'C', 'C'], 1, 1],
  ['Parallelise the test suite', ['I', 'P', 'C'], 2, 4],
  ['Quarantine flaky tests', ['I', 'C', 'P'], 2, 3],
  ['Pilot on one repo', ['C', 'P', 'C'], 4, 5],
  ['Roll out to all repos', ['P', 'C', 'C'], 6, 7],
  ['Review results and close', ['P', 'I', 'I'], 8, 8],
];
const MatrixGantt = () => {
  const weeks = 8;
  const cell = 'px-2 py-2 border-t border-slate-200 dark:border-slate-700 text-center';
  return (
    <Figure id="matrix-gantt" label="Responsibility matrix combined with a Gantt chart" svg={false}
      caption="Illustrative plan that combines a responsibility matrix (who) with a Gantt chart (when) on one page. Each task has exactly one primary owner, and you can see at a glance that Engineer A is primary on two overlapping tasks in week 4.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200 border-collapse">
          <thead><tr>
            <th scope="col" className="px-2 py-2 text-left">Task</th>
            {PEOPLE.map(p => <th key={p} scope="col" className="px-2 py-2 text-xs">{p}</th>)}
            {Array.from({ length: weeks }, (_, w) => <th key={w} scope="col" className={`px-1 py-2 text-xs ${w === 0 ? 'border-l-2 border-slate-300 dark:border-slate-600' : ''}`}>{`W${w + 1}`}</th>)}
          </tr></thead>
          <tbody>
            {PLAN.map(([task, roles, s, e]) => (
              <tr key={task}>
                <th scope="row" className={`${cell.replace(' text-center', '')} text-left font-medium`}>{task}</th>
                {roles.map((r, i) => <td key={i} className={cell}>{r && <><span aria-hidden="true" className="text-lg text-primary dark:text-secondary">{SYMBOL_ROLE[r][0]}</span><span className="sr-only">{SYMBOL_ROLE[r][1]}</span></>}</td>)}
                {Array.from({ length: weeks }, (_, w) => {
                  const on = w + 1 >= s && w + 1 <= e;
                  return <td key={w} className={`border-t border-slate-200 dark:border-slate-700 p-0.5 ${w === 0 ? 'border-l-2 border-l-slate-300 dark:border-l-slate-600' : ''}`}>
                    {on ? <div className="h-5 rounded-sm bg-primary dark:bg-secondary"><span className="sr-only">{`week ${w + 1}`}</span></div> : null}
                  </td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400" aria-hidden="true">● Primary owner · ○ Contributes · △ Kept informed · bars show the weeks each task runs</p>
    </Figure>
  );
};
const SYMBOL_ROLE: Record<string, [string, string]> = { P: ['●', 'Primary owner'], C: ['○', 'Contributes'], I: ['△', 'Kept informed'] };

// ── Options scored against weighted criteria ─────────────────────────────
const OPTIONS: [string, number[]][] = [
  // scores 1 (poor) to 5 (good) against Cost, Time to deliver, Risk, Team skills
  ['Parallelise tests', [4, 4, 4, 3]],
  ['Rewrite the test suite', [2, 1, 3, 4]],
  ['Buy faster runners', [1, 5, 4, 5]],
];
const OptionsMatrix = () => {
  const rowTotals = PAIRS.map(r => r.reduce<number>((s, v) => s + (v ?? 0), 0));
  const grand = rowTotals.reduce((a, b) => a + b, 0);
  const weights = rowTotals.map(t => t / grand);
  const totals = OPTIONS.map(([, sc]) => sc.reduce((a, v, i) => a + v * weights[i], 0));
  const best = Math.max(...totals);
  const cell = 'px-3 py-2 border border-slate-200 dark:border-slate-700 text-center';
  return (
    <Figure id="options-matrix" label="Options scored against weighted criteria" svg={false}
      caption="Illustrative summary matrix: each option scored from 1 (poor) to 5 (good) on each criterion, multiplied by the criterion weights from the table above, and added up. Faster runners win on speed and skills but lose badly on cost; parallelising wins narrowly, which is a prompt to talk, not a verdict.">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-slate-700 dark:text-slate-200 border-collapse">
          <thead><tr>
            <th scope="col" className="px-3 py-2 text-left">Option</th>
            {CRITERIA.map((c, i) => <th key={c} scope="col" className="px-3 py-2">{c}<span className="block text-xs font-normal text-slate-500 dark:text-slate-400">{`× ${weights[i].toFixed(2)}`}</span></th>)}
            <th scope="col" className="px-3 py-2">Weighted total</th>
          </tr></thead>
          <tbody>
            {OPTIONS.map(([o, sc], k) => (
              <tr key={o} className={totals[k] === best ? 'bg-primary/5 dark:bg-secondary/10' : undefined}>
                <th scope="row" className={`${cell.replace(' text-center', '')} text-left font-medium`}>{o}</th>
                {sc.map((v, i) => <td key={i} className={cell}>{v}</td>)}
                <td className={`${cell} font-bold ${totals[k] === best ? 'text-primary dark:text-secondary' : ''}`}>{totals[k].toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Figure>
  );
};

/** Extra figures by library slug. A slug can have more than one; they render in order. */
export const DIAGRAMS: Record<string, React.FC[]> = {
  'fishbone-diagram': [Fishbone],
  'flowchart': [Flowchart, DeploymentFlowchart, ProcessModel],
  'check-sheet': [DefectLocation],
  'interrelationship-digraph': [DigraphMatrix],
  'gantt-chart': [MatrixGantt],
  'affinity-diagram': [AffinityDiagram],
  'tree-diagram': [TreeDiagram],
  'process-decision-program-chart': [ProcessDecisionProgramChart],
  'critical-path-method': [ActivityNetwork],
  'nominal-group-technique': [NominalGroup],
  'multivoting': [Multivoting],
  'weighted-decision-matrix': [CriteriaMatrix, OptionsMatrix],
  'attribute-vs-variable-data': [DataKinds, Stratification, ControlChartChooser],
  'control-chart': [ControlZones, ControlChartChooser],
  'common-cause-vs-special-cause-variation': [ControlZones],
  'pareto-chart': [ParetoBeforeAfter],
  'matrix-diagram': [MatrixShapes],
  'process-capability': [CapabilityCases],
  'histogram': [HistogramShapes, StemLeaf],
  'scatter-diagram': [ScatterPatterns],
  'pdca': [Pdca, Storyboard],
  'team-charter': [TeamCharter],
  'team-lifecycle': [TeamLifecycle],
};
