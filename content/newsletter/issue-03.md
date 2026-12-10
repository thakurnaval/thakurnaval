Subject: Measuring DevOps maturity without gaming the metrics
Preview: When a measure becomes a target, it stops being a good measure. Here's how to avoid that.

---

Hi,

**Goodhart's Law, in a pipeline**

"When a measure becomes a target, it ceases to be a good measure." Every engineering leader who has put deployment frequency on a dashboard has seen it happen. Teams split changes into trivial commits. Lead time drops because the clock starts later. Change failure rate improves because fewer things are called failures.

Nobody is being dishonest. People optimise for what they're judged on. The problem is using metrics to judge rather than to learn.

*Your example: a metric you saw gamed, and how you noticed.*

**Four rules that keep metrics honest**

1. **Measure in pairs.** Speed with stability: deployment frequency alongside change failure rate, lead time alongside time to restore. Gaming one usually shows up in the other.
2. **Teams own their own numbers.** Share them for learning, never rank teams against each other. The moment metrics appear in performance reviews, they stop telling the truth.
3. **Trend over target.** Ask "are we improving?" not "did we hit 10 deploys a day?" The direction matters more than the number.
4. **Ask before you measure.** Every metric should answer a question someone actually has. If nobody would change a decision based on it, stop collecting it.

**Maturity is more than four numbers**

The DORA keys tell you how well you deliver. They don't tell you whether your security is built in, whether your cost is visible, or whether your teams are healthy. A maturity assessment looks across practices, so a team can see where it's strong and where one weak area holds everything else back.

**Try this on Monday**

Take your current engineering dashboard. For each metric, write down the decision it informs. Delete any metric with a blank.

**Go deeper**

- DevOps Maturity Assessment (16 questions): https://nthakur.com/devops/assessment
- Goodhart's Law: https://nthakur.com/explore/mental-models/goodharts-law
- Team health check toolkit: https://nthakur.com/explore/toolkits/team-health-check

Which metric would you remove from your dashboard first? Reply and tell me.

Naval

---
You're receiving this because you subscribed at nthakur.com. Reply "unsubscribe" and I'll remove you.
