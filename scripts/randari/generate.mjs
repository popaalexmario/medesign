// Generează randările 3D din scenes.mjs în public/img/blog/randari/<nume>.webp (1200x630).
// three.js nu e dependență a site-ului: se instalează separat și i se dă calea.
//   npm i --prefix /tmp/three three@0.170.0
//   THREE_DIR=/tmp/three/node_modules/three node scripts/randari/generate.mjs [nume...]
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
import { scenes } from './scenes.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const dir = process.env.THREE_DIR;
if (!dir) throw new Error('Setează THREE_DIR (vezi comentariul de sus).');
const out = 'public/img/blog/randari'; mkdirSync(out, { recursive: true });
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(scenes);

const html = `<!doctype html><body style="margin:0"><canvas id="c" width="1200" height="630"></canvas><script type="module">
import * as T from '/three.js'; import { build } from '/scenes.mjs';
window.render = (name) => {
  const r = new T.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(2); r.setSize(1200, 630, false); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
  const s = new T.Scene(); s.background = new T.Color(0xdfe7ee); s.fog = new T.Fog(0xdfe7ee, 45, 110);
  s.add(new T.HemisphereLight(0xe8f0f8, 0x8b8570, 1.7));
  const sun = new T.DirectionalLight(0xfff0d8, 3.1); sun.position.set(-18, 30, 22); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 100 }); s.add(sun);
  const v = build(name, T, s); const c = new T.PerspectiveCamera(v.fov, 1200 / 630, 0.1, 300); c.position.set(...v.pos); c.lookAt(...v.look);
  r.render(s, c); return document.getElementById('c').toDataURL('image/png');
};
window.gata = true;
</script></body>`;
const files = { '/': ['text/html', html], '/three.js': ['text/javascript', readFileSync(`${dir}/build/three.module.js`)], '/scenes.mjs': ['text/javascript', readFileSync(new URL('./scenes.mjs', import.meta.url))] };
const srv = createServer((q, a) => { const f = files[q.url]; if (!f) { a.writeHead(404); return a.end(); } a.writeHead(200, { 'content-type': f[0] + '; charset=utf-8' }); a.end(f[1]); }).listen(0);
const url = `http://127.0.0.1:${srv.address().port}/`;
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const n of names) {
  const p = await b.newPage(); p.on('pageerror', (e) => console.error(n, e.message));
  await p.goto(url); await p.waitForFunction('window.gata');
  const d = await p.evaluate((x) => window.render(x), scenes[n]);
  const label = Buffer.from('<svg width="1200" height="630"><rect x="958" y="592" width="230" height="26" rx="6" fill="#121417" fill-opacity=".62"/><text x="1073" y="610" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" fill="#fff">randare ilustrativă · ME Design</text></svg>');
  await sharp(Buffer.from(d.split(',')[1], 'base64')).resize(1200, 630).composite([{ input: label }]).webp({ quality: 84 }).toFile(`${out}/${n}.webp`);
  console.log('randare', n); await p.close();
}
await b.close(); srv.close();
