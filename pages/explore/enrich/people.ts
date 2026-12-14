/**
 * Ready-reckoner content for Leadership, Management, Psychology, Learning, Scientific,
 * Communication and Purpose models.
 * Examples are illustrative; any numbers in figures are made up to show the shape of the idea.
 */
import type { ModelDetail } from '../modelDetails';
import type { FigureSpec } from '../modelFigures';

const gauss = (x: number, mu: number, sd: number) => Math.exp(-0.5 * ((x - mu) / sd) ** 2);

// Forgetting curve with reviews: each review resets recall and slows the next decline.
const REVIEWS = [0, 0.12, 0.3, 0.6];
const recall = (x: number) => {
  let k = 0;
  while (k + 1 < REVIEWS.length && x >= REVIEWS[k + 1]) k++;
  const strength = 0.08 * 2.6 ** k;
  return 0.12 + 0.83 * Math.exp(-(x - REVIEWS[k]) / strength);
};

export const DETAILS: Record<string, Partial<ModelDetail>> = {
  // ── Psychology ────────────────────────────────────────────────────────
  'incentives': {
    benefits: [
      'Explains behaviour that seems irrational from the outside.',
      'Lets you predict how people will respond to a new target or rule.',
      'Points to fixes in the system rather than in people.',
    ],
    howTo: [
      'List what people are rewarded for: pay, promotion, praise, recognition, avoiding blame.',
      'Ask what behaviour each reward encourages, including the shortcuts.',
      'Compare that with the behaviour you actually want.',
      'Change the rewards to match the outcome, and pair any number with a check on quality.',
      'Watch for gaming in the first few weeks and adjust.',
    ],
    howToRead: [
      'People respond to what is rewarded, not to what is announced. If the two differ, the rewards win.',
    ],
    tips: [
      'Ask "what would I do if I only cared about this reward?"',
      'Non-financial incentives, such as recognition and autonomy, often matter more than money.',
    ],
  },
  'maslows-hierarchy-of-needs': {
    benefits: [
      'Explains why people disengage when basic needs at work aren’t met.',
      'Helps leaders fix the foundations before asking for more.',
      'A simple frame for one-to-ones and team health checks.',
    ],
    howTo: [
      'Check the lower levels first: fair pay, reasonable hours, job security.',
      'Then safety: psychological safety, predictable processes, blameless reviews.',
      'Then belonging: team identity, inclusion, good relationships.',
      'Then esteem: recognition, growth, autonomy.',
      'Then self-actualisation: meaningful work, mastery, purpose.',
    ],
    howToRead: [
      'Higher needs only motivate once lower ones are reasonably met. The order is a tendency, not a strict ladder.',
    ],
    tips: [
      'On-call burnout is a lower-level need. Fix it before talking about purpose.',
    ],
  },
  'paradox-of-choice': {
    benefits: [
      'Explains why more options can slow decisions and reduce satisfaction.',
      'Encourages good defaults and curated choices.',
      'Improves the design of internal platforms and products.',
    ],
    howTo: [
      'Count the options people face for a decision.',
      'Offer a sensible default and a short list of alternatives.',
      'Hide advanced options until they are needed.',
      'Review whether people actually use the extra choices.',
    ],
    howToRead: [
      'Satisfaction rises with the first few options, then falls as choice turns into effort and regret.',
    ],
    tips: [
      'A paved road with one recommended stack beats a menu of ten.',
    ],
  },
  'deliberate-practice': {
    benefits: [
      'Improves skills far faster than repetition alone.',
      'Targets weaknesses rather than comfortable strengths.',
      'Works for technical skills, writing and leadership.',
    ],
    howTo: [
      'Pick one specific skill to improve, just beyond what you can do now.',
      'Practise it in short, focused sessions.',
      'Get immediate feedback: tests, a mentor, a recording.',
      'Adjust and repeat, raising the difficulty as you improve.',
    ],
    howToRead: [
      'The loop only works with feedback. Practice without feedback just repeats your mistakes.',
    ],
    tips: [
      'Code katas, mock incidents and recorded presentations are good deliberate practice.',
    ],
  },
  'imposter-syndrome': {
    benefits: [
      'Naming it reduces its power.',
      'Helps leaders support capable people who doubt themselves.',
      'Encourages decisions based on evidence, not feelings.',
    ],
    howTo: [
      'Notice the thought: "I don’t belong here" or "I’ll be found out".',
      'Write down the evidence: what you have delivered, feedback you have received.',
      'Talk to peers; most will share similar feelings.',
      'Keep a "wins" file to read when doubt returns.',
    ],
    howToRead: [
      'The feeling is common among high performers. It reflects how much you notice what you don’t know, not how competent you are.',
    ],
    tips: [
      'Leaders: share your own moments of doubt. It gives others permission.',
    ],
  },
  'tiny-habits': {
    whenToUse: 'Building a new habit for yourself or a team, such as writing tests first, daily reviews or a weekly learning slot.',
    benefits: [
      'Makes new habits easy enough to stick.',
      'Doesn’t rely on willpower or motivation.',
      'Builds confidence through quick wins.',
    ],
    howTo: [
      'Pick the behaviour you want.',
      'Shrink it until it is almost too easy: "write one test", not "test everything".',
      'Anchor it to an existing routine: "after I pull main, I…"',
      'Celebrate immediately when you do it.',
      'Let it grow naturally once it is automatic.',
    ],
    howToRead: [
      'Behaviour happens above the action line, where motivation and ability are high enough for a prompt to work. Making it easier moves you above the line without needing more motivation.',
    ],
    tips: [
      'If a habit isn’t sticking, make it smaller, not harder.',
    ],
    watchOut: 'Tiny habits only help if they grow. Check after a few weeks that the behaviour has expanded.',
    related: ['deliberate-practice', 'kaizen', 'the-procrastination-equation'],
  },
  'the-procrastination-equation': {
    whenToUse: 'When you or your team keep putting off important work, such as documentation, migrations or difficult conversations.',
    benefits: [
      'Breaks procrastination into causes you can fix.',
      'Gives practical levers rather than "try harder".',
      'Works for individuals and teams.',
    ],
    howTo: [
      'Raise expectancy: break the task into steps you are sure you can do.',
      'Raise value: connect it to something you care about, or make it more interesting.',
      'Reduce impulsiveness: remove distractions, close chat, block time.',
      'Reduce delay: set near-term deadlines and rewards.',
    ],
    howToRead: [
      'Motivation = (expectancy × value) ÷ (impulsiveness × delay). Raise the top, lower the bottom.',
    ],
    tips: [
      'A first step under ten minutes raises expectancy more than anything else.',
    ],
    watchOut: 'Some tasks are avoided for good reason: they don’t matter. Check the value before forcing yourself.',
    related: ['tiny-habits', 'parkinsons-law', 'forcing-function'],
  },
  'manage-energy-not-time': {
    whenToUse: 'Planning your day or week, especially when long hours aren’t producing more.',
    benefits: [
      'Gets more done in the same time.',
      'Reduces burnout.',
      'Matches the hardest work to your best hours.',
    ],
    howTo: [
      'Notice when your energy and focus peak during the day.',
      'Schedule deep work in those peaks.',
      'Put meetings and admin in the troughs.',
      'Take short breaks between 90-minute blocks.',
      'Protect sleep, exercise and time off.',
    ],
    howToRead: [
      'Energy rises and falls in roughly 90-minute cycles. Working through the dips produces less and tires you more.',
    ],
    tips: [
      'Block your best two hours for focus work and decline meetings in them.',
    ],
    watchOut: 'Energy patterns differ between people. Don’t force one team schedule on everyone.',
    related: ['makers-vs-managers-schedule', 'first-things-first', 'deliberate-practice'],
  },

  // ── Scientific ────────────────────────────────────────────────────────
  'scientific-method': {
    benefits: [
      'Replaces opinion with evidence.',
      'Makes debugging and decisions faster and more reliable.',
      'Builds a team habit of testing assumptions.',
    ],
    howToRead: [
      'It is a loop: each test refines the next hypothesis. Disproving a hypothesis is progress.',
    ],
    tips: [
      'Write the hypothesis and expected result before running the test.',
    ],
  },
  'observer-effect': {
    benefits: [
      'Reminds you that measuring can change results.',
      'Improves the design of surveys, experiments and monitoring.',
      'Explains temporary improvements after attention.',
    ],
    howTo: [
      'Ask whether being measured might change behaviour.',
      'Use passive or anonymous measurement where possible.',
      'Measure for long enough that novelty wears off.',
      'Compare with a period without extra attention.',
    ],
    howToRead: [
      'Performance often rises while people know they are watched, then returns to normal. The rise isn’t the effect of the change.',
    ],
    tips: [
      'Judge a new process after a few months, not the first few weeks.',
    ],
  },
  'selection-bias': {
    benefits: [
      'Stops wrong conclusions from unrepresentative data.',
      'Improves surveys, experiments and incident analysis.',
      'Helps ask who is missing from the data.',
    ],
    howTo: [
      'Ask how the data was collected and who could be missing.',
      'Compare the sample with the whole population.',
      'Use random sampling where possible.',
      'Adjust conclusions for groups you couldn’t reach.',
    ],
    howToRead: [
      'Happy users answer surveys; unhappy ones often leave first. The respondents aren’t the whole user base.',
    ],
    tips: [
      'Always ask "who didn’t answer, and why?"',
    ],
  },
  'response-bias': {
    benefits: [
      'Makes surveys and feedback more trustworthy.',
      'Explains gaps between what people say and do.',
      'Improves engagement and retrospective data.',
    ],
    howTo: [
      'Use anonymous surveys for sensitive topics.',
      'Write neutral questions without leading wording.',
      'Combine survey answers with behaviour data.',
      'Look for patterns of agreement or extreme answers.',
    ],
    howToRead: [
      'The same question can give very different answers depending on who will see them.',
    ],
    tips: [
      'Ask about specific recent events, not general opinions.',
    ],
  },
  'proxy': {
    benefits: [
      'Lets you measure what is hard to measure directly.',
      'Makes progress visible.',
      'Helps choose metrics that track real outcomes.',
    ],
    howTo: [
      'State what you really want to know.',
      'Choose a proxy that moves with it.',
      'Check regularly that the proxy and the outcome still move together.',
      'Use several proxies to avoid gaming one.',
    ],
    howToRead: [
      'Each proxy captures part of the real thing, and can be gamed in its own way.',
    ],
    tips: [
      'Never make a proxy a target on its own; see Goodhart’s law.',
    ],
  },
  'false-positives-and-false-negatives': {
    benefits: [
      'Helps tune alerts, tests and checks.',
      'Makes the trade-off between noise and misses explicit.',
      'Improves decisions about thresholds.',
    ],
    howTo: [
      'For each alert or test, count false positives (noise) and false negatives (misses).',
      'Decide which error is more costly.',
      'Adjust thresholds towards the cheaper error.',
      'Review regularly as systems change.',
    ],
    howToRead: [
      'Reducing one kind of error usually increases the other. The right balance depends on which costs more.',
    ],
    tips: [
      'Track alert precision: the share of pages that needed action.',
    ],
  },
  'confidence-interval': {
    benefits: [
      'Communicates uncertainty honestly.',
      'Avoids false precision in estimates and metrics.',
      'Helps judge whether a change is real.',
    ],
    howTo: [
      'Give a range, not a point: "8 to 12 weeks", not "10 weeks".',
      'State the confidence level: "90% confident".',
      'Narrow the range as you learn more.',
      'Check later how often reality fell inside your ranges.',
    ],
    howToRead: [
      'If two intervals overlap a lot, the difference between them may not be real.',
    ],
    tips: [
      'Calibrate: if your 90% ranges only contain reality half the time, widen them.',
    ],
  },
  'controlled-experiment': {
    whenToUse: 'Testing whether a change really works: a new feature, an onboarding flow, a process change, an AI model.',
    benefits: [
      'Separates cause from coincidence.',
      'Gives clear evidence for decisions.',
      'Stops changes that look good but don’t help.',
    ],
    howTo: [
      'State the hypothesis and the metric you expect to move.',
      'Randomly split users or teams into a control and a variant group.',
      'Change one thing for the variant only.',
      'Run until you have enough data; decide the sample size in advance.',
      'Compare results and check that the difference is unlikely to be chance.',
    ],
    howToRead: [
      'The difference between control and variant is the effect, as long as the only difference between the groups is the change.',
    ],
    tips: [
      'Don’t stop the test the moment it looks good; early peeks mislead.',
    ],
    watchOut: 'Many small effects need large samples. A test with too few users will often show nothing, or a fluke.',
    related: ['randomisation-and-blinding', 'scientific-method', 'confidence-interval'],
  },
  'randomisation-and-blinding': {
    whenToUse: 'Designing experiments, pilots and evaluations, including AI model evaluations.',
    benefits: [
      'Removes selection bias from experiments.',
      'Stops expectations skewing results.',
      'Makes results credible to sceptics.',
    ],
    howTo: [
      'Assign people or items to groups at random, not by choice.',
      'Hide which group is which from participants where possible.',
      'Hide it from evaluators too: for example, blind AI output reviews.',
      'Reveal the groups only after the results are in.',
    ],
    howToRead: [
      'A volunteer pilot group differs from everyone else in ways you can’t see. Random assignment balances those differences out.',
    ],
    tips: [
      'For AI evaluations, mix model outputs and human outputs so reviewers can’t tell which is which.',
    ],
    watchOut: 'Perfect blinding is often impossible in workplaces. Do what you can and note the limits.',
    related: ['controlled-experiment', 'selection-bias', 'confirmation-bias'],
  },
  'replication': {
    whenToUse: 'Before acting on a surprising result: a performance gain, an experiment win, a productivity claim.',
    benefits: [
      'Separates real effects from flukes.',
      'Builds confidence before big decisions.',
      'Encourages reproducible environments and scripts.',
    ],
    howTo: [
      'Write down exactly how the result was produced.',
      'Run it again, ideally by someone else, in a fresh environment.',
      'Compare results; investigate differences.',
      'Only act on results that replicate.',
    ],
    howToRead: [
      'The first result is often the biggest. Later runs usually show a smaller, truer effect.',
    ],
    tips: [
      'Keep benchmarks and analysis scripts in version control so anyone can rerun them.',
    ],
    watchOut: 'Failing to replicate doesn’t always mean the first result was wrong; check whether conditions changed.',
    related: ['scientific-method', 'regression-to-the-mean', 'peer-review'],
  },
  'peer-review': {
    whenToUse: 'Code changes, architecture decisions, incident reports, research and important documents.',
    benefits: [
      'Catches errors before they reach production.',
      'Spreads knowledge across the team.',
      'Improves the quality of reasoning, not just the code.',
    ],
    howTo: [
      'Keep the change or document small enough to review well.',
      'State what you want the reviewer to focus on.',
      'Reviewers ask questions and suggest; authors decide and explain.',
      'Agree response times so reviews don’t become a bottleneck.',
    ],
    howToRead: [
      'Review is a conversation, not a gate. The aim is better work and shared understanding.',
    ],
    tips: [
      'Automate style and simple checks so humans focus on design and logic.',
    ],
    watchOut: 'Slow or nit-picking reviews become a bottleneck and discourage small changes.',
    related: ['replication', 'appreciate-the-art-of-thoughtful-disagreement', 'use-checklists'],
  },

  // ── Leadership ────────────────────────────────────────────────────────
  'radical-transparency': {
    benefits: [
      'Builds trust by removing hidden agendas.',
      'Speeds up decisions because information is available.',
      'Surfaces problems earlier.',
    ],
    howTo: [
      'Decide what will be shared by default: decisions, reasoning, metrics, mistakes.',
      'Share it in places everyone can see.',
      'Model it as a leader: explain your reasoning and admit mistakes.',
      'Protect what must stay private, such as personal data and some HR matters.',
    ],
    tips: [
      'Start with decision records: what was decided, why, and by whom.',
    ],
  },
  'idea-meritocracy': {
    benefits: [
      'Leads to better decisions than hierarchy alone.',
      'Engages people at every level.',
      'Makes reasoning visible and open to challenge.',
    ],
    howTo: [
      'Invite ideas from anyone, especially those closest to the work.',
      'Debate ideas openly on their merits.',
      'Weigh views by track record in the area, not by seniority.',
      'Make the decision and share the reasoning.',
    ],
    tips: [
      'Ask the most junior person to speak first.',
    ],
  },
  'believability-weighting': {
    benefits: [
      'Gives more weight to people who have done it before.',
      'Reduces the influence of rank and confidence.',
      'Leads to better decisions in specialist areas.',
    ],
    howTo: [
      'For a decision, ask who has done this successfully at least three times.',
      'Ask those people for their views and reasoning first.',
      'Weight their views more, but listen to everyone.',
      'Track decisions to improve the weights over time.',
    ],
    tips: [
      'Believability is per topic: a great architect may not be a great hiring manager.',
    ],
  },
  'pain-reflection-progress': {
    benefits: [
      'Turns mistakes into learning.',
      'Builds a habit of reflection.',
      'Reduces repeated mistakes.',
    ],
    howTo: [
      'When something hurts, such as a failure or criticism, notice it.',
      'Reflect: what happened, why, and what was your part?',
      'Write down the lesson and one change.',
      'Apply the change and check later if it helped.',
    ],
    tips: [
      'Keep a short log of painful moments and lessons; patterns appear over time.',
    ],
  },
  'trust': {
    benefits: [
      'Speeds up everything: decisions, reviews, delegation.',
      'Makes it safe to raise problems early.',
      'Reduces the need for process and checks.',
    ],
    howTo: [
      'Be competent: deliver what you promise.',
      'Be reliable: do it consistently.',
      'Be honest: share bad news early.',
      'Show care: act in others’ interests, not just your own.',
      'Repair quickly when trust is damaged.',
    ],
    howToRead: [
      'Trust needs all four parts. High skill with low care, or warmth with unreliable delivery, still feels untrustworthy.',
    ],
    tips: [
      'Small promises kept build trust faster than big ones made.',
    ],
  },
  'generalist-vs-specialist': {
    benefits: [
      'Helps balance teams.',
      'Guides career choices.',
      'Explains when each profile adds most value.',
    ],
    howTo: [
      'Look at the team’s work: varied and changing, or deep and stable?',
      'Varied work favours generalists; deep, specialised work favours specialists.',
      'Aim for T-shaped people: broad knowledge plus depth in one area.',
      'Rebalance as work changes.',
    ],
    tips: [
      'Pair generalists and specialists on hard problems.',
    ],
  },
  'high-context-vs-low-context-culture': {
    benefits: [
      'Reduces misunderstandings in global teams.',
      'Helps adapt communication to the audience.',
      'Improves written communication.',
    ],
    howTo: [
      'Notice how much meaning depends on context versus words.',
      'In mixed teams, default to low-context: write it down explicitly.',
      'Allow time for relationships, which matter more in high-context cultures.',
      'Check understanding rather than assuming it.',
    ],
    tips: [
      'Distributed teams work best with low-context, written defaults.',
    ],
  },
  'own-your-outcomes': {
    benefits: [
      'Builds trust and credibility.',
      'Speeds up learning from mistakes.',
      'Creates a culture of accountability.',
    ],
    howTo: [
      'When something goes wrong, start with your part.',
      'Focus on what you can change next time.',
      'Follow through on fixes.',
      'Share lessons openly.',
    ],
    tips: [
      'Ownership is not blame. Own outcomes without punishing yourself.',
    ],
  },
  'appreciate-the-art-of-thoughtful-disagreement': {
    benefits: [
      'Leads to better decisions.',
      'Keeps relationships intact through conflict.',
      'Surfaces risks and alternatives.',
    ],
    howTo: [
      'Seek to understand: ask questions before arguing.',
      'Restate their view until they agree you have it right.',
      'State your view and your reasoning.',
      'Say what would change your mind.',
      'Decide, and commit even if you disagreed.',
    ],
    tips: [
      'Disagree about ideas, not people.',
    ],
  },
  'meaningful-relationships-and-meaningful-work-are-mutually-reinforcing': {
    benefits: [
      'Increases engagement and retention.',
      'Improves collaboration.',
      'Makes hard work sustainable.',
    ],
    howTo: [
      'Connect the team’s work to its purpose and impact.',
      'Invest in relationships: one-to-ones, team time, recognition.',
      'Let good relationships and good work feed each other.',
    ],
    tips: [
      'Celebrate shared wins as a team.',
    ],
  },
  'evaluate-accurately-not-kindly': {
    benefits: [
      'Helps people grow faster.',
      'Builds trust through honesty.',
      'Leads to better decisions about roles and promotions.',
    ],
    howTo: [
      'Base feedback on specific evidence.',
      'Say clearly what is working and what isn’t.',
      'Deliver it with care and in private.',
      'Agree next steps.',
    ],
    tips: [
      'Accurate feedback can be kind; vague feedback rarely is.',
    ],
  },
  'think-like-an-owner': {
    benefits: [
      'Leads to better long-term decisions.',
      'Reduces waste and short-termism.',
      'Builds trust and autonomy.',
    ],
    howTo: [
      'Ask what you would do if it were your company and your money.',
      'Consider long-term effects, not just your task.',
      'Raise problems you see, even outside your area.',
    ],
    tips: [
      'Leaders: give people the information and authority to act like owners.',
    ],
  },
  'culture-of-lifelong-learning': {
    benefits: [
      'Keeps skills current as technology changes.',
      'Improves retention and engagement.',
      'Spreads knowledge across the organisation.',
    ],
    howTo: [
      'Protect time for learning, such as a few hours a week.',
      'Share learning: demos, write-ups, lunch-and-learns.',
      'Reward learning and sharing, not just delivery.',
      'Leaders learn openly too.',
    ],
    tips: [
      'Make learning part of the work: post-incident reviews and retrospectives are learning.',
    ],
  },
  'vulnerability-based-trust': {
    whenToUse: 'Building a new team, repairing a team after conflict, or when people hide mistakes and avoid hard conversations.',
    benefits: [
      'The foundation for healthy conflict, commitment and accountability.',
      'Makes it safe to admit mistakes early.',
      'Speeds up learning and problem-solving.',
    ],
    howTo: [
      'Leaders go first: admit a mistake or a gap in knowledge.',
      'Share personal histories in a low-risk exercise.',
      'Respond to admissions with support, not judgement.',
      'Hold blameless reviews and thank people for raising problems.',
    ],
    howToRead: [
      'In Lencioni’s model, each level depends on the one below. Without trust, conflict is avoided, commitment is weak and results suffer.',
    ],
    tips: [
      'Ask "what is one thing you’d like help with this week?" in team meetings.',
    ],
    watchOut: 'Vulnerability that is punished, even once, sets trust back a long way.',
    related: ['trust', 'blameless-post-mortem', 'appreciate-the-art-of-thoughtful-disagreement'],
  },

  // ── Management ────────────────────────────────────────────────────────
  'eisenhower-matrix': {
    benefits: [
      'Separates what is important from what is merely urgent.',
      'Protects time for important work before it becomes urgent.',
      'Makes delegation and dropping tasks easier.',
    ],
    howToRead: [
      'The top-left box (important, not urgent) is where the most value lies, and the first to be squeezed out.',
    ],
    tips: [
      'Block time for the "schedule" box first each week.',
    ],
  },
  'smart-formula': {
    benefits: [
      'Turns vague intentions into goals you can track.',
      'Makes success unambiguous.',
      'Easy to teach and check.',
    ],
    howToRead: [
      'Each letter removes a different kind of ambiguity: what, how much, whether it’s possible, why it matters and by when.',
    ],
    tips: [
      'SMART suits tasks and projects. For inspiring goals, pair it with OKRs.',
    ],
  },
  'kiss-principle': {
    benefits: [
      'Simpler systems fail less and are easier to fix.',
      'New people understand them faster.',
      'Changes are quicker and cheaper.',
    ],
    howTo: [
      'Start with the simplest design that could work.',
      'Add complexity only when a real need appears.',
      'Prefer standard tools over clever ones.',
      'Ask "can someone new explain this?"',
    ],
    tips: [
      'Complexity has to earn its place, with data.',
    ],
  },
  'working-backwards': {
    benefits: [
      'Keeps the customer at the centre.',
      'Exposes weak ideas before building starts.',
      'Aligns everyone on the outcome.',
    ],
    howToRead: [
      'If the press release isn’t exciting, or the FAQ has hard questions you can’t answer, the idea needs more work before building.',
    ],
    tips: [
      'Write in plain language a customer would use, not internal jargon.',
    ],
  },
  'peter-principle': {
    benefits: [
      'Explains why great engineers can struggle as managers.',
      'Encourages separate technical and management paths.',
      'Improves promotion decisions.',
    ],
    howTo: [
      'Promote based on the skills of the next role, not success in the current one.',
      'Offer trial periods or acting roles.',
      'Create equal technical career paths.',
      'Make it easy to step back without stigma.',
    ],
    tips: [
      'Train people for the new role before, not after, the promotion.',
    ],
  },
  'reversible-vs-irreversible-decisions': {
    benefits: [
      'Speeds up most decisions, which are reversible.',
      'Focuses care on the few that aren’t.',
      'Pushes decisions closer to the work.',
    ],
    howToRead: [
      'Most decisions are two-way doors. Treating them like one-way doors slows everything down.',
    ],
    variations: [
      ['Disagree and commit', 'Move forward quickly on two-way doors even without full agreement.'],
    ],
    tips: [
      'Ask "what would it cost to undo this?" at the start of the discussion.',
    ],
  },
  'directly-responsible-individual': {
    benefits: [
      'Removes ambiguity about who decides and follows up.',
      'Speeds up decisions.',
      'Makes accountability clear.',
    ],
    howTo: [
      'Name one DRI for each project, decision or problem.',
      'Make it visible: in the ticket, the doc, the channel.',
      'Give the DRI the authority to decide.',
      'The DRI can ask for help; they don’t have to do all the work.',
    ],
    tips: [
      'If something has two owners, it has none.',
    ],
  },
  'forcing-function': {
    benefits: [
      'Creates momentum and decisions.',
      'Turns intentions into action.',
      'Surfaces problems early.',
    ],
    howTo: [
      'Pick an event that forces progress: a demo, a launch date, a review.',
      'Commit publicly.',
      'Work backwards from it.',
    ],
    tips: [
      'Weekly demos are a gentle, repeatable forcing function.',
    ],
  },
  'growth-mindset': {
    benefits: [
      'Encourages learning from challenges and mistakes.',
      'Improves resilience.',
      'Builds a learning culture.',
    ],
    howTo: [
      'Praise effort, strategy and progress, not talent.',
      'Treat mistakes as information.',
      'Add "yet" to "I can’t do this".',
      'Seek feedback and stretch work.',
    ],
    tips: [
      'Leaders: share how you learned something hard.',
    ],
  },
  'organizational-debt': {
    benefits: [
      'Names the cost of outdated structure and process.',
      'Helps prioritise organisational fixes.',
      'Explains slow decisions and friction.',
    ],
    howTo: [
      'List rules, roles and structures that no longer fit.',
      'Estimate their cost: delays, frustration, duplicated work.',
      'Pay down the costliest first.',
      'Review structures regularly as the organisation grows.',
    ],
    tips: [
      'Ask new joiners which processes made no sense to them.',
    ],
  },
  'makers-vs-managers-schedule': {
    benefits: [
      'Protects deep work time.',
      'Reduces the hidden cost of meetings.',
      'Improves engineers’ productivity and morale.',
    ],
    howTo: [
      'Agree meeting-free blocks, such as mornings.',
      'Batch meetings together.',
      'Managers: ask before booking time with makers.',
      'Use asynchronous updates where possible.',
    ],
    howToRead: [
      'One meeting in the middle of a maker’s afternoon can cost the whole afternoon.',
    ],
    tips: [
      'Put office hours at the edge of the day.',
    ],
  },
  'parkinsons-law': {
    benefits: [
      'Explains why tasks take as long as you allow.',
      'Encourages time-boxing.',
      'Reduces gold-plating.',
    ],
    howTo: [
      'Set short, realistic time-boxes.',
      'Define "done" clearly before starting.',
      'Review whether extra time improved the result.',
    ],
    tips: [
      'Time-box spikes and meetings by default.',
    ],
  },
  'use-checklists': {
    benefits: [
      'Prevents missed steps in routine and stressful work.',
      'Frees attention for judgement.',
      'Captures lessons from incidents.',
    ],
    howTo: [
      'Pick a process where missed steps cause problems: releases, on-call handovers, incidents.',
      'List the critical steps only, ideally five to nine.',
      'Choose the type: do-confirm (check after) or read-do (follow step by step).',
      'Test it in real use, and update it after incidents.',
    ],
    howToRead: [
      'Do-confirm checklists suit experts doing familiar work. Read-do checklists suit rare or high-stress tasks.',
    ],
    tips: [
      'Automate checklist items that can be automated.',
    ],
  },
  'okrs': {
    benefits: [
      'Aligns teams on outcomes, not tasks.',
      'Encourages ambitious goals.',
      'Makes progress visible.',
    ],
    howToRead: [
      'The objective says where you want to go; the key results say how you’ll know you got there. Tasks are neither.',
    ],
    variations: [
      ['Committed vs aspirational', 'Committed OKRs must be met; aspirational ones stretch, and 70% is good.'],
    ],
    tips: [
      'Write key results as outcomes ("lead time under a day"), not activities ("adopt tool X").',
    ],
  },
  'bhag': {
    whenToUse: 'Setting long-term direction for a team, product or organisation.',
    benefits: [
      'Unites people around a bold, memorable goal.',
      'Stretches thinking beyond incremental improvement.',
      'Gives a long-term anchor for shorter-term goals.',
    ],
    howTo: [
      'Write a bold goal 10 to 30 years out, or 3 to 5 years for a team.',
      'Make it clear and compelling: people should get it at once.',
      'Check that it is a stretch, but possible.',
      'Break it into nearer-term goals and OKRs.',
    ],
    howToRead: [
      'The BHAG sits at the top; every level below should move towards it.',
    ],
    tips: [
      'Test it: would people remember it a week later without notes?',
    ],
    watchOut: 'A BHAG without a plan is a slogan. Connect it to goals people work on this quarter.',
    related: ['okrs', 'north-star-metric', 'smart-formula'],
  },
  'north-star-metric': {
    whenToUse: 'Aligning several teams around one measure of customer value.',
    benefits: [
      'Gives teams a shared definition of success.',
      'Connects daily work to customer value.',
      'Reduces conflicting local metrics.',
    ],
    howTo: [
      'Choose a metric that reflects value customers get, not just revenue.',
      'Identify input metrics that teams can directly influence.',
      'Give each team one or two inputs to own.',
      'Review the North Star and inputs regularly.',
    ],
    howToRead: [
      'Teams move the inputs; the inputs move the North Star.',
    ],
    tips: [
      'For an internal platform: "teams deploying to production weekly" is a good candidate.',
    ],
    watchOut: 'A single metric can be gamed. Pair it with guardrail metrics like reliability and cost.',
    related: ['okrs', 'goodharts-law', 'proxy'],
  },
  'ice-scoring': {
    whenToUse: 'Quick prioritisation of many ideas or experiments when a full business case is too heavy.',
    benefits: [
      'Fast and easy to explain.',
      'Includes confidence, which many methods ignore.',
      'Good for backlogs of experiments.',
    ],
    howTo: [
      'List the ideas.',
      'Score each from 1 to 10 for Impact, Confidence and Ease.',
      'Multiply (or average) the scores.',
      'Sort, and discuss the top and any surprises.',
    ],
    howToRead: [
      'A high score means likely big impact, with good evidence, at low effort.',
    ],
    tips: [
      'Have several people score independently, then compare.',
    ],
    watchOut: 'Scores are subjective. Use ICE to start the conversation, not to end it.',
    related: ['weighted-decision-matrix', 'expected-value', 'prioritize-by-value-of-information'],
  },
  'the-one-thing': {
    whenToUse: 'Planning your day, week or quarter when there are too many priorities.',
    benefits: [
      'Cuts through long priority lists.',
      'Focuses effort on the highest-leverage task.',
      'Reduces overwhelm.',
    ],
    howTo: [
      'Ask: what is the one thing I can do such that everything else becomes easier or unnecessary?',
      'Block time for it first.',
      'Protect that time from interruptions.',
      'Repeat the question at each level: year, quarter, week, day.',
    ],
    tips: [
      'Write the one thing on a sticky note where you can see it.',
    ],
    watchOut: 'Focusing on one thing doesn’t mean ignoring urgent risks or commitments.',
    related: ['first-things-first', 'eisenhower-matrix', 'leverage'],
  },
  'first-things-first': {
    whenToUse: 'Weekly planning, especially when important work keeps getting crowded out.',
    benefits: [
      'Ensures important work gets time.',
      'Reduces the feeling of being busy but not productive.',
      'Makes trade-offs visible.',
    ],
    howTo: [
      'At the start of the week, list your big rocks: the few most important outcomes.',
      'Put them in the calendar first.',
      'Fit meetings and smaller tasks around them.',
      'Review at the end of the week.',
    ],
    howToRead: [
      'If sand and pebbles go in first, the big rocks don’t fit. Put the big rocks in first and the rest fits around them.',
    ],
    tips: [
      'Limit big rocks to three a week.',
    ],
    watchOut: 'Plans meet reality. Leave some slack for the unexpected.',
    related: ['the-one-thing', 'eisenhower-matrix', 'makers-vs-managers-schedule'],
  },

  // ── Learning ──────────────────────────────────────────────────────────
  'chunking': {
    whenToUse: 'Learning a new codebase, domain or technology, and designing documentation and onboarding.',
    benefits: [
      'Lets you hold more in mind at once.',
      'Speeds up understanding of complex systems.',
      'Explains how experts see patterns quickly.',
    ],
    howTo: [
      'Group related details into meaningful units: services into domains, steps into stages.',
      'Name each chunk.',
      'Learn the chunks first, then the details inside them.',
      'Practise until the chunks are automatic.',
    ],
    howToRead: [
      'Twelve separate items overwhelm working memory. The same items in three named chunks are easy to hold.',
    ],
    tips: [
      'Design-pattern names are chunks: "circuit breaker" stands for a lot of detail.',
    ],
    watchOut: 'Wrong chunks mislead. Check your groupings with someone who knows the domain.',
    related: ['cognitive-load', 'abstraction', 'landscape-learning'],
  },
  'spaced-repetition': {
    whenToUse: 'Learning things you need to remember for a long time: a new language, an API, incident procedures, certification material.',
    benefits: [
      'Remembers more with less study time.',
      'Fights the forgetting curve.',
      'Works with short, regular sessions.',
    ],
    howTo: [
      'Break material into small cards or questions.',
      'Review new material after a day.',
      'Review again at growing intervals: three days, a week, a month.',
      'Use a spaced-repetition app to schedule it.',
    ],
    howToRead: [
      'Without review, recall drops quickly. Each review restores it and makes the next drop slower.',
    ],
    tips: [
      'Combine with retrieval practice: test yourself rather than re-read.',
    ],
    watchOut: 'Memorising facts isn’t understanding. Pair it with practice and explanation.',
    related: ['retrieval-practice', 'deliberate-practice', 'chunking'],
  },
  'retrieval-practice': {
    whenToUse: 'Studying, onboarding and training, including learning incident procedures.',
    benefits: [
      'Strengthens memory more than re-reading.',
      'Shows what you don’t know yet.',
      'Builds confidence for real use.',
    ],
    howTo: [
      'After reading, close the material and write down what you remember.',
      'Use flashcards or quizzes.',
      'Explain it to someone without notes.',
      'Check what you missed and try again later.',
    ],
    howToRead: [
      'Testing yourself feels harder than re-reading, which is why it works better.',
    ],
    tips: [
      'Incident game days are retrieval practice for on-call.',
    ],
    watchOut: 'Re-reading feels productive but builds an illusion of knowing.',
    related: ['spaced-repetition', 'elaborative-interrogation', 'metacognition'],
  },
  'cognitive-load': {
    whenToUse: 'Designing onboarding, documentation, team boundaries, alerts and interfaces.',
    benefits: [
      'Improves learning and decision quality.',
      'Reduces mistakes under pressure.',
      'Guides team and system design.',
    ],
    howTo: [
      'Identify what people must hold in mind for a task.',
      'Remove unnecessary load: unclear docs, noisy alerts, inconsistent tools.',
      'Break complex tasks into smaller steps.',
      'Give teams a manageable scope of ownership.',
    ],
    howToRead: [
      'Intrinsic load comes from the task itself. Extraneous load comes from how it is presented. Germane load is the effort of learning. Cut the extraneous to leave room for the rest.',
    ],
    tips: [
      'Team Topologies uses cognitive load to size team responsibilities.',
    ],
    watchOut: 'Some difficulty is useful for learning. Don’t remove all challenge.',
    related: ['chunking', 'kiss-principle', 'conways-law'],
  },
  'elaborative-interrogation': {
    whenToUse: 'Learning new concepts, technologies or codebases where understanding matters more than recall.',
    benefits: [
      'Deepens understanding.',
      'Connects new knowledge to what you know.',
      'Makes knowledge easier to apply.',
    ],
    howTo: [
      'For each new fact, ask "why is this true?"',
      'Ask "how does this connect to what I already know?"',
      'Write or say the answer in your own words.',
      'Check your answer against a reliable source.',
    ],
    tips: [
      'When reading code, ask why each design choice was made.',
    ],
    watchOut: 'Wrong explanations stick too. Check them.',
    related: ['retrieval-practice', 'arguing-from-first-principles', 'rubber-duck-debugging'],
  },
  'metacognition': {
    whenToUse: 'Improving how you learn, make decisions and solve problems.',
    benefits: [
      'Helps you learn more efficiently.',
      'Reveals gaps in your knowledge.',
      'Improves judgement and calibration.',
    ],
    howTo: [
      'Plan: what do I need to learn, and how?',
      'Monitor: am I understanding this? What is confusing?',
      'Evaluate: what worked, and what would I change next time?',
    ],
    howToRead: [
      'It is a loop: each evaluation improves the next plan.',
    ],
    tips: [
      'Predict your score before a test or review, then compare. It trains calibration.',
    ],
    watchOut: 'Too much reflection can become overthinking. Keep the loop light.',
    related: ['dunning-kruger-effect', 'circle-of-competence', 'retrieval-practice'],
  },
  'landscape-learning': {
    whenToUse: 'Starting in a new field, technology or domain.',
    benefits: [
      'Gives new details somewhere to fit.',
      'Shows the main debates and choices early.',
      'Helps decide where to go deep.',
    ],
    howTo: [
      'Find a broad overview: a survey article, a map, an introductory talk.',
      'List the main areas and how they connect.',
      'Note the open debates and trade-offs.',
      'Pick one area to go deep, then return to the map.',
    ],
    howToRead: [
      'The map shows the main areas; depth comes later, one branch at a time.',
    ],
    tips: [
      'Draw the map yourself; it helps memory and shows gaps.',
    ],
    watchOut: 'Breadth alone gives shallow understanding. Follow it with depth.',
    related: ['chunking', 'mind-mapping', 'generalist-vs-specialist'],
  },

  // ── Communication ─────────────────────────────────────────────────────
  'cialdinis-principles-of-influence': {
    whenToUse: 'Persuading stakeholders, driving adoption of practices or tools, and spotting manipulation.',
    benefits: [
      'Makes persuasion more effective and ethical.',
      'Helps recognise when you are being manipulated.',
      'Improves adoption of good practices.',
    ],
    howTo: [
      'Reciprocity: help first; people return favours.',
      'Commitment and consistency: start with small agreements.',
      'Social proof: show that respected teams already do it.',
      'Authority: involve credible experts.',
      'Liking: build real relationships.',
      'Scarcity and unity: highlight what is unique and shared.',
    ],
    tips: [
      'Social proof is the strongest lever for internal adoption: case studies from peer teams.',
    ],
    watchOut: 'Using these principles to mislead destroys trust. Persuade only for things you believe are good.',
    related: ['incentives', 'trust', 'critical-mass'],
  },
};

