import { test, expect, type Page, type Browser } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const root = new URL('../../docs/ui-redesign/baseline/', import.meta.url).pathname;
const temp = '/tmp/pandacode-ui-redesign-matrix';
const showcase = readFileSync(new URL('./showcase.js', import.meta.url), 'utf8');

async function prepare(page: Page, theme: 'light' | 'dark'): Promise<void> {
  await page.addInitScript(value => localStorage.setItem('pandacode.theme', value), theme);
  await page.route('**/src/preview.ts*', async route => {
    const response = await route.fetch();
    await route.fulfill({ response, body: `${await response.text()}\n${showcase}` });
  });
  await page.goto('/');
  await expect(page.locator('#prompt')).toBeVisible();
}

test('responsive layout baseline across themes and widths', async ({ browser }: { browser: Browser }) => {
  mkdirSync(root, { recursive: true });
  mkdirSync(temp, { recursive: true });
  const results: Record<string, unknown>[] = [];
  for (const theme of ['dark', 'light'] as const) {
    for (const [width, height] of [[1440, 940], [1100, 800], [920, 800], [650, 800], [480, 844]] as const) {
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await prepare(page, theme);
      await page.waitForTimeout(250);
      const metrics = await page.evaluate(() => {
        const box = (selector: string) => {
          const node = document.querySelector(selector);
          if (!node) return null;
          const rect = node.getBoundingClientRect();
          const style = getComputedStyle(node);
          return {
            visible: style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0,
            x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height),
          };
        };
        return {
          viewport: { width: innerWidth, height: innerHeight },
          document: { width: document.documentElement.scrollWidth, height: document.documentElement.scrollHeight },
          horizontalOverflow: document.documentElement.scrollWidth > innerWidth + 1,
          workspace: box('.workspace'), sidebar: box('.sidebar'), mainPane: box('.main-pane'),
          conversation: box('.conversation-pane'), inspector: box('#inspector'), composer: box('#composer'),
        };
      });
      const name = `viewport-${theme}-${width}`;
      const png = `${temp}/${name}.png`;
      await page.screenshot({ path: png, animations: 'disabled' });
      execFileSync('cwebp', ['-quiet', '-q', '84', '-m', '6', '-resize', '1800', '0', png, '-o', `${root}${name}.webp`]);
      results.push({ theme, ...metrics });
      await context.close();
    }
  }
  writeFileSync(`${root}responsive-matrix.json`, `${JSON.stringify(results, null, 2)}\n`);
  console.log(JSON.stringify(results, null, 2));
});
