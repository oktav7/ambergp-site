// Draws docs/img/og.png, docs/img/icon-48.png and docs/apple-touch-icon.png with the browser that ships in gstack.
const { readFileSync } = require('node:fs');
const { homedir } = require('node:os');
const { join } = require('node:path');
const { chromium } = require(join(homedir(), '.claude/skills/gstack/node_modules/playwright'));
const docs = join(import.meta.dir, '../docs');
const icon = readFileSync(join(docs, 'img/icon.svg'), 'utf8');
const square = icon.replace('rx="11"', 'rx="0"');
const og = `<style>body{margin:0;width:1200px;height:630px;background:#ffbf00;color:#231a00;font-family:system-ui,-apple-system,sans-serif;box-sizing:border-box;padding:76px 84px;display:flex;flex-direction:column;justify-content:space-between}
b{display:flex;align-items:center;gap:20px;font-size:38px;font-weight:680}b svg{width:44px;height:54px}h1{margin:0;font-size:92px;line-height:1.04;letter-spacing:-.03em;font-weight:750;max-width:1000px}p{margin:0;font-size:34px}</style>
<b><svg viewBox="0 0 26 32"><path d="M13 0C13 0 26 12.6 26 20.2A13 11.8 0 0 1 0 20.2C0 12.6 13 0 13 0Z" fill="#231a00"/><circle cx="16.5" cy="20.5" r="3.2" fill="#ffbf00"/></svg>Amber Growth Partners</b>
<h1>Software that makes more of what you already have.</h1><p>Linnea and My Feed My Rules, by Ed Mitsura</p>`;
const browser = await chromium.launch({ channel: 'chromium', headless: true });
const draw = async (html, width, height, file, omitBackground = false) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(html);
  await page.screenshot({ path: join(docs, file), omitBackground });
};
await draw(og, 1200, 630, 'img/og.png');
await draw(`<style>body{margin:0}svg{display:block}</style>${icon}`, 48, 48, 'img/icon-48.png', true);
await draw(`<style>body{margin:0}svg{display:block}</style>${square}`, 180, 180, 'apple-touch-icon.png');
await browser.close();
