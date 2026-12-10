# The CognitiveOps Brief: issue drafts

The first six issues. One issue every two weeks, under five minutes to read.

**Each file is both the email and the web page.** `pages/newsletter/newsletterIssues.ts` builds `/newsletter/<slug>` from it, so edit the file once and both stay in step. The web version leaves out the greeting, the sign-off, the closing "reply" question, the unsubscribe footer and any `*Your example: ...*` note. To add issue 7, create `issue-07.md` in the same format and add one line to `SOURCES` in that file, plus its route in `vite.config.ts` (`SITEMAP_ROUTES`).

| # | File | Subject | Pairs with |
|---|------|---------|-----------|
| 1 | [issue-01.md](issue-01.md) | From DevOps to CognitiveOps: what changes, really? | Article `/articles/devops-to-cognitiveops` |
| 2 | [issue-02.md](issue-02.md) | Why FinOps stalls after the first savings win | `/finops/culture`, FinOps Cost Review toolkit |
| 3 | [issue-03.md](issue-03.md) | Measuring DevOps maturity without gaming the metrics | DevOps assessment, Goodhart's Law |
| 4 | [issue-04.md](issue-04.md) | The hidden cost of "good enough" architecture | Well-Architected assessment, ADRs |
| 5 | [issue-05.md](issue-05.md) | What teams get wrong about GenAI in operations | GenAI assessment, AI use-case toolkit |
| 6 | [issue-06.md](issue-06.md) | The real ROI of Well-Architected reviews | Well-Architected assessment |

**Before sending each one**
- Add one real example from your own work where the draft says *Your example*. That line is what makes the issue yours; without it, it reads like generic content. Remove the marker before sending.
- Publish as a LinkedIn newsletter edition, linking back to the issue page on nthakur.com.
- Send to the email list once there is a proper email platform ([#34](https://github.com/thakurnaval/thakurnaval/issues/34)).
- Tick the issue in [#22](https://github.com/thakurnaval/thakurnaval/issues/22).

Format: plain text with links, so it renders the same in every mail client.
