---
title: Threat Modelling in a Sprint: STRIDE Without the Ceremony
subtitle: Threat modelling does not need a workshop, a specialist or a week. A one-hour version that fits inside a normal sprint, and still finds the flaws that matter.
slug: threat-modelling-in-a-sprint
tag: SecOps
date: 2026-12-15
keywords: shift left security framework, threat modeling, stride threat model, lightweight threat modelling, secure design, devsecops threat modeling, agile threat modeling
---

## Why teams skip it
Most engineering teams agree that threat modelling is worth doing. Very few do it regularly. The reason is usually the ceremony: a formal workshop, a specialist who is booked weeks ahead, a long template, a diagram tool nobody knows, and a report that is out of date by the next sprint.

So it happens once, for a big launch, and then never again. Meanwhile the design changes every sprint, and the flaws that cost the most, such as broken authorisation, trusted inputs that should not be trusted and data flowing where it should not, are design flaws, not coding mistakes. Scanners will not find them later.

A typical case: a team adds a webhook so a partner can notify them when an order ships. It is a small story, two days of work. Nobody asks who else could call that endpoint, so it accepts any request that looks right. A week after release, someone discovers they can mark any order as shipped. Five minutes of "who could pretend to be the partner?" during refinement would have caught it.

The fix is not to make threat modelling more rigorous. It is to make it small enough to do every time the design changes.

## The four questions
Almost every threat modelling method comes down to four questions, popularised by Adam Shostack. **What are we working on?** Sketch the change: components, data flows and trust boundaries. **What can go wrong?** Walk the sketch through a checklist such as STRIDE. **What are we going to do about it?** Mitigate, accept, transfer or avoid each threat. **Did we do a good enough job?** Check the result, and revisit it when the design changes.

Answered in an hour, for one story or feature, those questions find most of what a week-long workshop would.

## STRIDE in one pass {grid}
- **Spoofing:** Can someone pretend to be another user or service? Check how each caller is authenticated, especially machine-to-machine calls.
- **Tampering:** Can data or code be changed in transit or at rest? Check integrity on inputs, messages and anything you deploy.
- **Repudiation:** Could someone deny an action they took? Check that important actions are logged with who, what and when.
- **Information Disclosure:** Can someone see data they should not? Check authorisation on every object, error messages and logs.
- **Denial of Service:** Can someone exhaust a resource? Check rate limits, timeouts and expensive operations reachable by anyone.
- **Elevation of Privilege:** Can someone gain rights they should not have? Check role checks, admin paths and anything that runs with broad permissions.

## Fitting it into a sprint {checklist}
- **Trigger on Change:** Model when a story adds a new endpoint, data flow, integration, or a change to who can do what. Skip it for changes that do none of these.
- **Do It in Refinement:** Fifteen minutes during backlog refinement for small stories; an hour for a new feature or service.
- **Whiteboard, Not Tooling:** A photo of a whiteboard sketch is enough. Draw the boxes, the arrows and the trust boundaries.
- **Threats Become Stories:** Each threat you decide to mitigate becomes acceptance criteria or a story in the backlog, so it is tracked like any other work.
- **Security as Coach:** A security engineer joins occasionally to coach, not to approve every model. The team owns its own threat model.
- **Revisit After Incidents:** When something goes wrong, check whether the model missed it, and update the checklist you use.

## Common pitfalls {callout}
These are the ways lightweight threat modelling goes wrong:
- **Boiling the Ocean:** Trying to model the whole system at once. Model the change in front of you; the full picture builds up over time.
- **Threats Without Owners:** A list of threats that never becomes backlog items changes nothing.
- **Only the Happy Path:** Modelling how the feature should be used, not how it could be abused. Ask what an attacker, a careless user and a broken dependency would do.
- **Specialist Dependency:** If only the security team can run a session, it will not happen often enough. Teach the team to run it.

## Where to start
Pick the next story in your backlog that adds an endpoint or a new data flow. In refinement, sketch it, walk it through STRIDE and turn anything worrying into acceptance criteria. That is a threat model.

The [Threat Modelling guide](/secops/threat-modeling) explains the four questions, STRIDE and data-flow diagrams in more depth. The [DevSecOps Playbook](/secops/devsecops-playbook) shows where threat modelling fits alongside scanning and testing, and the [SecOps Maturity Assessment](/secops/assessment) shows where your security practice stands.

## FAQ {faq}
Q: What is lightweight threat modelling?
A: Threat modelling done in small, frequent sessions by the team building the system, usually during backlog refinement. It uses the four questions (what are we working on, what can go wrong, what will we do about it, did we do a good job) and a checklist such as STRIDE, without formal workshops or heavy tooling.

Q: What does STRIDE stand for?
A: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service and Elevation of privilege. It is a checklist of threat types to walk each data flow and trust boundary through.

Q: How long should a threat model take?
A: Around fifteen minutes for a small story that adds an endpoint or data flow, and about an hour for a new feature or service. The key is doing it every time the design changes, not making each session longer.

Q: Who should run threat modelling?
A: The team building the system. Security specialists are most useful as coaches who join occasionally and help the team improve, rather than as gatekeepers for every session.

> The best threat model is small, frequent and owned by the team. An hour at the whiteboard beats a perfect model nobody has time to write.
