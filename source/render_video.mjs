import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const startS = process.argv[2] ?? '0';
const endS = process.argv[3] ?? '60';
const outDir = path.resolve('output/creative-vasishtha-intro');
fs.mkdirSync(outDir, { recursive: true });

// Clear previous PNGs when doing full render
if (startS === '0' && endS === '60') {
  for (const f of fs.readdirSync(outDir)) {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(outDir, f));
  }
}

console.log(`Starting Vite for render range [${startS}, ${endS}]...`);
const vite = spawn(process.execPath, ['./node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '9042', '--strictPort'], {
  cwd: process.cwd(),
  stdio: ['ignore', 'pipe', 'pipe'],
});

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Vite startup timeout')), 20000);
  vite.stdout.on('data', chunk => {
    const txt = chunk.toString();
    if (txt.includes('9042')) {
      clearTimeout(timer);
      resolve();
    }
  });
  vite.stderr.on('data', chunk => {
    const txt = chunk.toString();
    if (txt.toLowerCase().includes('error')) console.error('[VITE]', txt);
  });
});

let browser;
try {
  browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  page.on('console', msg => {
    if (msg.type() === 'error') console.error('[PAGE ERR]', msg.text());
  });
  page.on('pageerror', err => console.error('[PAGE EXCEPTION]', err));

  await page.goto(`http://127.0.0.1:9042/render.html?start=${startS}&end=${endS}`, {
    waitUntil: 'domcontentloaded',
  });

  let lastFrame = -1;
  while (true) {
    const st = await page.evaluate(() => window.__MC_STATUS__);
    if (st && st.frame !== lastFrame) {
      lastFrame = st.frame ?? 0;
      if (lastFrame % 90 === 0 || st.done) {
        console.log(`Frame ${lastFrame}`);
      }
    }
    if (st && st.done) {
      console.log('FINAL STATUS:', JSON.stringify(st, null, 2));
      if (st.result !== 0) {
        process.exitCode = 1;
      }
      break;
    }
    await new Promise(r => setTimeout(r, 400));
  }
} finally {
  if (browser) await browser.close();
  vite.kill('SIGTERM');
}
