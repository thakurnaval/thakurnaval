---
title: The Autonomy Slider: How Much Should Your Coding Agent Decide?
subtitle: Coding agents can now do anything from finishing a line to shipping a feature. The real question is how far to slide autonomy for each kind of work, and what evidence should move it.
slug: autonomy-slider-coding-agents
tag: GenAI
date: 2026-12-15
keywords: ai coding agent autonomy, autonomy slider, agentic engineering, ai coding agents, human in the loop, cognitiveops, ai sdlc
---

## Not a switch, a slider
In his 2025 talk *Software Is Changing (Again)* at Y Combinator's AI Startup School, Andrej Karpathy described AI tools as having an **autonomy slider**. At one end, the AI completes the line you are typing. Further along, it edits a block you selected, then changes a whole file, then works across the repository. At the far end, an agent takes a task and returns a finished change. The person decides how far to slide it, task by task.

That framing is more useful than the debate it replaces. "Should we let AI write our code?" has no good answer. "How much should the agent decide for *this* kind of work, and what would make us trust it with more?" does.

The question matters more now than a year ago, because the slider goes much further. Agents run tests, read logs, open pull requests and fix their own failures. The tools will happily run at full autonomy. Whether they should is a decision engineering teams have to make on purpose.

## Four positions on the slider {grid}
- **Suggest:** The agent proposes; a person writes or accepts every change. Completions, inline suggestions, chat answers. The person stays the author.
- **Draft for Approval:** The agent prepares a complete change, such as a pull request with tests, and a person reviews and merges it. This is where most teams should do most agent work today.
- **Act and Report:** The agent makes the change and tells you, and a person can reverse it. Suitable only for reversible, well-tested, low-blast-radius work.
- **Autonomous in Guardrails:** The agent acts within hard limits with no routine review. Reserved for narrow tasks where evaluations have shown it is reliable.

## Where to set the slider
Those four positions map directly onto the [CognitiveOps Model](/cognitiveops): Manual, Automated, Intelligent and Cognitive, and onto the A0 to A3 autonomy levels in the [Agentic DevOps model](/cognitiveops/agentic-devops). The important point in both is that autonomy is set **per task, not per agent**. The same agent can act alone on a formatting fix and only make suggestions on anything touching payments.

Four questions decide the position. **Is it reversible?** A change you can roll back in a minute can go further than a database migration. **What is the blast radius?** Internal tooling is not customer data. **Can we verify it cheaply?** Strong tests let an agent go further, because a green build means something. **What does the evidence say?** How often has the agent's work in this category been accepted first time, and how often reverted?

A reasonable starting point for most teams looks like this. **Suggest** for anything touching security, authentication, payments, data migrations or public APIs: the agent advises, people write. **Draft for approval** as the default for feature work, bug fixes, tests and refactoring: the agent prepares the pull request and a person reviews it properly. **Act and report** for mechanical, reversible changes with strong tests: formatting, lint fixes, dependency patch updates, regenerated snapshots. **Autonomous in guardrails** for very little at first, perhaps nothing, until a category has months of clean evidence behind it.

Treat that as a starting point to argue with, not a standard. A team with excellent tests and instant rollbacks can slide further. A team in a regulated domain may never go past drafts, and that is a sound decision, not a lack of ambition.

## What should move the slider {checklist}
- **First-Time Acceptance:** Track how often reviewers merge the agent's work without edits, per task type. A high, stable rate is the main evidence for sliding further.
- **Reverts and Escapes:** Count changes that passed review but were later reverted or caused incidents. One serious escape should move the slider back.
- **Test Strength:** The better the tests, the further the slider can go. Weak tests make a green build meaningless, at any autonomy level.
- **Reversibility:** Feature flags, quick rollbacks and small changes make higher autonomy safer. Invest in them first.
- **Reviewer Capacity:** If reviewers are rubber-stamping, you are already running at a higher autonomy than you chose. Either slow the agent or slide back.
- **Written Context:** Agents with access to architecture decisions, conventions and past fixes need less supervision. Context is a prerequisite for autonomy.

## Common pitfalls {callout}
These are the ways teams set the slider badly:
- **One Setting for Everything:** Running the agent at the same autonomy for a typo and a schema change. Set it per task category.
- **Sliding on Enthusiasm:** Raising autonomy because a demo went well, not because the numbers support it.
- **Approval Theatre:** "Draft for approval" where approval takes ten seconds is really "act and report" without the reporting.
- **Never Sliding Back:** Treating autonomy as permanent. After an escape, reduce autonomy for that category until the evidence recovers.
- **Forgetting Juniors:** If agents take all the small tasks, people early in their careers lose the work they learn from. Decide deliberately what stays with people.

## Where to start
List the kinds of work your team gives to agents today, and write down where the slider sits for each. Most teams find they have never discussed it, and that different people are running at very different settings.

Agree a position per category, measure first-time acceptance and reverts for a month, and then decide what moves. For a worked example of one category, see [self-healing pipelines](/articles/self-healing-pipelines), where an agent fixes failed builds under a retry budget and the same review gates as people. The [AI-Native SDLC Field Guide](/ai-sdlc/field-guide) covers each phase of delivery, and the [CognitiveOps Maturity Assessment](/cognitiveops/assessment) shows which layer your team is really working at.

## FAQ {faq}
Q: What is the autonomy slider?
A: The autonomy slider, a framing popularised by Andrej Karpathy, describes AI tools as offering a range of autonomy, from suggesting a line of code to completing whole tasks. The person chooses how much the AI decides, and can set it differently for different kinds of work.

Q: How much autonomy should a coding agent have?
A: It depends on the task. Set autonomy per task category based on reversibility, blast radius, how cheaply the result can be verified, and evidence such as first-time acceptance and revert rates. For most teams today, drafting changes for human approval is the right default.

Q: When is it safe to let an agent merge its own changes?
A: Only for reversible, low-risk, well-tested work where measured evidence shows the agent is reliable, such as formatting or lint fixes, and only with guardrails like diff limits, full logging and a quick way to roll back.

Q: How does the autonomy slider relate to CognitiveOps?
A: The slider's positions map to the CognitiveOps layers (Manual, Automated, Intelligent, Cognitive) and to the A0 to A3 autonomy levels of the Agentic DevOps model. In both, autonomy is earned per task, backed by evidence, with people owning outcomes.

> The question is never whether the agent can do it. It is how far to slide the autonomy for this kind of work, and what evidence would make you slide it further.
