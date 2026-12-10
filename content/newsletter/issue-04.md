Subject: The hidden cost of "good enough" architecture
Preview: Shortcuts don't cost you on day one. They cost you every day after.

---

Hi,

**Good enough, for now**

Every architecture has shortcuts. A single region "until we have customers there". A shared database "until we split the service". Manual failover "because it's never happened". Each one is a reasonable decision on the day it's made.

The trouble is that the cost doesn't arrive on that day. It arrives later, spread thin: slower changes because everything is coupled, an outage that takes hours instead of minutes, a cloud bill nobody can explain, a security review that blocks a launch. Nobody connects these back to the original decision, so the shortcut never gets revisited.

*Your example: a "temporary" architecture decision you saw still running years later.*

**Where the cost hides**

- **Reliability:** untested failover and single points of failure that only show up during an incident.
- **Security:** broad permissions and shared secrets that were "just for the prototype".
- **Cost:** oversized, always-on resources sized for a peak that rarely comes.
- **Change speed:** coupling that turns a one-team change into a three-team negotiation.

**Make shortcuts visible, not forbidden**

The answer isn't to stop taking shortcuts. It's to record them. An Architecture Decision Record takes ten minutes: the context, the options, what you chose and why, and the conditions under which you'd revisit it. Then a review once or twice a year asks one question of each: "Is the reason still true?"

**Try this on Monday**

Ask your tech leads to list the three decisions they'd most like to undo. Write an ADR for each, including what would trigger revisiting it. You'll have a prioritised architecture backlog by Friday.

**Go deeper**

- Architecture Decision Records: https://nthakur.com/articles/architecture-decision-records
- Well-Architected assessment: https://nthakur.com/architecture/assessment
- Cloud architecture: https://nthakur.com/architecture/cloud-architecture

What's the oldest "temporary" decision in your stack? I'd love to hear it.

Naval

---
You're receiving this because you subscribed at nthakur.com. Reply "unsubscribe" and I'll remove you.
