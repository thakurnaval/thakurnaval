import { test, expect, type Page } from '@playwright/test';

/** Requests that must never leave the test: lead capture and analytics. */
const LEAD_ENDPOINT = /script\.google\.com/;
const ANALYTICS = /googletagmanager\.com|google-analytics\.com/;

/**
 * How the stubbed Apps Script answers. 'success' is what the live script sends (plain text
 * "Success", readable from any origin); 'error' is an error reply from the script; 'crash' is
 * the HTML page Google serves when the script throws or returns nothing.
 */
type LeadReply = 'success' | 'error' | 'crash';

function fulfillLead(reply: LeadReply) {
  const headers = { 'access-control-allow-origin': '*' };
  if (reply === 'crash') return { status: 200, contentType: 'text/html', headers, body: '<title>Error</title>' };
  return { status: 200, contentType: 'text/plain', headers, body: reply === 'success' ? 'Success' : 'Error: Sheet not found' };
}

/**
 * Stub lead capture (records each POST so tests can assert on it), block analytics,
 * collect page errors, and pre-set the consent choice unless the test wants the banner.
 */
async function prepare(page: Page, opts: { showConsent?: boolean; leadReply?: LeadReply } = {}) {
  const leads: string[] = [];
  const analytics: string[] = [];
  const errors: string[] = [];
  await page.route(LEAD_ENDPOINT, route => {
    leads.push(route.request().postData() ?? '');
    return route.fulfill(fulfillLead(opts.leadReply ?? 'success'));
  });
  await page.route(ANALYTICS, route => {
    analytics.push(route.request().url());
    return route.abort();
  });
  page.on('pageerror', e => errors.push(e.message));
  if (!opts.showConsent) {
    await page.addInitScript(() => {
      try { window.localStorage.setItem('nthakur.consent', 'denied'); } catch { /* ignore */ }
    });
  }
  return { leads, analytics, errors };
}

