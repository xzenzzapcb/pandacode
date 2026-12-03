import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const baseline = new URL('../../docs/ui-redesign/baseline/', import.meta.url).pathname;
const temp = '/tmp/pandacode-ui-redesign-content';
const projectName = 'โครงการพัฒนาระบบจัดการข้อมูลและเวิร์กโฟลว์สำหรับทีมวิศวกรรมขนาดใหญ่';
const taskTitle = 'ปรับปรุงประสิทธิภาพระบบซิงก์ข้อมูลออฟไลน์และการจัดการสถานะสำหรับรายการอ่านหลายอุปกรณ์';
const branchName = 'feature/ปรับปรุงระบบซิงก์ออฟไลน์และจัดการสถานะภาษาไทย';
const promptText = 'ช่วยตรวจสอบและปรับปรุงประสิทธิภาพการทำงานของระบบซิงก์ข้อมูลออฟไลน์ พร้อมตรวจสอบการจัดการสถานะเมื่อมีการเชื่อมต่อกลับมาอีกครั้ง และต้องรองรับชื่อโปรเจกต์ภาษาไทยที่ยาวโดยไม่ทำให้ปุ่มหรือแถบเครื่องมือเลื่อนออกนอกหน้าจอ';

test('Thai and long Unicode content remains readable and contained in compact layouts', async ({ page }) => {
  mkdirSync(baseline, { recursive: true });
  mkdirSync(temp, { recursive: true });
  await page.addInitScript(() => localStorage.setItem('pandacode.theme', 'dark'));
  await page.route('**/src/preview.ts*', async route => {
    const response = await route.fetch();
    const additions = `\nprojects[0].name = ${JSON.stringify(projectName)};\nsessions[1].title = ${JSON.stringify(taskTitle)};\nsessions[1].worktreePath = '/Users/you/Projects/orbit-worktrees/thai-sync';\nsessions[1].worktreeBranch = ${JSON.stringify(branchName)};\n`;
    await route.fulfill({ response, body: `${await response.text()}${additions}` });
  });

  await page.setViewportSize({ width: 1100, height: 800 });
  await page.goto('/');
  await expect(page.locator('#prompt')).toBeVisible();
  const row = page.locator('#navigation .task-item[data-id="session-2"]');
  await expect(row).toBeVisible();
  await expect(row).toContainText(taskTitle);
  await expect(row).toContainText(projectName);
  const rowBefore = await row.evaluate(node => ({ height: node.getBoundingClientRect().height, textHeight: node.querySelector('.task-text')?.getBoundingClientRect().height, topHeight: node.querySelector('.task-top')?.getBoundingClientRect().height, headHeight: node.querySelector('.task-head')?.getBoundingClientRect().height }));
  expect(rowBefore.height).toBe(45);
  expect(rowBefore.topHeight).toBe(20);
  expect(rowBefore.headHeight).toBe(18);
  const rowMetrics = await row.locator('.task-title').evaluate(node => {
    const el = node as HTMLElement, style = getComputedStyle(el);
    return { text: el.textContent, title: el.getAttribute('title'), whiteSpace: style.whiteSpace, overflow: style.overflow, textOverflow: style.textOverflow, clientWidth: el.clientWidth, scrollWidth: el.scrollWidth };
  });
  expect(rowMetrics.text).toBe(taskTitle);
  expect(rowMetrics.whiteSpace).toBe('nowrap');
  expect(rowMetrics.textOverflow).toBe('ellipsis');
  expect(rowMetrics.scrollWidth).toBeGreaterThanOrEqual(rowMetrics.clientWidth);
  const branch = row.locator('.task-branch');
  await expect(branch).toHaveCount(1);
  await expect(branch).toContainText(branchName);

  const inspector = page.locator('#inspector');
  await expect(inspector).toBeVisible();
  const inspectorMetrics = await inspector.evaluate(node => ({ clientWidth: node.clientWidth, scrollWidth: node.scrollWidth, tabsClientWidth: node.querySelector('.inspector-tabs')?.clientWidth ?? 0, tabsScrollWidth: node.querySelector('.inspector-tabs')?.scrollWidth ?? 0 }));
  expect(inspectorMetrics.scrollWidth).toBeLessThanOrEqual(inspectorMetrics.clientWidth + 1);

  const prompt = page.locator('#prompt');
  await prompt.fill(promptText);
  const wideComposer = await prompt.evaluate(node => ({ clientWidth: node.clientWidth, scrollWidth: node.scrollWidth, scrollHeight: node.scrollHeight, clientHeight: node.clientHeight }));
  expect(wideComposer.scrollWidth).toBeLessThanOrEqual(wideComposer.clientWidth + 1);
  expect(wideComposer.clientHeight).toBeGreaterThan(76);
  expect(wideComposer.scrollHeight).toBeLessThanOrEqual(wideComposer.clientHeight + 1);
  await page.screenshot({ path: `${temp}/thai-content-1100.png`, animations: 'disabled' });

  await page.setViewportSize({ width: 480, height: 844 });
  await page.waitForTimeout(200);
  const narrow = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: innerWidth, sidebar: document.querySelector('.sidebar')?.getBoundingClientRect().width, composer: document.querySelector('#composer')?.getBoundingClientRect().width }));
  expect(narrow.width).toBeLessThanOrEqual(narrow.viewport);
  expect(narrow.sidebar).toBe(58);
  expect(narrow.composer).toBeGreaterThan(0);
  await prompt.fill('');
  await prompt.pressSequentially(promptText, { delay: 0 });
  const narrowPrompt = await prompt.evaluate(node => ({ clientWidth: node.clientWidth, scrollWidth: node.scrollWidth, scrollHeight: node.scrollHeight, clientHeight: node.clientHeight, scrollTop: node.scrollTop, overflowY: getComputedStyle(node).overflowY, valueLength: (node as HTMLTextAreaElement).value.length }));
  expect(narrowPrompt.scrollWidth).toBeLessThanOrEqual(narrowPrompt.clientWidth + 1);
  expect(narrowPrompt.clientHeight).toBeGreaterThan(76);
  expect(narrowPrompt.scrollHeight).toBeGreaterThan(narrowPrompt.clientHeight);
  expect(narrowPrompt.scrollTop).toBeGreaterThan(0);
  expect(narrowPrompt.overflowY).toBe('auto');
  await page.screenshot({ path: `${temp}/thai-content-480.png`, animations: 'disabled' });
  for (const width of [1100, 480]) {
    const input = `${temp}/thai-content-${width}.png`;
    execFileSync('cwebp', ['-quiet', '-q', '86', '-m', '6', '-resize', '1600', '0', input, '-o', `${baseline}/thai-content-${width}.webp`]);
  }
});
