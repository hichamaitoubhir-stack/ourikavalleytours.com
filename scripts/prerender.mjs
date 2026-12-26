import fs from 'node:fs';
import path from 'node:path';
import { preview } from 'vite';
import puppeteer from 'puppeteer';

const outDir = 'dist';

// Every HTML page created by the build (except 404.html)
const files = fs
  .readdirSync(outDir, { recursive: true })
  .map((f) => String(f).replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.html') && f !== '404.html')
  .filter((f) => fs.readFileSync(path.join(outDir, f), 'utf8').includes('<div id="root">'));

const server = await preview({ preview: { port: 4173 } });
const base = server.resolvedUrls.local[0];
const browser = await puppeteer.launch();
const results = [];

try {
  const page = await browser.newPage();

  for (const file of files) {
    const route = file === 'index.html' ? '' : file.replace(/\.html$/, '');
    await page.goto(base + route, { waitUntil: 'networkidle2' });
    const content = await page.$eval('#root', (el) => el.innerHTML);
    results.push([file, content]);
    console.log('rendered', `/${route}`, `(${content.length} characters)`);
  }
} finally {
  await browser.close();
  await new Promise((resolve) => server.httpServer.close(resolve));
}

// Save only the page content; titles and meta tags stay as they are
for (const [file, content] of results) {
  const target = path.join(outDir, file);
  const html = fs.readFileSync(target, 'utf8');
  const open = '<div id="root">';
  const start = html.indexOf(open) + open.length;
  const end = html.lastIndexOf('</div>', html.lastIndexOf('</body>'));

  fs.writeFileSync(target, html.slice(0, start) + content + html.slice(end));
}