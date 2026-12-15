---
title: What Enterprise Teams Get Wrong About GenAI in Operations
subtitle: Most GenAI pilots in operations work in the demo and stall before production. The reasons are rarely the model. Five mistakes, and what the teams that get through do differently.
slug: genai-in-operations-mistakes
tag: GenAI
date: 2026-12-15
keywords: genai enterprise operations, genai pilot to production, generative ai it operations, ai in operations, genai adoption, enterprise ai mistakes, llm in production
---

## The demo always works
GenAI pilots in operations follow a familiar arc. Someone builds an assistant that summarises incidents, drafts runbook steps or answers questions about the platform. The demo is impressive. Leaders are excited, and a production date is pencilled in.

Then progress slows. Answers that were right in the demo are wrong on real data. The security review raises questions nobody planned for. The team that built it moves on, and nobody owns it. Six months later the pilot is still a pilot, or it has been quietly switched off.

Take a typical example: an assistant that answers engineers' questions about internal platforms, built on the team wiki. In the demo it is excellent, because the demo questions happened to be about pages that were current. In real use, much of the wiki is out of date, the answers about retired services are confident and wrong, and engineers stop trusting it within a fortnight.

Look at what was missing. Nobody owned the content it drew on. Nobody had measured how long engineers spent finding answers before, so there was no way to show value. There was no evaluation set to show whether a prompt change helped or hurt. The model was fine. The pilot had nothing to stand on.

In most stalled pilots, the model was not the problem. What surrounds the model was: the data, the evaluation, the workflow and the ownership. Production reliability comes from everything around the LLM call.

## Five common mistakes {grid}
- **Starting With the Tool:** Choosing a model or platform and then looking for a problem. Pilots chosen this way solve something nobody was waiting for.
- **No Baseline:** Nobody measured how long the task took, or how good the result was, before AI. Without a baseline, the pilot cannot prove value and cannot win funding.
- **Demo-Grade Data:** The pilot ran on clean, hand-picked examples. Production data is messy, incomplete, out of date and spread across systems the pilot never touched.
- **No Evaluation:** Quality was judged by looking at a few answers. Without an evaluation set, every change to the prompt or model is a guess, and regressions go unnoticed.
- **Automating the Task, Not the Workflow:** AI sped up one step, but the people around it worked as before, so the end-to-end time barely moved.

## What the teams that get through do differently {checklist}
- **Business Owner First:** Every use case has a business owner who wants the outcome and agreed success criteria before work started.
- **Baseline Before Build:** They measured the current time, cost and quality, so the go/no-go decision is about evidence, not enthusiasm.
- **Evaluation Sets:** A set of real examples with known good answers runs on every change. Quality is a number, not an impression.
- **Risk Tier per Use Case:** Low-risk internal uses move fast; anything customer-facing or regulated gets proportionate review. Not every use case needs the same process.
- **Shared Platform:** Retrieval, evaluation, logging and cost tracking are built once and reused, so the second use case takes weeks, not months.
- **Workflow Redesign:** They changed how people work around the AI, including who reviews what and when, instead of bolting AI onto the old process.

## The operational parts nobody demos
Running GenAI in operations is operations. The model needs monitoring for quality drift, not just uptime. Prompts and retrieval sources need versioning and rollback, like any other release. Token cost needs tracking per use case, because it grows with usage in a way a software licence does not. Someone needs to be on call when the assistant gives a confidently wrong answer during an incident.

None of this is glamorous, and none of it shows up in a demo. It is also exactly what decides whether a pilot survives contact with production. The [LLMOps guide](/genai/llmops) covers the practices, and the [GenAI operations patterns talk](/talks/genai-enterprise-operations-patterns) walks through five patterns that have held up in production, with their failure modes.

## Common pitfalls {callout}
A few more traps that catch experienced teams:
- **Pilot Purgatory:** Running pilots indefinitely with no go/no-go date. Every pilot should end with a measured decision.
- **Shadow AI:** Blocking approved tools so tightly that people use unapproved ones with real data. A sanctioned tool with clear policy is safer than a ban.
- **Agents Too Early:** Jumping to autonomous agents before a simple assistant has proved reliable. Autonomy should be earned with evidence.
- **Ignoring Cost Until the Bill:** Token spend was trivial in the pilot and is not at scale. Track cost per task from day one.

## Where to start
Pick three to five use cases where judgement work is the bottleneck: incident summaries, alert triage, change-risk notes, runbook drafting. Give each a business owner, a baseline and a risk tier. Build an evaluation set before you build the assistant.

The [GenAI Adoption Framework](/genai/adoption-framework) sets out the stages from first experiments to AI as a repeatable capability, with what good looks like at each. The [GenAI Maturity Assessment](/genai/assessment) shows which of strategy, data, skills, governance, operating model and measurement will hold you back.

## FAQ {faq}
Q: Why do GenAI pilots fail to reach production?
A: Usually not because of the model. Pilots stall because they lack a business owner, a baseline to prove value, an evaluation set to measure quality, production-grade data and a redesigned workflow around the AI.

Q: How do you move a GenAI pilot into production?
A: Agree success criteria and a baseline before building, assign a risk tier, build an evaluation set, run on real data, redesign the workflow around the AI, and end the pilot with a measured go/no-go decision. A shared platform for retrieval, evaluation, logging and cost tracking makes each later use case faster.

Q: What are good first GenAI use cases in IT operations?
A: Incident summaries, alert triage, runbook drafting, change-risk notes and knowledge search over internal documentation. They are judgement-heavy, internal, easy to evaluate and low risk if a person reviews the output.

Q: How do you measure GenAI value in operations?
A: Compare against a baseline: time per task, quality of the outcome, and cost per task including tokens. Report value, cost and quality per use case, like any other investment.

> GenAI in operations rarely fails at the model. It fails at the data, the evaluation, the workflow and the owner, which is good news, because those are all things you control.
