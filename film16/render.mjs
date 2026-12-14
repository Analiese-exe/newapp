// Usage:
//   node render.mjs sheet <out.png> [step=0.5]     contact sheet, one frame per step (default: one per beat)
//   node render.mjs frames <outdir> t1,t2,...      individual PNG frames
//   node render.mjs video <out.mp4> [fps=30] [audio.wav]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, r));
const port = server.address().port;

const browser = await chromium.launch({ args: ['--force-color-profile=srgb', '--disable-lcd-text', '--font-render-hinting=none', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.error('PAGE ERROR', e.message));
await page.goto(`http://127.0.0.1:${port}/index.html`);
await page.evaluate(() => window.ready());
const cues = await page.evaluate(() => window.CUES);

async function shot(t, type = 'png') {
  await page.evaluate(t => window.seek(t), t);
  return page.screenshot({ type, ...(type === 'jpeg' ? { quality: 95 } : {}) });
}

const [mode, out, arg3, arg4] = process.argv.slice(2);
if (mode === 'frames') {
  fs.mkdirSync(out, { recursive: true });
  for (const t of arg3.split(',').map(Number)) fs.writeFileSync(path.join(out, `t${t.toFixed(2)}.png`), await shot(t));
} else if (mode === 'sheet') {
  const step = arg3 ? Number(arg3) : 60 / cues.bpm;
  const times = []; for (let t = 0.05; t < cues.duration; t += step) times.push(+t.toFixed(3));
  const tmp = fs.mkdtempSync('/tmp/sheet-');
  for (const [i, t] of times.entries()) fs.writeFileSync(path.join(tmp, `f${String(i).padStart(4, '0')}.jpg`), await shot(t, 'jpeg'));
  const cols = 8, rows = Math.ceil(times.length / cols);
  await new Promise((res, rej) => spawn('ffmpeg', ['-v', 'error', '-y', '-i', path.join(tmp, 'f%04d.jpg'), '-vf', `scale=480:-1,drawtext=text='%{n}':x=6:y=6:fontsize=18:fontcolor=white@0.7,tile=${cols}x${rows}:padding=4`, '-frames:v', '1', out], { stdio: 'inherit' }).on('close', c => c ? rej(c) : res()));
  console.log('sheet', out, times.length, 'frames, step', step.toFixed(3));
} else if (mode === 'video') {
  const fps = Number(arg3 || cues.fps); const n = Math.round(cues.duration * fps);
  const args = ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
  if (arg4) args.push('-i', arg4, '-c:a', 'aac', '-b:a', '256k', '-shortest');
  args.push('-c:v', 'libx264', '-preset', process.env.PRESET || 'slow', '-crf', process.env.CRF || '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const buf = await shot(i / fps, 'png');
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 150 === 0) console.log(`frame ${i}/${n} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log('video', out);
}
await browser.close(); server.close();
