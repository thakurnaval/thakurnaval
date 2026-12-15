# Naval Thakur — Master Action Plan
*Last updated: 14 December 2026*

This file holds the plan: priorities, status and decisions across the website, LinkedIn, content, assessments and newsletter. **Open to-dos live in [GitHub Issues](https://github.com/thakurnaval/thakurnaval/issues) on the project board nThakur-dot-com**, labelled `site`, `content`, `needs-naval`, `tech-debt`, `performance` and `later`. A pull request closes its issue; this file links to the issues instead of repeating them.

---

## Quick Status

| Area | Status |
|------|--------|
| Website — core platform | ✅ Complete |
| Website — social proof | ⏳ No real testimonials yet: placeholder quotes removed from the home page (Dec 2026) · [#25](https://github.com/thakurnaval/thakurnaval/issues/25) |
| Website — assessments | ✅ All 8 built + hub page at `/assessments` |
| Website — assessment separation | ✅ DevOps standalone · CognitiveOps standalone at `/cognitiveops/assessment` |
| Website — SEO/AEO | ✅ FAQPage + Article JSON-LD on all 4 articles · HowTo on 2 articles |
| Website — nav & discoverability | ✅ Assessment CTAs on all section pages + nav dropdown |
| Website — newsletter archive | ✅ Newsletter page built at `/newsletter` · 6 upcoming issues listed |
| Website — Sessionize integration | ✅ Added to Talks page + WorkWithMe page |
| LinkedIn — tagline & About | ✅ Content ready — apply manually |
| LinkedIn — Featured section | 🔲 Not updated · [#29](https://github.com/thakurnaval/thakurnaval/issues/29) |
| Content publishing | ✅ 23 articles live (7 Nov 2026 articles approved; 12 in Dec 2026). The 10 backlog articles published in Dec 2026 uses typical examples where Naval's own were planned: swap them in when ready — next titles in `ARTICLE_BACKLOG.md` |
| Website — brand | ✅ DevOpsism emblem as logo and favicon; profile photo at `gallery/profile.jpg`; unused images removed |
| Newsletter issues | 🟡 Issues 1–6 drafted in `content/newsletter/` (Dec 2026) — none sent · [#22](https://github.com/thakurnaval/thakurnaval/issues/22) |
| Conference CFP | 🔲 Not submitted · [#24](https://github.com/thakurnaval/thakurnaval/issues/24) · [#30](https://github.com/thakurnaval/thakurnaval/issues/30) |
| Speaker profile (Sessionize) | ✅ Profile live + `SpeakerProfile.md` created |
| CI/CD pipeline | ✅ Pipeline verified · Actions bumped to Node.js 24-compatible versions · `id: deploy` fix applied |
| AUTHORITY_PLAN.md | ✅ Created — full authority building strategy across all 5 channels |
| Website — digital products (Tier 1) | ✅ All 5 Tier 1 products live — CognitiveOps Playbook, 30 Days of FinOps, DevOps Roadmap, FinOps Cert Prep, 7 Cs of DevOps |
| Website — digital products (Tier 2 free) | ✅ AI-Native SDLC Field Guide, DevSecOps Playbook, GenAI Adoption Framework, Terraform & Bicep templates (Nov 2026) |
| Website — Free Resources hub | ✅ `/resources` lists every guide, template, assessment and library; in the Insights menu |
| Website — assessment results | ✅ Pillar-by-pillar plans (80) in DevOps, FinOps, SecOps, GenAI and CognitiveOps results and PDFs |
| Website — mental models | ✅ 261 models and tools and 136 cognitive biases, each with its own page; every model page is a ready reckoner (sections + figure on 233); Tool Selector; Practitioner's 25; 7 toolkits · next: bias–model pairs [#15](https://github.com/thakurnaval/thakurnaval/issues/15), then bias pages as ready reckoners |
| Website — CognitiveOps depth | ✅ A page per layer (`/cognitiveops/layers/*`), comparison matrix; Agentic DevOps model, gated playbook, kit interest capture (Dec 2026) · paid kit [#36](https://github.com/thakurnaval/thakurnaval/issues/36) |
| Website — performance | ✅ Bundle split per route (Dec 2026); Lighthouse re-run [#13](https://github.com/thakurnaval/thakurnaval/issues/13) |
| Website — tech debt | 🟡 Done in PR #52 (Dec 2026): one constant for the form URL [#17](https://github.com/thakurnaval/thakurnaval/issues/17), and forms report real failures [#18](https://github.com/thakurnaval/thakurnaval/issues/18) · **Next up:** ESLint [#19](https://github.com/thakurnaval/thakurnaval/issues/19) |
| Off-site — recognition and Topmate | 🔲 MVP nomination [#31](https://github.com/thakurnaval/thakurnaval/issues/31) (due now) · Top Voice [#39](https://github.com/thakurnaval/thakurnaval/issues/39) · Nasscom [#40](https://github.com/thakurnaval/thakurnaval/issues/40) · Gartner Peer Insights [#41](https://github.com/thakurnaval/thakurnaval/issues/41) · GDE, FinOps Foundation Fellow, Forbes Technology Council [#50](https://github.com/thakurnaval/thakurnaval/issues/50) · Topmate profile [#32](https://github.com/thakurnaval/thakurnaval/issues/32) |
| Off-site — X and LinkedIn Newsletter | 🔲 Pinned CognitiveOps thread on X [#48](https://github.com/thakurnaval/thakurnaval/issues/48) · LinkedIn Newsletter mirroring the email issues [#49](https://github.com/thakurnaval/thakurnaval/issues/49) |
| Website — premium report | 🟡 Interest capture live at `/cognitiveops/premium-report`; build on first customer request |
| Website — DevOpsism page | ✅ Book page + early-reader list at `/devopsism` |
| Website — projects | ✅ GaadiGanit live at gg.nthakur.com; home page shows 4 projects |
| Website — security & ops | ✅ Dependabot high/moderate fixed (React Router 7, Vite 7.3.8); Cloud Run 5xx email alert; all services scale to zero |
| Website — privacy & consent | ✅ `/privacy` policy (DPDP Act + GDPR), analytics consent banner, privacy note on all 18 forms |
| Website — measurement | ✅ GA4 `generate_lead` + `file_download` events (consent-gated); setup and monthly review in `MEASUREMENT.md` |
| Website — performance & checks | ✅ Compiled Tailwind, HSTS + enforcing CSP, real 404s, pages hydrate instead of re-rendering; 650 Playwright tests (smoke, accessibility, CSP + hydration on every page) run in CI after merge, before deploy. PR checks are CodeQL only, so run `npx playwright test` locally before merging |

---

## 1 — Website: Remaining Build Work

### P0 — Real Testimonials ⏳ OPEN
The quotes that were on the home page were placeholders with invented attributions, so they were removed in Dec 2026 along with the `Testimonials` component. Bring the section back only with real, permissioned quotes.
- → Tracked in [#25](https://github.com/thakurnaval/thakurnaval/issues/25)

### P2 — Project Logos (BookEx + TrueNorth) ✅ COMPLETE
- [x] Logos in `public/assets/img/gallery/` and wired into `PROJECTS` (see Completed table)
- [x] GaadiGanit logo added (Nov 2026)

### P1 — Mental Models & Toolkits ✅ COMPLETE (Nov 2026)
- [x] Library organised by situation ("What are you trying to do?"), each model linkable (`/explore/mental-models#slug`)
- [x] Practitioner's 25 pinned with "How I use it" notes (`pages/explore/practitioners25.ts`)
- [x] "More detail" (when to use, how to apply, watch out for, related) for all 214 models (`pages/explore/modelDetails.ts`)
- [x] Library trimmed from 233 to 210 (5 duplicates merged, 18 weak fits removed)
- [x] Toolkits: Incident Review, Architecture Decisions, Platform Strategy, Better Reviews and Meetings (`pages/explore/toolkitData.ts`)
- [x] "Generate ideas" strengthened (5 to 9 models): Brainstorming, Crazy 8s, How Might We, Design Thinking
- [x] 3 more toolkits (Nov 2026): FinOps cost review, AI use-case selection, team health check. 7 in total.
- [x] **Memory Jogger tools (Dec 2026, PR #45):** 21 quality and planning tools added (check sheet, run chart, control chart, histogram, scatter, Pareto chart, Gantt, force field, interrelationship digraph, matrix, radar, affinity, tree, PDPC, NGT, multivoting, flowchart and others), 7 existing pages expanded, and a **Tool Selector** at `/explore/tool-selector`. About 40 figures redrawn from the book's ready reckoners with original software-team examples; toolkits link the new tools at the matching steps.
- [x] **Every model page is a ready reckoner (Dec 2026, PR #46–#47):** all 261 pages have When to use it, What it does for you, How to do it, How to read it, Variations, Tips, Watch out for and Related; 233 have a figure built from 13 reusable templates (`pages/explore/modelFigures.tsx`, content in `pages/explore/enrich/`).

### P1 — Biases ⏳ NEXT
- → Pair each bias with the models that counter it, shown both ways: [#15](https://github.com/thakurnaval/thakurnaval/issues/15). Today only 56 of the 136 biases link to any model, and model pages show no biases.
- Then give the 136 bias pages the same ready-reckoner treatment as the model pages (sections and a figure each). *Proposed Dec 2026; no issue yet.*

### Reference material
- Book photos, PDFs and images for repurposing go in `Requirements/references/`. Its own `.gitignore` keeps everything there out of the public repo. Repurpose with original examples and our own words; never copy.

### P3 — Newsletter Archive Page ✅ COMPLETE
- [x] Create `/newsletter` route and page (`pages/Newsletter.tsx`)
- [x] Add 6 published issue entries (see Section 4 for topics)
- [x] Define repeatable issue layout for site display
- [x] Add route to `App.tsx` and navigation if appropriate

### P3 — Assessment Engine ✅ COMPLETE
All 8 assessments built and live. Hub page at `/assessments` added to nav. DevOps and CognitiveOps are now separate standalone assessments.

| Assessment | Route | Status | Notes |
|------------|-------|--------|-------|
| CognitiveOps Maturity (DevOps+SecOps+FinOps+GenAI) | `/cognitiveops/assessment` | ✅ Built | Flagship 4-domain assessment. Email gate, PDF, 13 questions, Manual→Cognitive layers |
| DevOps Maturity Assessment | `/devops/assessment` | ✅ Built | DevOps-only. 4 pillars × 4 questions, 16 total, Reactive→Elite layers |
| Agile Maturity Assessment | `/agile/assessment` | ✅ Built | 4 pillars × 4 questions, 16 total |
| FinOps Maturity Assessment | `/finops/assessment` | ✅ Built | 4 pillars × 4 questions, 16 total |
| Cloud Security / SecOps Assessment | `/secops/assessment` | ✅ Built | 4 pillars × 4 questions, 16 total |
| GenAI Readiness Assessment | `/genai/assessment` | ✅ Built | 4 pillars × 4 questions, 16 total |
| Well-Architected Framework Assessment | `/architecture/assessment` | ✅ Built | 5 pillars × 3 questions, 15 total |
| Project Management Assessment | `/pm/assessment` | ✅ Built | 4 pillars × 4 questions, 16 total |
| Assessments Hub | `/assessments` | ✅ Built | 8-card grid, nav link, section CTAs |

---

## 2 — LinkedIn: Manual Actions

### Immediate (this week)
- [x] Apply the new tagline: *"Transforming Enterprises Through DevSecOps, FinOps & GenAI | Practice Manager, SLB | Thought Leader & Practitioner | 39+ Certifications | 3,500+ Followers | nThakur.com"*
- [x] Apply the new About section (rewritten version from April 2026 session)
- → Tracked in [#29](https://github.com/thakurnaval/thakurnaval/issues/29)

### Testimonials / Social Proof
- → Tracked in [#29](https://github.com/thakurnaval/thakurnaval/issues/29)

---

## 3 — Content Publishing

### Articles — 23 Published ✅
- BecomingFinOpsCertifiedPractitioner
- CloudComputingFundamentals
- GamifyingDevOpsPipeline
- SecOpsBridgingTheGap
- Nov 2026, one per toolkit (sources in `content/articles/*.md`, regenerate with `node scripts/generate-article.mjs`): BlamelessIncidentReview, ArchitectureDecisionRecords, PlatformEngineeringStrategy, BetterTechnicalReviewsAndMeetings, MonthlyFinopsCostReview, ChoosingAiUseCases, TeamHealthCheck. *(Reviewed and approved by Naval, 25 Nov 2026.)*
- Dec 2026: DevopsToCognitiveops, SelfHealingPipelines, CognitiveDevsecopsSecurityThatReasons, FinopsAfterFirstSavingsWin, MeasureDevopsMaturityWithoutGaming, GenaiInOperationsMistakes, AutonomySliderCodingAgents, CognitiveopsLayerMisdiagnoses, HiddenCostGoodEnoughCloudArchitecture, ThreatModellingInASprint, LlmopsInPractice, UnitEconomicsForEngineers. *(The last ten use typical examples; Naval's own examples, listed in the backlog's old "Needs from Naval" column, can replace them.)*

### Next Articles — Keep the Cadence
- → Tracked in [#20](https://github.com/thakurnaval/thakurnaval/issues/20) · [#21](https://github.com/thakurnaval/thakurnaval/issues/21)
- Titles, order and search targets for future articles: **`ARTICLE_BACKLOG.md`** (38 titles, about 19 months at 2 a month, including 7 on AI-native engineering and 6 on AI tooling ecosystems and tokenomics). Write from the top.

### Ongoing Content Cadence

| Format | Frequency | Platform | Owner |
|--------|-----------|----------|-------|
| Long-form article | 2x / month | nthakur.com | Naval |
| LinkedIn post | 3x / week | LinkedIn | Naval |
| X (Twitter) post | 1x / day | X @nthakur_dot_com | Naval |
| Newsletter issue | Bi-weekly | Email list | Naval |
| YouTube video | 2x / month | YouTube @nthakur | Naval |

**LinkedIn post rhythm:**
- **Monday** — Practitioner insight ("Here's what I learned doing X at SLB...")
- **Wednesday** — Framework or visual (repurpose site content as carousel)
- **Friday** — Community/mentorship ("I reviewed 20 DevOps CVs this month. Here's what I keep seeing...")

**X post rhythm:**
- Short-form takes on DevOps, FinOps, GenAI, and CognitiveOps
- Repurpose LinkedIn posts as threads (split into 3–5 tweets)
- Engage with FinOps Foundation, CNCF, and DevOps community accounts
- Pin thread: CognitiveOps Maturity Model overview → link to nthakur.com/cognitiveops · [#48](https://github.com/thakurnaval/thakurnaval/issues/48)

**YouTube rhythm (2x / month):**
- **Format A — Screen-record explainer** (8–12 min): Walk through a topic with slides or the website open. E.g., "How to use the CognitiveOps Maturity Model in your org"
- **Format B — Whiteboard / talking head** (5–8 min): One concept, no slides. E.g., "Why FinOps fails after the first savings win"
- **Repurpose cadence**: Each newsletter issue → YouTube explainer → LinkedIn clip → X thread
- **SEO hook**: Title cards as "[Topic] Explained for Engineering Leaders" — targets the same AEO/SEO keywords as nthakur.com pages
- **Playlist structure**: CognitiveOps Series · DevOps Maturity · FinOps Practitioner · GenAI in the Enterprise
- **CTA in every video**: Subscribe + link to free assessment at nthakur.com/assessments

### YouTube channel launch — when ready *(parked; reviewed 25 Nov 2026)*
The old DevOpsism channel art and 39-second intro video were reviewed and deleted from the site. Recreate them before launch:
- → Tracked in [#33](https://github.com/thakurnaval/thakurnaval/issues/33)

---

## 4 — Newsletter: The CognitiveOps Brief

Six draft topics are ready. The goal is one issue every 2 weeks, under 5 minutes to read.

### Draft Issues
- → Tracked in [#22](https://github.com/thakurnaval/thakurnaval/issues/22)

**Issue template:**
1. Subject line
2. Short framing intro
3. 3–5 practical takeaways
4. One example or lesson from the field
5. One CTA (reply, subscribe, or book time)

**Build tasks:**
- → Tracked in [#22](https://github.com/thakurnaval/thakurnaval/issues/22)
- → LinkedIn Newsletter, posted 48 hours after each email issue: [#49](https://github.com/thakurnaval/thakurnaval/issues/49)
- [x] Add newsletter archive page to site (see Section 1 P3)

---

## 5 — Speaking & Conference CFPs

### Sessionize Profile
- ✅ Profile live at https://sessionize.com/nthakur/
- ✅ Link added to Talks page and WorkWithMe page on nthakur.com
- ✅ 8 sessions catalogued in `Requirements/SpeakerProfile.md`

### Target Events (pick 1–2 this year)
- → Tracked in [#24](https://github.com/thakurnaval/thakurnaval/issues/24) · [#30](https://github.com/thakurnaval/thakurnaval/issues/30)

**Suggested CFP angle:** *"From DevOps to CognitiveOps: What the Next 5 Years Look Like"*  
This positions Naval as ahead of the industry conversation rather than reporting on it.

---

## 6 — Digital Products (Revenue / Lead Gen)

Ordered by effort-to-impact. Build Tier 1 first — these come directly from existing site content.

### Tier 1 — Build from existing content (low effort)
- [x] **CognitiveOps Playbook** — Compile `/cognitiveops` + assessment content into a 20-page PDF. Gate with email. Free lead magnet.
- [x] **30 Days of FinOps Guide** — Compile FinOps pages into daily challenge PDF. Email gate. Live at `/finops/30-day-guide`.
- [x] **DevOps Roadmap PDF** — Visual one-page version of the DevOps maturity content. Email gate. Live at `/devops/roadmap-guide`.
- [x] **FinOps Cert Prep Pack** — Compile FinOps exam-relevant content into study pack. Email gate. Live at `/finops/cert-prep`.
- [x] **7 Cs of DevOps Mini-Guide** — Based on the 2018 internal session. Short, shareable PDF. Live at `/devops/7cs`.

### Tier 2 — Medium effort
- → Tracked in [#35](https://github.com/thakurnaval/thakurnaval/issues/35)
- [x] **DevSecOps Playbook** — Free, email-gated 6-page PDF. Live at `/secops/devsecops-playbook` (Nov 2026).
- [x] **GenAI Adoption Framework for Enterprise Teams** — Free, email-gated 5-page PDF. Live at `/genai/adoption-framework` (Nov 2026).
- [x] **IaC Starter Templates** — Five Terraform/Bicep/GitHub Actions starters with copy and download, email-gated. Live at `/architecture/iac-templates` (Nov 2026).
- [x] **AI-Native SDLC Field Guide** — Original 7-page guide with on-page readiness check; credits Anthropic's playbook as further reading. Live at `/ai-sdlc/field-guide` (Nov 2026).
- [x] **Detailed assessment results** — Pillar-by-pillar plans in the five flagship assessments (results screen and PDF).

### Tier 3 — Courses (high effort, recurring revenue)
- → Tracked in [#37](https://github.com/thakurnaval/thakurnaval/issues/37)

### Tier 4 — Subscription / Community (ongoing)
- → Tracked in [#37](https://github.com/thakurnaval/thakurnaval/issues/37)

**Recommended sequence:** Playbook → 30 Days of FinOps → FinOps Cert Prep → Premium Report → Paid Newsletter

---

## 7 — Book: DevOpsism

A practitioner-first book on DevOps culture, philosophy, and execution — written for engineering leaders who are tired of frameworks that work in theory but fail in production.

### Working Title
**DevOpsism** — *The Practitioner's Manifesto for Modern Engineering Organisations*

### Core Premise
DevOps is not a toolchain. It is not a job title. It is an operating philosophy — and most organisations have bought the tools without adopting the philosophy. DevOpsism is the honest practitioner's guide to what DevOps actually requires, what it actually looks like when it works, and how to get there without lying to yourself about your current state.

### Target Audience
- Engineering managers and directors making the transition from tactical to strategic leadership
- Senior DevOps practitioners who want to lead transformation, not just implement pipelines
- CTOs and VPs evaluating whether their organisation is genuinely agile or performing agility

### Outline (Draft)

| # | Chapter | Core Idea |
|---|---------|-----------|
| 1 | The Philosophy Before the Pipeline | DevOps is a culture first. Tools are the output, not the input. |
| 2 | The 7 Cs in Practice | Continuous Integration through Continuous Feedback — what each C actually costs to do right |
| 3 | The CognitiveOps Maturity Model | The four layers: Manual → Automated → Intelligent → Autonomous. Where you are and how to move. |
| 4 | Why Enterprise Agile Transformations Fail | Structural and incentive mismatches that guarantee failure above the team level |
| 5 | FinOps by Design | Cloud cost accountability built into engineering culture, not bolted on by finance |
| 6 | Security as a First-Class Concern | DevSecOps without the security theatre |
| 7 | GenAI in the Engineering Organisation | What actually changes, what stays the same, and how to avoid the hype traps |
| 8 | Seven Habits of Highly Effective DevOps Teams | The behavioural patterns that separate high-performing teams from firefighting teams |
| 9 | The Honest Debrief | What doesn't work, what I got wrong, and what I'd tell my earlier self |
| 10 | The Practitioner's Manifesto | A closing statement of principles — written to be argued with, not followed blindly |

### Action Items

- → Tracked in [#23](https://github.com/thakurnaval/thakurnaval/issues/23)
- [x] Register nthakur.com/devopsism page — live early as a book-in-progress page with outline and early-reader list (Nov 2026)

### Notes
- Draw heavily from the SpeakerProfile.md abstracts — each session abstract is essentially a chapter outline
- The CognitiveOps Maturity Model is the intellectual centrepiece; the book should make it the canonical reference
- Tone: practitioner-first, honest, no consulting-speak, willing to name failures

---

## 8 — Next Phase: Website Foundations (proposed Nov 2026)

The site now has a lot of free content and lead capture. The next phase is making sure it is legally sound, measurable, fast, and that leads turn into relationships. Social channels are tracked separately (Sections 2, 3, AUTHORITY_PLAN.md).

### P0 — Privacy and consent
- [x] Add a Privacy Policy page (`/privacy`): what is collected (emails, assessment answers, phone on the contact form, GA4 analytics), why, where it is stored (Google Sheets via Apps Script), retention, and how to request deletion. Cover India's DPDP Act 2023 and GDPR for EU visitors.
- [x] Cookie/analytics consent banner — GA4 loads only after "Accept analytics" (Consent Mode); "Cookie settings" in the footer.
- [x] Consent wording under every email form (18 forms), linking to the privacy policy.
- → Tracked in [#27](https://github.com/thakurnaval/thakurnaval/issues/27)
- [x] Privacy Policy wording reviewed and approved by Naval (25 Nov 2026).

### PARKED — Email that actually nurtures leads *(until 50 leads or newsletter sign-ups; decided 24 Nov 2026)*
- → Tracked in [#34](https://github.com/thakurnaval/thakurnaval/issues/34)

### P1 — Measurement
- [x] GA4 events: `generate_lead` (with `lead_source`) on every form, `file_download` on every PDF and template — see `MEASUREMENT.md`.
- [x] In GA4: `generate_lead` is a key event (no default value), `lead_source` / `file_name` custom dimensions, 14-month retention, Enhanced measurement duplicates off. Verified through the API (24 Nov 2026).
- [x] Google Search Console: nthakur.com verified and sitemap submitted (24 Nov 2026).
- [x] Search Console linked to GA4 (24 Nov 2026).
- → Tracked in [#28](https://github.com/thakurnaval/thakurnaval/issues/28)
- [x] Monthly review template in `MEASUREMENT.md` (first review: early December 2026).

### P2 — Performance and robustness
- [x] Replaced the Tailwind play CDN with a compiled Tailwind 3.4 build (71 KB CSS, 11 KB gzipped).
- [x] Content-Security-Policy added in **report-only** mode, plus HSTS and Permissions-Policy.
- [x] CSP switched to enforcing (Nov 2026). `e2e/csp.spec.ts` loads all 123 pages with the nginx.conf policy enforced and fails on any violation; it found GA4 posting to `www.google.com/g/collect`, now allowed (enforcing without it would have stopped GA recording).
- [x] Lighthouse and accessibility pass (Nov 2026). axe (WCAG 2.1 AA) now clean on 7 key pages in light/dark, desktop/mobile (`e2e/a11y.spec.ts`): contrast fixes (secondary-dark darkened to #007a6d, small grey text), inline links underlined, heading order, link text. Lighthouse mobile: accessibility 98–100, best practices 100, SEO 92–100. Found the site was re-rendering every page from scratch instead of hydrating the prerendered HTML; fixed (blocking time 520→150 ms home, 3,800→340 ms assessment, locally). Broken favicon fixed.
- [x] Lighthouse re-run (Dec 2026, local production build served with gzip, mobile): home 98, DevOps assessment 97 (was 67, LCP 6.9 s → 2.1 s), Mental Models 87, Agentic DevOps 86; accessibility, best practices and SEO 100. Cookie banner layout shift and the unused animation library fixed. Closes [#13](https://github.com/thakurnaval/thakurnaval/issues/13).
- [x] Bundle split per route (PR #9, Dec 2026): entry bundle 660 KB → 86 KB gzipped; each page loads its own chunk.
- [x] Build-time checks (`npm run check`, run in the Docker build): CSS coverage, internal links and anchors, CSP hashes.
- [x] Playwright smoke tests (Nov 2026): `npm run build` then `npm run test:e2e`. 13 tests on desktop and mobile Chrome: key pages render without errors, home shows the 4 latest articles, consent Decline loads no analytics, DevOps assessment through to results, gated guide unlock. Lead capture and GA are stubbed, so tests never write to the Sheet. Now 650 tests (Dec 2026) incl. accessibility and CSP, served by `scripts/serve-dist.mjs` (same file resolution and 404 handling as nginx), and run in CI: the deploy job waits for the `test` job.
- [x] 404 page (Nov 2026): catch-all NotFound route prerendered to `dist/404.html`; nginx returns a real 404 (verified in nginx:alpine). Unknown toolkit slugs use it too.
- [x] Social links on more pages (Nov 2026): header (desktop and mobile menu), home hero, a "Follow Naval" box at the end of every article and topic page, footer; one list in `constants.ts` (`SOCIAL_LINKS`), also used for schema `sameAs`.
- [x] Home page "Thinking Tools" section (Nov 2026): 6 of the Practitioner's 25 with "How I use it" notes, each linking to its card on /explore/mental-models.
- [x] GaadiGanit `minimatch` / `glob` advisories fixed (Nov 2026): workbox-build's glob overridden to 14.x, `npm audit` clean. See GaadiGanit ADR-008; remove the override when workbox-build updates.

### P2 — Content structure and SEO
- [x] Interlink: "Keep going" block on the 7 topic pages — guides, assessment, toolkit, mental models. Toolkits link back to topic pages.
- [x] Thin pages expanded (Nov 2026): all 46 topic sub-pages now 600–860 words (shared `TopicArticle` layout, data in `*Topics.ts`); the 6 main topic pages 600+ (`PillarIntro`); the 8 assessments 306–331 (`AssessmentIntro`, below the Start button).
- → Tracked in [#14](https://github.com/thakurnaval/thakurnaval/issues/14)
- [x] Each toolkit links to its article ("Read the article" on the toolkit page), and each article links back to its toolkit.
- → Tracked in [#26](https://github.com/thakurnaval/thakurnaval/issues/26)
- [x] Each toolkit turned into an article (Nov 2026). Newsletter issues can be cut from these articles.

### PARKED — Data for the premium report *(until 50 leads or newsletter sign-ups)*
- → Tracked in [#16](https://github.com/thakurnaval/thakurnaval/issues/16)

---

## Completed — Do Not Revisit

These items are done. Listed here for context only.

| Item | Completed |
|------|-----------|
| Hero headline — "Most enterprises have automated their pipelines..." | Apr 2026 |
| Impact bar — $600K+, 20+ years, 35+ projects | Apr 2026 |
| Newsletter rebrand to "The CognitiveOps Brief" | Apr 2026 |
| CognitiveOps Maturity Assessment — moved to `/cognitiveops/assessment` (standalone) | Apr 2026 |
| DevOps Maturity Assessment — rebuilt as standalone at `/devops/assessment` (16 questions, Reactive→Elite) | Apr 2026 |
| Assessments hub updated to 8 cards; CognitiveOps flagged as flagship | Apr 2026 |
| SEO/AEO — FAQPage + Article JSON-LD schemas on all 4 published articles | Apr 2026 |
| SEO/AEO — HowTo schemas on FinOps cert article and Gamifying DevOps article | Apr 2026 |
| SEO/AEO — SimplePage.tsx extended with `structuredData` and `type` props | Apr 2026 |
| SEO/AEO — Projects.tsx SEO component added (was missing entirely) | Apr 2026 |
| Gallery — 24 real event photos, all stock removed | Apr 2026 |
| Talks page — 20+ real appearances with venues and audiences | Apr 2026 |
| Certifications page — 39+ certs with badges and Credly links | Apr 2026 |
| Book Summaries — 13 books with real cover images | Apr 2026 |
| Image path fix — all `/explore/*` and `/about` assets | Apr 2026 |
| LinkedIn About section rewrite | Apr 2026 |
| LinkedIn tagline (content ready — apply manually) | Apr 2026 |
| BrowserRouter — all 50+ URLs real and indexable | Apr 2026 |
| Structured data — JSON-LD on home and key pages | Apr 2026 |
| WCAG contrast fix — secondary-dark on all light backgrounds | Apr 2026 |
| Agile Maturity Assessment (`/agile/assessment`) | Apr 2026 |
| FinOps Maturity Assessment (`/finops/assessment`) | Apr 2026 |
| Cloud Security Assessment (`/secops/assessment`) | Apr 2026 |
| GenAI Readiness Assessment (`/genai/assessment`) | Apr 2026 |
| Well-Architected Assessment (`/architecture/assessment`) | Apr 2026 |
| Project Management Assessment (`/pm/assessment`) | Apr 2026 |
| Assessments hub page (`/assessments`) + nav link | Apr 2026 |
| Assessment CTAs added to DevOps, FinOps, SecOps, GenAI, Architecture pages | Apr 2026 |
| Sessionize URL added to Talks + WorkWithMe pages | Apr 2026 |
| SpeakerProfile.md created with 8 session abstracts | Apr 2026 |
| Project logos (bookex.png + TrueNorth.png) wired into constants.ts | Apr 2026 |
| Newsletter page built at `/newsletter` — hero, 6 issue cards, "every issue includes" grid, CTAs | Apr 2026 |
| CognitiveOps Playbook lead magnet page built at `/cognitiveops/playbook` — email gate + client-side PDF | Apr 2026 |
| Talks page — Speaking Topics + Past Appearances converted to 2-column grid layout | Apr 2026 |
| Book Summaries — converted to 3-column vertical card grid | Apr 2026 |
| Mental Models — converted to 3-column grid | Apr 2026 |
| Speaking removed from main nav (covered under Insights > Talks & Webinars) | Apr 2026 |
| sitemap.xml auto-generation — Vite plugin in vite.config.ts regenerates on every build/dev start | Apr 2026 |
| CI/CD — GitHub Actions bumped to Node.js 24-compatible versions: checkout v7, auth v3, setup-gcloud v3, setup-buildx v4, build-push v7, deploy-cloudrun v3 | Jul 2026 |
| CI/CD — Added missing `id: deploy` to Deploy to Cloud Run step; Print deployed URL now resolves correctly | Jul 2026 |
| CI/CD — Pipeline end-to-end verified; build passes in ~1m30s on push to main | Jul 2026 |
| AUTHORITY_PLAN.md — Full authority building strategy created: positioning, domain statements, per-channel playbooks (Website, LinkedIn, Sessionize, X, Topmate), content pillars, repurposing matrix, quarterly milestones Q3 2026–Q2 2027, metrics dashboard | Jul 2026 |
| GaadiGanit app live at gg.nthakur.com (own Cloud Run service); /gg and /gaadiganit redirect; project card added | Nov 2026 |
| Dependabot high + moderate alerts fixed — React Router 7.18, Vite 7.3.8, transitive updates | Nov 2026 |
| Cloud Run uptime checks removed (services scale to zero); 5xx error email alert added instead | Nov 2026 |
| Sitemap lastmod now from git history (only changes when a page changes) | Nov 2026 |
| AI-Native SDLC Field Guide (`/ai-sdlc/field-guide`) | Nov 2026 |
| DevSecOps Playbook, GenAI Adoption Framework, Terraform & Bicep templates | Nov 2026 |
| Pillar-by-pillar plans (80) in five assessment results and PDF reports | Nov 2026 |
| Premium CognitiveOps report — interest capture page and results teaser | Nov 2026 |
| DevOpsism book page with early-reader list | Nov 2026 |
| All guides, PDFs and new pages switched to the site blue theme | Nov 2026 |
| Experience updated to 20+ years everywhere; home shows 8 talks and 4 articles; broken article images fixed | Nov 2026 |
| Menu: Insights now holds Mental Models, Toolkits, Book Summaries, Free Resources; `/resources` hub | Nov 2026 |
| Mental models: 214 models by situation, all with detail; Practitioner's 25; 7 toolkits | Nov 2026 |
| PRACTITIONERS_25.md in Requirements/ | Nov 2026 |
| Privacy policy, analytics consent banner, privacy notes on all forms | Nov 2026 |
| Compiled Tailwind, HSTS, CSP (report-only), build-time link/CSS/CSP checks | Nov 2026 |
| GA4 lead and download events; MEASUREMENT.md | Nov 2026 |
| "Keep going" next-step block on all 7 topic pages | Nov 2026 |
| Memory Jogger tools, Tool Selector and book figures (PR #45) | Dec 2026 |
| Ready-reckoner structure and figures on every model page (PR #46–#47) | Dec 2026 |