test.describe('pages render', () => {
  const pages: [string, RegExp][] = [
    ['/', /Naval Thakur/i],
    ['/devops', /DevOps/i],
    ['/genai', /AI/i],
    ['/explore/mental-models', /Mental Models/i],
    ['/explore/cognitive-biases', /Cognitive Biases/i],
    ['/cognitiveops/agentic-devops', /Agentic DevOps/i],
    ['/cognitiveops/layers/intelligent', /Intelligent Operations/i],
    ['/cognitiveops/agentic-devops/playbook', /Agentic DevOps Playbook/i],
    ['/newsletter/devops-to-cognitiveops', /From DevOps to CognitiveOps/i],
    ['/explore/toolkits/finops-cost-review', /FinOps Cost Review/i],
    ['/articles', /Articles|Insights/i],
    ['/articles/choosing-ai-use-cases', /AI Use Cases/i],
    ['/assessments', /Assessment/i],
    ['/privacy', /Privacy/i],
  ];
  for (const [path, heading] of pages) {
    test(`${path} renders with a heading and no errors`, async ({ page }) => {
      const { errors } = await prepare(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1').first()).toContainText(heading);
      await expect(page.locator('footer')).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test('home shows the 4 latest articles', async ({ page }) => {
    await prepare(page);
    await page.goto('/');
    const insights = page.locator('section', { has: page.getByRole('heading', { name: 'Latest Insights' }) });
    await expect(insights.locator('a[href^="/articles/"], a[href^="/secops/"]')).toHaveCount(4);
  });
});

test('consent banner: declining hides it and loads no analytics', async ({ page }) => {
  const { analytics } = await prepare(page, { showConsent: true });
  await page.goto('/');
  const banner = page.getByRole('dialog', { name: /consent/i });
  await expect(banner).toBeVisible();
  await banner.getByRole('button', { name: 'Decline' }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(page.getByRole('dialog', { name: /consent/i })).toBeHidden();
  expect(analytics).toEqual([]);
});

test('DevOps assessment runs through to results', async ({ page }) => {
  const { leads, errors } = await prepare(page);
  await page.goto('/devops/assessment');
  await page.getByRole('button', { name: /Start Assessment/ }).click();

  // Answer every question on each pillar, then move on.
  for (let pillar = 0; pillar < 10; pillar++) {
    const next = page.getByRole('button', { name: /Next Pillar|Get My Results/ });
    if (!(await next.isVisible().catch(() => false))) break;
    const questions = page.locator('div.shadow-sm', { has: page.locator('p', { hasText: /^Q\d+\./ }) });
    const n = await questions.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) await questions.nth(i).locator('button').nth(1).click();
    const label = (await next.textContent()) ?? '';
    await expect(next).toBeEnabled();
    await next.click();
    if (/Get My Results/.test(label)) break;
  }

  await page.getByPlaceholder('you@company.com').fill('smoke-test@example.com');
  await page.getByRole('button', { name: /View My Results/ }).click();
  await expect(page.getByText('Score by Pillar')).toBeVisible();
  expect(leads.length).toBe(1);
  expect(leads[0]).toContain('smoke-test@example.com');
  expect(errors).toEqual([]);
});

test('gated guide unlocks after email', async ({ page }) => {
  const { leads, errors } = await prepare(page);
  await page.goto('/secops/devsecops-playbook');
  await page.locator('#gate-email').fill('smoke-test@example.com');
  await page.locator('form').filter({ has: page.locator('#gate-email') }).getByRole('button').last().click();
  await expect(page.getByRole('button', { name: 'Open & Save PDF' })).toBeVisible();
  expect(leads.length).toBe(1);
  expect(errors).toEqual([]);
});

// Forms must not report success unless the script confirms it saved the lead (issue #18).
for (const reply of ['error', 'crash'] as const) {
  test(`gated guide stays locked when the lead endpoint replies "${reply}"`, async ({ page }) => {
    const { leads } = await prepare(page, { leadReply: reply });
    await page.goto('/secops/devsecops-playbook');
    await page.locator('#gate-email').fill('smoke-test@example.com');
    await page.locator('form').filter({ has: page.locator('#gate-email') }).getByRole('button').last().click();
    await expect(page.getByText('Something went wrong. Please try again.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open & Save PDF' })).toHaveCount(0);
    expect(leads.length).toBe(1);
  });
}

test('contact form shows an error, not thanks, when the lead endpoint fails', async ({ page }) => {
  const { leads } = await prepare(page, { leadReply: 'error' });
  await page.goto('/contact');
  const form = page.locator('form').filter({ has: page.locator('textarea') });
  await form.locator('input[name="name"]').fill('Smoke Test');
  await form.locator('input[name="email"]').fill('smoke-test@example.com');
  await form.locator('textarea').fill('Testing the failure path.');
  await form.getByRole('button', { name: /send/i }).click();
  await expect(page.getByText(/Something went wrong. Please try again or email me directly/)).toBeVisible();
  expect(leads.length).toBe(1);
});

test('unknown URL shows the 404 page, marked noindex', async ({ page }) => {
  const { errors } = await prepare(page);
  const res = await page.goto('/this-page-does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.getByRole('link', { name: 'Back to the home page' })).toHaveAttribute('href', '/');
  expect(errors).toEqual([]);
});

test('home features mental models that open their own page', async ({ page }) => {
  const { errors } = await prepare(page);
  await page.goto('/');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Thinking Tools for Engineering Leaders' }) });
  const cards = section.locator('a[href^="/explore/mental-models/"]');
  await expect(cards).toHaveCount(6);
  await cards.first().click();
  await expect(page).toHaveURL(/\/explore\/mental-models\/inversion$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Inversion' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('home features cognitive biases that open their own page', async ({ page }) => {
  const { errors } = await prepare(page);
  await page.goto('/');
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'Thinking Traps to Watch For' }) });
  await expect(section.locator('h3')).toHaveCount(4);
  await section.getByRole('link', { name: 'Anchoring' }).click();
  await expect(page).toHaveURL(/\/explore\/cognitive-biases\/anchoring$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Anchoring' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('entry pages show the full write-up, toolkits and related entries', async ({ page }) => {
  const { errors } = await prepare(page);
  await page.goto('/explore/mental-models/inversion');
  await expect(page.getByRole('heading', { name: 'How I use it' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /^How to (apply it|do it, step by step)$/ })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Mental Models' })).toHaveAttribute('href', '/explore/mental-models');
  await page.goto('/explore/cognitive-biases/sunk-cost-fallacy');
  await expect(page.getByRole('heading', { name: 'What to do about it' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Countered in toolkits' })).toBeVisible();
  const res = await page.goto('/explore/mental-models/not-a-real-model');
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  expect(res?.status()).toBe(404);
  expect(errors).toEqual([]);
});

test('old #anchor links forward to the entry page', async ({ page }) => {
  const { errors } = await prepare(page);
  await page.goto('/explore/mental-models#sunk-cost-fallacy');
  await expect(page).toHaveURL(/\/explore\/cognitive-biases\/sunk-cost-fallacy$/);
  await page.goto('/explore/mental-models#falsification-confirmation-bias');
  await expect(page).toHaveURL(/\/explore\/mental-models\/falsification$/);
  await page.goto('/explore/cognitive-biases#anchoring');
  await expect(page).toHaveURL(/\/explore\/cognitive-biases\/anchoring$/);
  await page.goto('/explore/mental-models/default-status');
  await expect(page).toHaveURL(/\/explore\/cognitive-biases\/default-effect$/);
  expect(errors).toEqual([]);
});

test('library filters, search and layout live in the URL', async ({ page }) => {
  const { errors } = await prepare(page);
  await page.goto('/explore/mental-models');
  await page.getByRole('group', { name: 'Filter by situation' }).getByRole('button', { name: /^Make a decision/ }).click();
  await expect(page).toHaveURL(/situation=make-a-decision/);
  await page.getByLabel('Search mental models').fill('risk');
  await expect(page).toHaveURL(/q=risk/);
  await page.getByRole('group', { name: 'Layout' }).getByRole('button', { name: 'Cards' }).click();
  await expect(page).toHaveURL(/view=cards/);
  const status = page.getByText(/^Showing \d+ of \d+ models/);
  const before = await status.textContent();
  await page.reload();
  await expect(page.getByLabel('Search mental models')).toHaveValue('risk');
  await expect(status).toHaveText(before!);
  await expect(page.getByRole('group', { name: 'Layout' }).getByRole('button', { name: 'Cards' })).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/explore/cognitive-biases?filter=need-to-act-fast');
  await expect(page.getByText(/^Showing \d+ of \d+ biases in/)).toContainText('Need to act fast');
  expect(errors).toEqual([]);
});

test('social links appear in the hero, at the end of articles and in the footer', async ({ page }) => {
  await prepare(page);
  const linkedin = 'a[href="https://www.linkedin.com/in/navalthakur"]';
  await page.goto('/');
  await expect(page.locator('main').locator(linkedin).first()).toBeVisible();
  await expect(page.locator('footer').locator(linkedin)).toBeVisible();
  for (const path of ['/articles/choosing-ai-use-cases', '/devops/sre']) {
    await page.goto(path);
    await expect(page.getByRole('complementary', { name: 'Follow Naval' }).locator(linkedin)).toBeVisible();
  }
});

test('agentic devops phase and layer selection is kept in the URL', async ({ page }) => {
  const { errors } = await prepare(page);
  await page.goto('/cognitiveops/agentic-devops');
  const phases = page.getByRole('tablist', { name: 'SDLC phases' });
  await phases.getByRole('tab', { name: /Operate/ }).click();
  await page.getByRole('button', { name: 'Layer 3', exact: true }).click();
  await expect(page).toHaveURL(/phase=operate/);
  await expect(page).toHaveURL(/layer=3/);
  await page.reload();
  await expect(phases.getByRole('tab', { name: /Operate/ })).toHaveAttribute('aria-selected', 'true');
  expect(errors).toEqual([]);
});

test('newsletter archive lists every issue and hides email-only lines', async ({ page }) => {
  await prepare(page);
  await page.goto('/newsletter');
  await expect(page.getByRole('link', { name: /Read issue/ })).toHaveCount(6);
  await page.goto('/newsletter/devops-to-cognitiveops');
  await expect(page.locator('article')).not.toContainText('Your example');
  await expect(page.locator('article')).not.toContainText(/reply/i);
  const res = await page.goto('/newsletter/not-an-issue');
  expect(res?.status()).toBe(404);
});

test('unknown CognitiveOps layer shows the 404 page', async ({ page }) => {
  await prepare(page);
  await page.goto('/cognitiveops/layers/not-a-layer');
  await expect(page.getByRole('heading', { name: /not found/i })).toBeVisible();
});
