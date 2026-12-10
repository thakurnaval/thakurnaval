Subject: Why FinOps stalls after the first savings win
Preview: The first 20% is easy. Keeping it is a culture problem, not a tooling one.

---

Hi,

**The first win is the easy one**

Almost every FinOps programme starts the same way. Someone runs a cost report, finds idle resources, oversized instances and forgotten environments, and the bill drops. Everyone celebrates.

Six months later, spend has crept back. Not because the clean-up was wrong, but because nothing about how engineers make decisions changed. The waste was a symptom. The cause was that cost was invisible at the moment of decision.

*Your example: what happened after a first savings win you were part of.*

**Three reasons programmes stall**

1. **Finance owns cost; engineering owns architecture.** The people who can change the bill never see it in a form they can act on.
2. **Reports describe last month.** By the time a report shows a spike, the design that caused it has shipped.
3. **No unit economics.** "We spent more" is meaningless if the business grew. Cost per customer, per transaction or per environment tells you whether you got more efficient.

**What the programmes that last do differently**

They make cost an engineering metric. Each team sees its own spend, weekly, next to its delivery metrics. Cost is reviewed in the same meeting as reliability. New designs include an estimated running cost on the pull request. And there's a short, regular review with a fixed agenda, not a heroic annual clean-up.

**Try this on Monday**

Book a 30-minute monthly cost review with each team lead. Three questions only: What changed? Why? What are we doing about it? The FinOps Cost Review toolkit has the agenda and a one-page template.

**Go deeper**

- FinOps culture: https://nthakur.com/finops/culture
- Monthly cost review toolkit: https://nthakur.com/explore/toolkits/finops-cost-review
- Unit economics: https://nthakur.com/finops/unit-economics
- 30 Days of FinOps (free guide): https://nthakur.com/finops/30-day-guide

What's the one cost metric your engineers actually look at? Hit reply.

Naval

---
You're receiving this because you subscribed at nthakur.com. Reply "unsubscribe" and I'll remove you.