export const FIGURES: Record<string, FigureSpec[]> = {
  'incentives': [{
    kind: 'compare', label: 'Rewarding output vs rewarding outcomes',
    caption: 'Illustrative example: what gets rewarded is what gets done.',
    left: { title: 'Reward tickets closed', items: ['Tickets split into smaller ones', 'Hard problems avoided', 'Fixes without root causes'] },
    right: { title: 'Reward customer outcomes', items: ['Root causes fixed', 'Teams help each other', 'Less work, more impact'] },
    better: 'right',
  }],
  'maslows-hierarchy-of-needs': [{
    kind: 'pyramid', label: 'Maslow’s hierarchy with workplace examples',
    caption: 'Maslow’s hierarchy, with illustrative workplace equivalents.',
    levels: [
      { title: 'Purpose', text: 'Self-actualisation: meaningful work, mastery' },
      { title: 'Esteem', text: 'Recognition, growth, autonomy' },
      { title: 'Belonging', text: 'Team identity, inclusion' },
      { title: 'Safety', text: 'Psychological safety, job security' },
      { title: 'Physiological', text: 'Fair pay, sustainable hours' },
    ],
  }],
  'paradox-of-choice': [{
    kind: 'curve', label: 'Satisfaction as the number of options grows',
    caption: 'Illustrative curve: a few options help; many options reduce satisfaction.',
    xTitle: 'Number of options', yTitle: 'Satisfaction',
    series: [{ label: 'Satisfaction', f: x => 0.1 + 0.8 * gauss(x, 0.25, 0.22) }],
    marks: [{ x: 0.25, label: 'A few good options' }],
    yMax: 1,
  }],
  'deliberate-practice': [{
    kind: 'cycle', label: 'The deliberate practice loop',
    caption: 'Illustrative loop for improving incident communication.',
    steps: [
      { title: 'Specific goal', text: 'Clearer status updates' },
      { title: 'Focused practice', text: 'Write updates in a game day' },
      { title: 'Immediate feedback', text: 'Reviewer marks what was unclear' },
      { title: 'Adjust', text: 'Raise the difficulty next time' },
    ],
  }],
  'imposter-syndrome': [{
    kind: 'compare', label: 'Imposter thoughts vs the evidence',
    caption: 'Illustrative example: write the evidence down.',
    left: { title: 'The feeling', items: ['“I got lucky”', '“Everyone else knows more”', '“They’ll find out soon”'] },
    right: { title: 'The evidence', items: ['Shipped the migration on time', 'Peers ask for your reviews', 'Positive feedback for two years'] },
    better: 'right',
  }],
  'tiny-habits': [{
    kind: 'curve', label: 'The Fogg action line: motivation vs ability',
    caption: 'BJ Fogg’s behaviour model: a prompt works above the line. Making a habit easier moves it above the line.',
    xTitle: 'Ability (how easy it is)', yTitle: 'Motivation',
    series: [{ label: 'Action line', f: x => 0.06 / (x + 0.06) }],
    notes: [{ x: 0.65, y: 0.6, text: 'Prompts succeed' }, { x: 0.18, y: 0.15, text: 'Prompts fail' }],
    yMax: 1,
  }],
  'the-procrastination-equation': [{
    kind: 'tree', label: 'The four levers of the procrastination equation',
    caption: 'Motivation = (expectancy × value) ÷ (impulsiveness × delay), with an illustrative fix for each.',
    root: 'Motivation',
    branches: [
      { label: 'Raise expectancy', leaves: ['First step under 10 minutes'] },
      { label: 'Raise value', leaves: ['Link it to a goal you care about'] },
      { label: 'Lower impulsiveness', leaves: ['Close chat, block time'] },
      { label: 'Lower delay', leaves: ['Set a deadline this week'] },
    ],
  }],
  'manage-energy-not-time': [{
    kind: 'curve', label: 'Energy cycles through a working day',
    caption: 'Illustrative curve: energy rises and falls in roughly 90-minute cycles. Match work to the peaks.',
    xTitle: 'Working day', yTitle: 'Energy',
    series: [{ label: 'Energy', f: x => 0.5 + 0.3 * Math.sin(x * Math.PI * 5.3 - 0.4) - 0.15 * x }],
    marks: [{ x: 0.12, label: 'Deep work' }, { x: 0.5, label: 'Deep work' + '​' }],
    yMax: 1,
  }],
  'scientific-method': [{
    kind: 'cycle', label: 'The scientific method applied to a slow page',
    caption: 'Illustrative example: debugging a slow page with the scientific method.',
    steps: [
      { title: 'Observe', text: 'Search page is slow at peak' },
      { title: 'Hypothesise', text: 'A missing index on one query' },
      { title: 'Predict', text: 'Adding it cuts p95 by half' },
      { title: 'Test', text: 'Add index in staging, replay traffic' },
      { title: 'Refine', text: 'p95 fell 30%: look for a second cause' },
    ],
  }],
  'observer-effect': [{
    kind: 'bars', label: 'Productivity before, during and after observation',
    caption: 'Illustrative numbers: the rise during observation fades when attention moves on.',
    bars: [
      { label: 'Before', value: 100 },
      { label: 'While observed', value: 115 },
      { label: 'Three months later', value: 101 },
    ],
    fmt: v => `${v}`,
    highlight: [1],
  }],
  'selection-bias': [{
    kind: 'bars', label: 'Satisfaction among survey respondents vs all users',
    caption: 'Illustrative numbers: unhappy users answer less often, so the survey overstates satisfaction.',
    bars: [
      { label: 'Survey respondents', value: 85 },
      { label: 'All users (estimated)', value: 60 },
    ],
    fmt: v => `${v}% satisfied`,
    max: 100,
    highlight: [1],
  }],
  'response-bias': [{
    kind: 'bars', label: 'The same question asked anonymously and by name',
    caption: 'Illustrative numbers: “Do you feel safe raising concerns?”',
    bars: [
      { label: 'Named survey', value: 85 },
      { label: 'Anonymous survey', value: 55 },
    ],
    fmt: v => `${v}% yes`,
    max: 100,
    highlight: [1],
  }],
  'proxy': [{
    kind: 'tree', label: 'Proxies for developer productivity and how each can mislead',
    caption: 'Illustrative proxies: each captures part of the real thing.',
    root: 'Developer productivity',
    branches: [
      { label: 'Lead time for changes', leaves: ['Misleads if changes get trivial'] },
      { label: 'Deploy frequency', leaves: ['Misleads if deploys are empty'] },
      { label: 'Developer survey', leaves: ['Misleads if answers aren’t honest'] },
    ],
  }],
  'false-positives-and-false-negatives': [{
    kind: 'matrix', label: 'The four outcomes of an alert',
    caption: 'Illustrative alert outcomes: lowering the threshold trades misses for noise.',
    xTitle: 'Reality', xAxis: ['No problem', 'Real problem'],
    yTitle: 'Alert', yAxis: ['Silent', 'Fires'],
    cells: [
      { title: 'False positive', text: 'Paged at 3am for nothing' },
      { title: 'True positive', text: 'Paged for a real outage' },
      { title: 'True negative', text: 'Quiet night, nothing wrong' },
      { title: 'False negative', text: 'Outage nobody was told about' },
    ],
    highlight: 3,
  }],
  'confidence-interval': [{
    kind: 'curve', label: 'A 90% confidence interval for a delivery estimate',
    caption: 'Illustrative estimate: 90% confident the work takes between 8 and 12 weeks.',
    xTitle: 'Weeks', yTitle: 'Likelihood',
    series: [{ label: 'Estimate', f: x => 0.9 * gauss(x, 0.5, 0.12) }],
    marks: [{ x: 0.3, label: '8 weeks' }, { x: 0.7, label: '12 weeks' }],
    yMax: 1.05,
  }],
  'controlled-experiment': [{
    kind: 'bars', label: 'Conversion rate in control and variant groups',
    caption: 'Illustrative A/B test: the variant’s lift is checked against chance before rolling out.',
    bars: [
      { label: 'Control (current sign-up)', value: 4.1 },
      { label: 'Variant (shorter form)', value: 4.6 },
    ],
    fmt: v => `${v}%`,
    highlight: [1],
  }],
  'randomisation-and-blinding': [{
    kind: 'compare', label: 'A self-selected pilot vs a randomised, blinded trial',
    caption: 'Illustrative comparison of two ways to evaluate an AI coding assistant.',
    left: { title: 'Self-selected pilot', items: ['Enthusiasts volunteer', 'Reviewers know who used AI', 'Results look great, but why?'] },
    right: { title: 'Randomised and blinded', items: ['Teams assigned at random', 'Reviewers don’t know which is which', 'Difference is due to the tool'] },
    better: 'right',
  }],
  'replication': [{
    kind: 'bars', label: 'An original result and two replications',
    caption: 'Illustrative numbers: the first run overstated the speed-up.',
    bars: [
      { label: 'Original benchmark', value: 30 },
      { label: 'Replication 1', value: 4 },
      { label: 'Replication 2', value: 6 },
    ],
    fmt: v => `${v}% faster`,
    highlight: [1, 2],
  }],
  'peer-review': [{
    kind: 'flow', label: 'A good peer review in four steps',
    caption: 'Illustrative review of an architecture decision record.',
    steps: [
      { title: 'Author', text: 'Small change, says what to focus on' },
      { title: 'Reviewers', text: 'Question reasoning and risks' },
      { title: 'Revise', text: 'Author answers and adjusts' },
      { title: 'Accept', text: 'Within an agreed time' },
    ],
  }],
  'radical-transparency': [{
    kind: 'spectrum', label: 'From need-to-know to radical transparency',
    caption: 'Illustrative range of how much an organisation shares by default.',
    left: { title: 'Need to know', text: 'Decisions announced, reasons private' },
    right: { title: 'Radically transparent', text: 'Decisions, reasoning, metrics and mistakes shared openly' },
    marks: [{ at: 0.6, label: 'Decision records shared by default' }],
  }],
  'idea-meritocracy': [{
    kind: 'flow', label: 'How an idea meritocracy decides',
    caption: 'Illustrative flow.',
    steps: [
      { title: 'Ideas from anyone', text: 'Juniors speak first' },
      { title: 'Open debate', text: 'On the merits' },
      { title: 'Weigh by believability', text: 'Track record in the area' },
      { title: 'Decide and explain', text: 'Reasoning shared openly' },
    ],
  }],
  'believability-weighting': [{
    kind: 'bars', label: 'Believability weights on a database migration decision',
    caption: 'Illustrative weights based on each person’s track record with similar migrations.',
    bars: [
      { label: 'Database engineer (3 similar migrations)', value: 3 },
      { label: 'Senior developer (1)', value: 2 },
      { label: 'Engineering manager (none)', value: 1 },
    ],
    fmt: v => `weight ${v}`,
    highlight: [0],
  }],
  'pain-reflection-progress': [{
    kind: 'cycle', label: 'Turning pain into progress',
    caption: 'Illustrative example after a failed release.',
    steps: [
      { title: 'Pain', text: 'Release rolled back' },
      { title: 'Reflection', text: 'What happened, and my part?' },
      { title: 'Lesson', text: 'Untested config path' },
      { title: 'Change', text: 'Add config tests to the pipeline' },
    ],
    centre: 'Progress',
  }],
  'trust': [{
    kind: 'tree', label: 'Four parts of trust',
    caption: 'Four commonly cited parts of trust, with an illustrative behaviour for each.',
    root: 'Trust',
    branches: [
      { label: 'Competence', leaves: ['Delivers what was promised'] },
      { label: 'Reliability', leaves: ['Does it every time'] },
      { label: 'Honesty', leaves: ['Shares bad news early'] },
      { label: 'Care', leaves: ['Acts in others’ interests'] },
    ],
  }],
  'generalist-vs-specialist': [{
    kind: 'spectrum', label: 'From generalist to specialist',
    caption: 'Illustrative range: T-shaped people combine breadth with one area of depth.',
    left: { title: 'Generalist', text: 'Broad skills; good for varied, changing work' },
    right: { title: 'Specialist', text: 'Deep expertise; good for hard, stable problems' },
    marks: [{ at: 0.5, label: 'T-shaped' }],
  }],
  'high-context-vs-low-context-culture': [{
    kind: 'compare', label: 'High-context vs low-context communication',
    caption: 'Illustrative comparison.',
    left: { title: 'High-context', items: ['Meaning in tone and relationship', '“Let’s think about it” may mean no', 'Trust before tasks'] },
    right: { title: 'Low-context', items: ['Meaning in the words', '“No” means no', 'Tasks and written agreements first'] },
  }],
  'own-your-outcomes': [{
    kind: 'compare', label: 'Excuses vs ownership after a missed deadline',
    caption: 'Illustrative responses.',
    left: { title: 'Excuses', items: ['“The requirements changed”', '“Another team was late”', '“Nobody told me”'] },
    right: { title: 'Ownership', items: ['“I didn’t flag the risk early enough”', '“Next time I’ll check dependencies weekly”', '“Here’s the new plan”'] },
    better: 'right',
  }],
  'appreciate-the-art-of-thoughtful-disagreement': [{
    kind: 'flow', label: 'Five steps of thoughtful disagreement',
    caption: 'Illustrative steps.',
    steps: [
      { title: 'Understand', text: 'Ask questions first' },
      { title: 'Restate', text: 'Until they agree you have it right' },
      { title: 'Share your view', text: 'With your reasoning' },
      { title: 'Name what would change your mind', text: 'And ask them the same' },
      { title: 'Decide and commit', text: 'Even if you disagreed' },
    ],
  }],
  'meaningful-relationships-and-meaningful-work-are-mutually-reinforcing': [{
    kind: 'loop', label: 'Meaningful work and relationships reinforce each other',
    caption: 'Illustrative reinforcing loop.',
    nodes: ['Meaningful work', 'Shared wins', 'Strong relationships', 'Better collaboration'],
    signs: ['+', '+', '+', '+'],
    loopType: 'R',
  }],
  'evaluate-accurately-not-kindly': [{
    kind: 'compare', label: 'Vague kindness vs accurate feedback',
    caption: 'Illustrative feedback on a design document.',
    left: { title: 'Vague and kind', items: ['“Looks great!”', '“Maybe tidy it up a bit”', 'No growth, no trust'] },
    right: { title: 'Accurate and caring', items: ['“The problem statement is strong”', '“The rollback plan is missing; that’s a blocker”', '“Happy to pair on it”'] },
    better: 'right',
  }],
  'think-like-an-owner': [{
    kind: 'compare', label: 'Renter vs owner mindset',
    caption: 'Illustrative behaviours.',
    left: { title: 'Renter', items: ['“Not my service”', 'Closes the ticket', 'Spends freely'] },
    right: { title: 'Owner', items: ['Raises the risk anyway', 'Checks the customer outcome', 'Spends as if it were their money'] },
    better: 'right',
  }],
  'culture-of-lifelong-learning': [{
    kind: 'cycle', label: 'The learning cycle in a team',
    caption: 'Illustrative cycle.',
    steps: [
      { title: 'Learn', text: 'Protected learning time' },
      { title: 'Apply', text: 'Try it on real work' },
      { title: 'Share', text: 'Demo or write-up' },
      { title: 'Reflect', text: 'What worked? What next?' },
    ],
  }],
  'vulnerability-based-trust': [{
    kind: 'pyramid', label: 'Lencioni’s five dysfunctions, with trust at the base',
    caption: 'Lencioni’s model: each level depends on the one below it.',
    levels: [
      { title: 'Results', text: 'Inattention to results' },
      { title: 'Accountability', text: 'Avoidance of accountability' },
      { title: 'Commitment', text: 'Lack of commitment' },
      { title: 'Conflict', text: 'Fear of conflict' },
      { title: 'Trust', text: 'Absence of trust: the foundation' },
    ],
  }],
  'eisenhower-matrix': [{
    kind: 'matrix', label: 'The Eisenhower matrix with engineering examples',
    caption: 'Illustrative tasks in each box.',
    xTitle: 'Urgency', xAxis: ['Not urgent', 'Urgent'],
    yTitle: 'Importance', yAxis: ['Not important', 'Important'],
    cells: [
      { title: 'Schedule', text: 'Fix flaky tests, write the runbook' },
      { title: 'Do now', text: 'Production incident, security patch' },
      { title: 'Drop', text: 'Polishing an internal slide deck' },
      { title: 'Delegate or batch', text: 'Most meeting requests, routine approvals' },
    ],
    highlight: 0,
  }],
  'smart-formula': [{
    kind: 'flow', label: 'A SMART goal, letter by letter',
    caption: 'Illustrative SMART goal for a platform team.',
    steps: [
      { title: 'Specific', text: 'Cut the build time of the main repo' },
      { title: 'Measurable', text: 'From 25 to under 10 minutes' },
      { title: 'Achievable', text: 'Caching and parallel tests are proven elsewhere' },
      { title: 'Relevant', text: 'Slow builds are the top developer complaint' },
      { title: 'Time-bound', text: 'By the end of Q2' },
    ],
  }],
  'kiss-principle': [{
    kind: 'compare', label: 'A clever design vs a simple one',
    caption: 'Illustrative example: a background job system.',
    left: { title: 'Clever', items: ['Custom scheduler', 'Three message brokers', 'Plugin system for future needs'] },
    right: { title: 'Simple', items: ['Managed queue', 'One worker type', 'Add features when needed'] },
    better: 'right',
  }],
  'working-backwards': [{
    kind: 'flow', label: 'Working backwards from the customer',
    caption: 'Illustrative working-backwards sequence.',
    steps: [
      { title: 'Press release', text: 'The launch announcement, in customer words' },
      { title: 'FAQ', text: 'Hard questions from customers and leaders' },
      { title: 'Customer experience', text: 'Mock-ups of what they will see' },
      { title: 'Build', text: 'Only once the above are convincing' },
    ],
  }],
  'peter-principle': [{
    kind: 'bars', label: 'Performance at each step of a promotion path',
    caption: 'Illustrative example: promoted for success in each role until reaching one that needs different skills.',
    bars: [
      { label: 'Engineer', value: 9 },
      { label: 'Senior engineer', value: 9 },
      { label: 'Tech lead', value: 7 },
      { label: 'Engineering manager', value: 4 },
    ],
    fmt: v => `${v}/10`,
    max: 10,
    highlight: [3],
  }],
  'reversible-vs-irreversible-decisions': [{
    kind: 'compare', label: 'Two-way doors vs one-way doors',
    caption: 'Illustrative decisions of each kind.',
    left: { title: 'Two-way doors: decide fast', items: ['Feature behind a flag', 'Trying a new tool', 'Team working agreement', 'Config change'] },
    right: { title: 'One-way doors: slow down', items: ['Deleting customer data', 'Public API contract', 'Multi-year vendor deal', 'Core database choice'] },
  }],
  'directly-responsible-individual': [{
    kind: 'compare', label: 'Shared ownership vs a DRI',
    caption: 'Illustrative comparison.',
    left: { title: 'Shared ownership', items: ['“The team owns it”', 'Everyone assumes someone else follows up', 'Decisions stall'] },
    right: { title: 'One DRI', items: ['One named person decides', 'Others help', 'Follow-up is clear'] },
    better: 'right',
  }],
  'forcing-function': [{
    kind: 'compare', label: 'Work with and without a forcing function',
    caption: 'Illustrative example: a migration.',
    left: { title: 'Without', items: ['“We’ll finish when it’s ready”', 'Scope keeps growing', 'Hard decisions postponed'] },
    right: { title: 'With a demo booked for Friday', items: ['Something must work by Friday', 'Scope cut to fit', 'Decisions made this week'] },
    better: 'right',
  }],
  'growth-mindset': [{
    kind: 'compare', label: 'Fixed vs growth mindset',
    caption: 'Illustrative thoughts.',
    left: { title: 'Fixed', items: ['“I’m not a front-end person”', 'Avoids hard tasks', 'Feedback feels like criticism'] },
    right: { title: 'Growth', items: ['“I’m not a front-end person yet”', 'Seeks stretch tasks', 'Feedback is information'] },
    better: 'right',
  }],
  'organizational-debt': [{
    kind: 'layers', label: 'Examples of organisational debt',
    caption: 'Illustrative organisational debt that builds up as a company grows.',
    layers: [
      { title: 'Structure', text: 'Team boundaries from three years ago' },
      { title: 'Process', text: 'Approvals for changes that are now safe' },
      { title: 'Roles', text: 'Titles that no longer match the work' },
      { title: 'Policies', text: 'Rules made for one past incident' },
    ],
  }],
  'makers-vs-managers-schedule': [{
    kind: 'compare', label: 'A maker’s day vs a manager’s day',
    caption: 'Illustrative schedules.',
    left: { title: 'Maker’s schedule', items: ['Half-day blocks', 'One meeting can break a block', 'Value comes from deep focus'] },
    right: { title: 'Manager’s schedule', items: ['Hour-long slots', 'Meetings are the work', 'Value comes from coordination'] },
  }],
  'parkinsons-law': [{
    kind: 'bars', label: 'The same task given different amounts of time',
    caption: 'Illustrative numbers: the task fills the time allowed.',
    bars: [
      { label: 'Given 4 weeks', value: 20 },
      { label: 'Given 2 weeks', value: 10 },
      { label: 'Time-boxed to 1 week', value: 6 },
    ],
    fmt: v => `${v} days used`,
    highlight: [2],
  }],
  'use-checklists': [{
    kind: 'compare', label: 'Do-confirm vs read-do checklists',
    caption: 'The two kinds of checklist, with illustrative uses.',
    left: { title: 'Do-confirm', items: ['Do the work from memory', 'Pause and confirm each item', 'Use for routine releases'] },
    right: { title: 'Read-do', items: ['Read each step, then do it', 'Follow the order exactly', 'Use for rare or stressful tasks, like failover'] },
  }],
  'okrs': [{
    kind: 'tree', label: 'An objective with three key results',
    caption: 'Illustrative OKR for a platform team.',
    root: 'Make releases boring',
    branches: [
      { label: 'KR1', leaves: ['Change failure rate under 5%'] },
      { label: 'KR2', leaves: ['Lead time under one day'] },
      { label: 'KR3', leaves: ['Zero weekend releases'] },
    ],
  }],
  'bhag': [{
    kind: 'pyramid', label: 'From a BHAG to this quarter’s work',
    caption: 'Illustrative cascade for a platform team.',
    levels: [
      { title: 'BHAG', text: 'Any idea in production the same day' },
      { title: '3-year goals', text: 'Fully self-service delivery' },
      { title: 'This year’s OKRs', text: 'Lead time under one day' },
      { title: 'This quarter', text: 'Automate environment creation' },
    ],
  }],
  'north-star-metric': [{
    kind: 'tree', label: 'A North Star metric and its input metrics',
    caption: 'Illustrative North Star for an internal developer platform.',
    root: 'Teams deploying weekly',
    branches: [
      { label: 'Input: onboarding time', leaves: ['Platform team'] },
      { label: 'Input: pipeline success rate', leaves: ['CI team'] },
      { label: 'Input: docs findability', leaves: ['Developer experience team'] },
    ],
  }],
  'ice-scoring': [{
    kind: 'bars', label: 'ICE scores for four ideas',
    caption: 'Illustrative ICE scores (impact × confidence × ease).',
    bars: [
      { label: 'Cache build dependencies', value: 448, note: '8 × 8 × 7' },
      { label: 'Self-service environments', value: 270, note: '9 × 6 × 5' },
      { label: 'New logging library', value: 120, note: '4 × 5 × 6' },
      { label: 'Rewrite the deploy tool', value: 72, note: '9 × 4 × 2' },
    ],
    highlight: [0],
  }],
  'the-one-thing': [{
    kind: 'pyramid', funnel: true, label: 'Narrowing many tasks to one thing',
    caption: 'Illustrative narrowing of a week’s work, down to the one thing that makes the rest easier or unnecessary.',
    levels: [
      { title: '30 tasks on the list' },
      { title: '5 that matter' },
      { title: 'One thing' },
    ],
  }],
  'first-things-first': [{
    kind: 'compare', label: 'Small stuff first vs big rocks first',
    caption: 'Illustrative weeks.',
    left: { title: 'Small stuff first', items: ['Inbox and chat all morning', 'Meetings fill the gaps', 'Big work squeezed into evenings'] },
    right: { title: 'Big rocks first', items: ['Two focus blocks booked on Monday', 'Meetings fit around them', 'Inbox in a set slot'] },
    better: 'right',
  }],
  'chunking': [{
    kind: 'compare', label: 'What a novice and an expert see',
    caption: 'Illustrative example: the same 12 services, seen as detail or as 3 chunks.',
    left: { title: 'Novice: 12 separate services', items: ['auth, users, sessions, orders, cart, payments', 'pricing, invoices, search, catalogue', 'recommendations, reviews'] },
    right: { title: 'Expert: 3 chunks', items: ['Identity (auth, users, sessions)', 'Commerce (orders, cart, payments, pricing, invoices)', 'Discovery (search, catalogue, recommendations, reviews)'] },
    better: 'right',
  }],
  'spaced-repetition': [{
    kind: 'curve', label: 'The forgetting curve with and without reviews',
    caption: 'Illustrative curves: each review restores recall and slows the next decline.',
    xTitle: 'Time', yTitle: 'Recall',
    series: [
      { label: 'With reviews', f: recall },
      { label: 'No review', f: x => 0.12 + 0.83 * Math.exp(-x / 0.08), muted: true },
    ],
    marks: [{ x: 0.12, label: 'Review' }, { x: 0.3, label: 'Review' + '​' }, { x: 0.6, label: 'Review' + '​​' }],
    yMax: 1,
  }],
  'retrieval-practice': [{
    kind: 'bars', label: 'Recall a week later after re-reading vs testing',
    caption: 'Illustrative numbers in line with research on the testing effect.',
    bars: [
      { label: 'Re-read four times', value: 40 },
      { label: 'Read once, tested three times', value: 60 },
    ],
    fmt: v => `${v}% recalled`,
    max: 100,
    highlight: [1],
  }],
  'cognitive-load': [{
    kind: 'layers', label: 'The three types of cognitive load',
    caption: 'The three types of cognitive load, with illustrative examples from onboarding.',
    layers: [
      { title: 'Intrinsic', text: 'The complexity of the domain itself: keep it' },
      { title: 'Extraneous', text: 'Confusing docs, inconsistent tools: remove it' },
      { title: 'Germane', text: 'Building mental models: make room for it' },
    ],
  }],
  'elaborative-interrogation': [{
    kind: 'flow', label: 'Elaborative interrogation of one fact',
    caption: 'Illustrative example.',
    steps: [
      { title: 'Fact', text: 'This service uses a circuit breaker' },
      { title: 'Why is it true?', text: 'Its dependency fails under load' },
      { title: 'How does it connect?', text: 'Like the retry storm in last month’s incident' },
      { title: 'Example', text: 'Payments call fails fast instead of hanging' },
    ],
  }],
  'metacognition': [{
    kind: 'cycle', label: 'The metacognition loop',
    caption: 'Illustrative loop while learning a new framework.',
    steps: [
      { title: 'Plan', text: 'Learn routing first, with a small app' },
      { title: 'Monitor', text: 'Can I explain what I just did?' },
      { title: 'Evaluate', text: 'Tutorial worked; docs didn’t. Adjust.' },
    ],
  }],
  'landscape-learning': [{
    kind: 'tree', label: 'A landscape map of observability',
    caption: 'Illustrative landscape: survey the field, then pick one branch to go deep.',
    root: 'Observability',
    branches: [
      { label: 'Signals', leaves: ['Metrics, logs, traces'] },
      { label: 'Goals', leaves: ['SLOs and error budgets'] },
      { label: 'Tools', leaves: ['OpenTelemetry, vendors'] },
      { label: 'Debates', leaves: ['Sampling vs full retention'] },
    ],
  }],
  'cialdinis-principles-of-influence': [{
    kind: 'tree', label: 'Cialdini’s principles with ethical examples',
    caption: 'Cialdini’s principles, with illustrative ways to drive adoption of a new practice.',
    root: 'Influence',
    branches: [
      { label: 'Reciprocity', leaves: ['Help a team migrate first'] },
      { label: 'Commitment', leaves: ['Start with a small pilot'] },
      { label: 'Social proof', leaves: ['Case study from a peer team'] },
      { label: 'Authority', leaves: ['Endorsed by a respected expert'] },
      { label: 'Liking', leaves: ['Build real relationships'] },
      { label: 'Scarcity', leaves: ['Limited early-access slots'] },
      { label: 'Unity', leaves: ['“We” as one engineering team'] },
    ],
  }],
};
