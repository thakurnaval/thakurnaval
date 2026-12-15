import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { execFileSync } from 'child_process'
import { MODELS } from './pages/explore/modelData'
import { BIAS_ENTRIES, MODELS_PATH, BIASES_PATH } from './pages/explore/library'

const BASE_URL = 'https://nthakur.com'

interface SitemapRoute {
  path: string
  priority: number
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  /** Files whose last commit dates the page, for routes not mapped to a page file in AppContent.tsx. */
  sources?: string[]
}

const SITEMAP_ROUTES: SitemapRoute[] = [
  // Core Pages
  { path: '/',                    priority: 1.0,  changefreq: 'weekly'  },
  { path: '/cognitiveops',        priority: 0.95, changefreq: 'weekly'  },
  { path: '/assessments',         priority: 0.9,  changefreq: 'weekly'  },
  { path: '/newsletter',          priority: 0.8,  changefreq: 'weekly'  },
  { path: '/newsletter/devops-to-cognitiveops', priority: 0.7, changefreq: 'monthly', sources: ['content/newsletter/issue-01.md', 'pages/newsletter/NewsletterIssue.tsx'] },
  { path: '/newsletter/finops-after-the-first-savings-win', priority: 0.7, changefreq: 'monthly', sources: ['content/newsletter/issue-02.md', 'pages/newsletter/NewsletterIssue.tsx'] },
  { path: '/newsletter/measuring-devops-maturity-without-gaming-metrics', priority: 0.7, changefreq: 'monthly', sources: ['content/newsletter/issue-03.md', 'pages/newsletter/NewsletterIssue.tsx'] },
  { path: '/newsletter/hidden-cost-of-good-enough-architecture', priority: 0.7, changefreq: 'monthly', sources: ['content/newsletter/issue-04.md', 'pages/newsletter/NewsletterIssue.tsx'] },
  { path: '/newsletter/genai-in-operations-mistakes', priority: 0.7, changefreq: 'monthly', sources: ['content/newsletter/issue-05.md', 'pages/newsletter/NewsletterIssue.tsx'] },
  { path: '/newsletter/roi-of-well-architected-reviews', priority: 0.7, changefreq: 'monthly', sources: ['content/newsletter/issue-06.md', 'pages/newsletter/NewsletterIssue.tsx'] },
  { path: '/resources',           priority: 0.85, changefreq: 'monthly' },
  { path: '/work-with-me',        priority: 0.7,  changefreq: 'monthly' },
  { path: '/community',           priority: 0.7,  changefreq: 'monthly' },
  { path: '/about',               priority: 0.6,  changefreq: 'monthly' },
  { path: '/projects',            priority: 0.7,  changefreq: 'monthly' },
  { path: '/case-studies',        priority: 0.7,  changefreq: 'monthly' },
  { path: '/contact',             priority: 0.6,  changefreq: 'monthly' },
  { path: '/privacy',             priority: 0.3,  changefreq: 'yearly'  },
  // Main Pillars
  { path: '/devops',              priority: 0.9,  changefreq: 'weekly'  },
  { path: '/secops',              priority: 0.9,  changefreq: 'weekly'  },
  { path: '/finops',              priority: 0.9,  changefreq: 'weekly'  },
  { path: '/genai',               priority: 0.9,  changefreq: 'weekly'  },
  { path: '/architecture',        priority: 0.9,  changefreq: 'weekly'  },
  { path: '/ai-sdlc',             priority: 0.9,  changefreq: 'weekly'  },
  // CognitiveOps Subpages
  { path: '/cognitiveops/assessment', priority: 0.9, changefreq: 'weekly'  },
  { path: '/cognitiveops/playbook',   priority: 0.8, changefreq: 'monthly' },
  { path: '/cognitiveops/agentic-devops', priority: 0.9, changefreq: 'monthly' },
  { path: '/cognitiveops/agentic-devops/playbook', priority: 0.8, changefreq: 'monthly' },
  { path: '/cognitiveops/agentic-devops/implementation-kit', priority: 0.6, changefreq: 'monthly' },
  { path: '/cognitiveops/layers/manual', priority: 0.8, changefreq: 'monthly', sources: ['pages/cognitiveops/cognitiveopsLayers.ts', 'pages/cognitiveops/cognitiveopsPlans.ts', 'pages/cognitiveops/CognitiveOpsLayer.tsx'] },
  { path: '/cognitiveops/layers/automated', priority: 0.8, changefreq: 'monthly', sources: ['pages/cognitiveops/cognitiveopsLayers.ts', 'pages/cognitiveops/cognitiveopsPlans.ts', 'pages/cognitiveops/CognitiveOpsLayer.tsx'] },
  { path: '/cognitiveops/layers/intelligent', priority: 0.8, changefreq: 'monthly', sources: ['pages/cognitiveops/cognitiveopsLayers.ts', 'pages/cognitiveops/cognitiveopsPlans.ts', 'pages/cognitiveops/CognitiveOpsLayer.tsx'] },
  { path: '/cognitiveops/layers/cognitive', priority: 0.8, changefreq: 'monthly', sources: ['pages/cognitiveops/cognitiveopsLayers.ts', 'pages/cognitiveops/cognitiveopsPlans.ts', 'pages/cognitiveops/CognitiveOpsLayer.tsx'] },
  // DevOps Subpages
  // DevOps Digital Products
  { path: '/devops/roadmap-guide',         priority: 0.85, changefreq: 'monthly' },
  { path: '/devops/7cs',                   priority: 0.85, changefreq: 'monthly' },
  { path: '/devops/frameworks',            priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/assessment',            priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/maturity',              priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/practices',             priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/tools',                 priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/sre',                   priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/platform-engineering',  priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/chaos-engineering',     priority: 0.8, changefreq: 'monthly' },
  { path: '/devops/roadmap',               priority: 0.8, changefreq: 'monthly' },
  // SecOps Subpages
  { path: '/secops/cognitive-devsecops',   priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/practices',             priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/devsecops-practices',   priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/principles',            priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/automation',            priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/threat-modeling',       priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/continuous-security',   priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/cloud-security',        priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/sast-dast',             priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/container-security',    priority: 0.8, changefreq: 'monthly' },
  { path: '/secops/assessment',            priority: 0.8, changefreq: 'monthly' },
  // FinOps Subpages
  // FinOps Digital Products
  { path: '/finops/30-day-guide',          priority: 0.85, changefreq: 'monthly' },
  { path: '/finops/cert-prep',             priority: 0.85, changefreq: 'monthly' },
  { path: '/finops/framework',             priority: 0.8, changefreq: 'monthly' },
  { path: '/finops/cost-visibility',       priority: 0.8, changefreq: 'monthly' },
  { path: '/finops/optimization',          priority: 0.8, changefreq: 'monthly' },
  { path: '/finops/unit-economics',        priority: 0.8, changefreq: 'monthly' },
  { path: '/finops/forecasting',           priority: 0.8, changefreq: 'monthly' },
  { path: '/finops/culture',               priority: 0.8, changefreq: 'monthly' },
  { path: '/finops/assessment',            priority: 0.8, changefreq: 'monthly' },
  // GenAI Subpages
  { path: '/genai/fundamentals',           priority: 0.8, changefreq: 'monthly' },
  { path: '/genai/llmops',                 priority: 0.8, changefreq: 'monthly' },
  { path: '/genai/rag',                    priority: 0.8, changefreq: 'monthly' },
  { path: '/genai/agents',                 priority: 0.8, changefreq: 'monthly' },
  { path: '/genai/governance',             priority: 0.8, changefreq: 'monthly' },
  { path: '/genai/prompt-engineering',     priority: 0.8, changefreq: 'monthly' },
  { path: '/genai/assessment',             priority: 0.8, changefreq: 'monthly' },
  // Architecture Subpages
  { path: '/architecture/design-patterns',      priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/solid-principles',     priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/system-design-process',priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/cloud-architecture',   priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/data-architecture',    priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/microservices',        priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/api-design',           priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/system-security',      priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/twelve-factor',        priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/coding-standards',     priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/togaf',                priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/it-governance',        priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/software-engineering', priority: 0.8, changefreq: 'monthly' },
  { path: '/architecture/assessment',           priority: 0.8, changefreq: 'monthly' },
  // AI in SDLC Subpages
  { path: '/ai-sdlc/coding',       priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-sdlc/testing',      priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-sdlc/requirements', priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-sdlc/code-review',  priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-sdlc/deployment',   priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-sdlc/monitoring',   priority: 0.8, changefreq: 'monthly' },
  { path: '/ai-sdlc/field-guide',  priority: 0.85, changefreq: 'monthly' },
  // Free guides and templates
  { path: '/secops/devsecops-playbook',  priority: 0.85, changefreq: 'monthly' },
  { path: '/genai/adoption-framework',   priority: 0.85, changefreq: 'monthly' },
  { path: '/architecture/iac-templates', priority: 0.85, changefreq: 'monthly' },
  { path: '/devopsism',                  priority: 0.7,  changefreq: 'monthly' },
  { path: '/cognitiveops/premium-report', priority: 0.7, changefreq: 'monthly' },
  // Assessment Pages
  { path: '/agile/assessment', priority: 0.8, changefreq: 'monthly' },
  { path: '/pm/assessment',    priority: 0.8, changefreq: 'monthly' },
  // Explore & Resources
  { path: '/talks',                      priority: 0.7, changefreq: 'monthly' },
  { path: '/articles',                   priority: 0.7, changefreq: 'weekly'  },
  { path: '/gallery',                    priority: 0.7, changefreq: 'monthly' },
  { path: '/explore/books',              priority: 0.7, changefreq: 'monthly' },
  { path: '/explore/certifications',     priority: 0.7, changefreq: 'monthly' },
  { path: '/explore/mental-models',      priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/cognitive-biases',   priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/tool-selector',      priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits',           priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/incident-review',        priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/architecture-decisions', priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/platform-strategy',      priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/reviews-and-meetings',   priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/finops-cost-review',     priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/ai-use-case-selection',  priority: 0.75, changefreq: 'monthly' },
  { path: '/explore/toolkits/team-health-check',      priority: 0.75, changefreq: 'monthly' },
  // Article Pages
  { path: '/articles/cloud-computing-fundamentals',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/gamifying-devops-pipeline',      priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/secops-bridging-the-gap',        priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/finops-certified-practitioner',  priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/unit-economics-for-engineers',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/llmops-in-practice',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/threat-modelling-in-a-sprint',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/hidden-cost-good-enough-cloud-architecture',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/cognitiveops-layer-misdiagnoses',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/autonomy-slider-coding-agents',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/genai-in-operations-mistakes',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/measure-devops-maturity-without-gaming',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/finops-after-first-savings-win',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/cognitive-devsecops-security-that-reasons',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/self-healing-pipelines',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/devops-to-cognitiveops',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/team-health-check',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/choosing-ai-use-cases',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/monthly-finops-cost-review',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/better-technical-reviews-and-meetings',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/platform-engineering-strategy',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/architecture-decision-records',   priority: 0.8, changefreq: 'monthly' },
  { path: '/articles/blameless-incident-review',   priority: 0.8, changefreq: 'monthly' },
  // Talk Pages
  { path: '/talks/scaling-devsecops-enterprise',     priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/financial-impact-cloud-native',    priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/genai-new-team-member',            priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/cultural-transformation-devops',   priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/zero-trust-cloud-native',          priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/genai-enterprise-operations-patterns',       priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/cloud-financial-intelligence',                priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/enterprise-wide-agility',                     priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/iac-azure-pipelines-terraform-saltstack',     priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/devops-to-cognitiveops',                      priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/7cs-of-devops',                               priority: 0.7, changefreq: 'monthly' },
  { path: '/talks/seven-habits-devops-teams',                   priority: 0.7, changefreq: 'monthly' },
]

// One page per mental model and per cognitive bias, dated by the data files they render.
const MODEL_SOURCES = ['pages/explore/modelData.ts', 'pages/explore/modelDetails.ts', 'pages/explore/toolDetails.ts', 'pages/explore/toolFigures.tsx', 'pages/explore/toolDiagrams.tsx', 'pages/explore/figureKit.tsx', 'pages/explore/modelFigures.tsx', 'pages/explore/enrich', 'pages/explore/toolSelectorData.ts', 'pages/explore/practitioners25.ts', 'pages/explore/ModelDetail.tsx']
const BIAS_SOURCES = ['pages/explore/biasData.ts', 'pages/explore/modelDetails.ts', 'pages/explore/BiasDetail.tsx']
SITEMAP_ROUTES.push(
  ...MODELS.map(m => ({ path: `${MODELS_PATH}/${m.slug}`, priority: 0.6, changefreq: 'monthly' as const, sources: MODEL_SOURCES })),
  ...BIAS_ENTRIES.map(b => ({ path: `${BIASES_PATH}/${b.slug}`, priority: 0.6, changefreq: 'monthly' as const, sources: BIAS_SOURCES })),
)

/**
 * lastmod for each route = date of the last git commit touching the page that
 * renders it, so the sitemap only changes when a page does.
 * Without git (the Docker build excludes .git) it keeps the date already in
 * public/sitemap.xml, and only falls back to today for brand-new routes.
 */
function routeSourceFiles(): Map<string, string> {
  const app = fs.readFileSync(path.resolve('AppContent.tsx'), 'utf-8')
  const imports = new Map<string, string>()
  for (const m of app.matchAll(/import\s+(\w+)\s+from\s+'\.\/([^']+)'/g)) imports.set(m[1], m[2])
  const files = new Map<string, string>()
  for (const m of app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<(\w+)/g)) {
    const rel = imports.get(m[2])
    if (!rel) continue
    const file = ['.tsx', '.ts'].map(ext => rel + ext).find(f => fs.existsSync(path.resolve(f)))
    if (file) files.set(m[1], file)
  }
  return files
}

function gitDate(file: string): string | null {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null
  } catch {
    return null
  }
}

function sitemapPlugin(): Plugin {
  return {
    name: 'generate-sitemap',
    buildStart() {
      const out = path.resolve('public/sitemap.xml')
      const previous = fs.existsSync(out) ? fs.readFileSync(out, 'utf-8') : ''
      const prevDates = new Map<string, string>()
      for (const m of previous.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) prevDates.set(m[1], m[2])
      const sources = routeSourceFiles()
      const today = new Date().toISOString().split('T')[0]
      const urlEntries = SITEMAP_ROUTES.map(r => {
        const loc = `${BASE_URL}${r.path}`
        const file = sources.get(r.path)
        const dates = (file ? [file] : r.sources ?? []).map(gitDate).filter((d): d is string => !!d).sort()
        const lastmod = dates.at(-1) ?? prevDates.get(loc) ?? today
        return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`
      }).join('\n')
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`
      if (xml !== previous) fs.writeFileSync(out, xml, 'utf-8')
      console.log(`\n  ✓ sitemap.xml — ${SITEMAP_ROUTES.length} URLs${xml === previous ? ' (unchanged)' : ' written'}`)
    },
  }
}

/**
 * Route-level code splitting for the browser build only.
 * AppContent.tsx imports every page eagerly, which the prerender (renderToString) needs:
 * it cannot wait for lazy components. In the client bundle those imports are rewritten to
 * React.lazy, so each page ships in its own chunk. prerender.ts then adds modulepreload
 * links for the page's chunk to its HTML, so the browser fetches it alongside the entry.
 */
function lazyRoutesPlugin(): Plugin {
  return {
    name: 'lazy-routes',
    enforce: 'pre',
    transform(code, id, options) {
      if (options?.ssr || !/[\\/]AppContent\.tsx$/.test(id)) return
      let count = 0
      const out = code.replace(/\r\n/g, '\n')
        .replace(/^import (\w+) from '(\.\/pages\/[^']+)';$/gm, (_m, name: string, from: string) => {
          count++
          return `const ${name} = lazy(() => import('${from}'));`
        })
        .replace(/^import \{([^}]+)\} from '(\.\/pages\/[^']+)';$/gm, (_m, names: string, from: string) =>
          names.split(',').map(n => n.trim()).filter(Boolean).map(n => {
            count++
            return `const ${n} = lazy(() => import('${from}').then(m => ({ default: m.${n} })));`
          }).join('\n'))
      if (!count) this.error('lazy-routes: no page imports found in AppContent.tsx')
      return { code: `import { lazy } from 'react';\n${out}`, map: null }
    },
  }
}

export default defineConfig({
  plugins: [react(), sitemapPlugin(), lazyRoutesPlugin()],
  base: '/',
  build: {
    // dist/.vite/manifest.json maps each page source file to its chunks; prerender.ts reads
    // it to preload the right chunks, then deletes it.
    manifest: true,
  },
  ssr: {
    // Bundle react-helmet-async so Vite's commonjs plugin converts its CJS
    // transitive deps (invariant, react-fast-compare) to ESM-compatible code.
    // Without this the raw ESM bundle fails Node.js 22's strict ESM linker.
    noExternal: ['react-helmet-async'],
  },
})
