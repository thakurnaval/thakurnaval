---
title: LLMOps in Practice: Versioning, Evaluating and Rolling Back Models
subtitle: An LLM feature can get worse without a single line of your code changing. How to version, evaluate and roll back the parts of an AI system that traditional release practice does not cover.
slug: llmops-in-practice
tag: GenAI
date: 2026-12-15
keywords: llmops framework, llmops, llm evaluation, prompt versioning, llm rollback, llm in production, genai operations, model release management
---

## The release you did not ship
Traditional software changes when you deploy it. An LLM feature can change when you do nothing at all. The provider updates the model behind an alias. Someone edits a prompt in a configuration screen. The documents your retrieval system draws on are updated, or go stale. Any of these can change what users see, and none of them goes through your release pipeline.

A typical case: a support assistant has worked well for months. A model version update lands behind the same model name. Answers become longer and more hedged, and the assistant starts declining questions it used to answer. Nothing in the code changed, so no test failed and no alert fired. The team finds out from customer complaints a week later, and then cannot easily say which change caused it or how to go back.

**LLMOps** is the practice of treating every part of an AI feature that can change its behaviour as a release, with the same discipline you apply to code: versioning, testing, staged rollout and a quick way back.

## What has to be versioned {grid}
- **Model Version:** Pin an exact model version, not a floating alias. Upgrade deliberately, as a release, after evaluation.
- **Prompts:** System prompts and templates live in version control, reviewed like code, not edited in a console.
- **Retrieval Sources:** The documents, index and chunking settings behind retrieval. A re-index is a release.
- **Parameters:** Temperature, token limits, tool definitions and routing rules all change behaviour and belong with the release.
- **Guardrails:** Input and output filters, safety policies and blocked topics, versioned with the rest.
- **Evaluation Sets:** The tests themselves. When you change what "good" means, record it.

## Evaluation is the test suite
You cannot unit-test an LLM's answer for an exact string, but you can test whether it is good enough. An evaluation set is a collection of real inputs with known good answers, or clear criteria for a good answer, that runs on every change.

Start with fifty to a hundred real examples, drawn from production where you can, including the awkward ones that went wrong before. Score them with a mix of methods: exact checks where possible (did it cite a source, did it refuse what it should refuse, is the format valid), a model-based judge for quality, and human review of a sample. Track the score over time, by version.

The rule that makes this work is simple: **no change ships without an evaluation run**, whether it is a prompt edit, a model upgrade or a re-index. If the score drops, the change does not go out.

## Releasing and rolling back {checklist}
- **Shadow First:** Run a new model or prompt alongside the current one on real traffic, compare outputs, and only then switch users over.
- **Staged Rollout:** Send a small share of traffic to the new version, watch quality and cost, then widen.
- **One-Step Rollback:** Because everything is versioned together, going back is a configuration change, not an investigation.
- **Quality Monitoring:** Track signals in production: user feedback, refusal rate, answer length, escalations to people and evaluation scores on sampled traffic.
- **Cost per Request:** Monitor tokens and cost per request by version. A "better" model that doubles cost is a business decision.
- **Traces:** Log inputs, retrieved context, outputs and versions for each request, within your data policies, so any bad answer can be explained.

## Common pitfalls {callout}
These are the patterns that make LLM features fragile in production:
- **Floating Model Aliases:** Using "latest" means someone else decides when your feature changes.
- **Console Prompt Edits:** Prompts edited live in a vendor console have no review, no history and no rollback.
- **Evaluating by Eye:** Looking at five answers after a change is not evaluation. Regressions hide in the cases you did not check.
- **Ignoring Retrieval:** Most answer-quality problems in retrieval-based systems are retrieval problems. Version and evaluate the index, not just the model.
- **No Owner:** If nobody owns the evaluation set, it goes stale and stops catching regressions.

## Where to start
Put prompts and parameters in version control and pin your model version this week. Build a first evaluation set of fifty real examples. Then make an evaluation run part of every change, and add staged rollout for model upgrades.

The [LLMOps guide](/genai/llmops) covers the practices in more depth, and [AI in the SDLC: deployment](/ai-sdlc/deployment) shows how releasing AI features fits into delivery. To see where your GenAI practice stands, take the [GenAI Maturity Assessment](/genai/assessment).

## FAQ {faq}
Q: What is LLMOps?
A: LLMOps is the set of practices for running large language model features in production: versioning models, prompts, retrieval sources and parameters; evaluating every change against a test set; releasing with shadow and staged rollouts; monitoring quality and cost; and rolling back quickly.

Q: How do you version an LLM application?
A: Pin an exact model version, keep prompts, parameters, tool definitions and guardrails in version control, and treat retrieval indexes as versioned artefacts. Release them together so the whole configuration can be rolled back in one step.

Q: How do you evaluate LLM output?
A: Build an evaluation set of real inputs with known good answers or clear criteria. Score them with exact checks where possible, a model-based judge for quality and human review of a sample, and run it on every change.

Q: How do you roll back a bad model release?
A: If the model version, prompts and parameters are versioned together, rollback is a configuration change back to the previous version. Staged rollouts and quality monitoring make it possible to spot a regression and roll back before most users see it.

> An LLM feature can change without a deploy. LLMOps makes every change a release: versioned, evaluated, rolled out in stages and easy to undo.
