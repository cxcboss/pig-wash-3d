// 全自动 3D 美术资源烘焙脚本（Node + esbuild + Playwright + Canvas 自动裁边居中）：
// 1) 重烘全部 4 张 3D 动物头像（art/guest-{pig,rabbit,bear,capybara}.png）
// 2) 重烘全部 3D 道具图标（shower, jet, foam, next, recenter, bell, lens, replay, turn）
// 3) 可选输出 --inspect 质检拼图到 test-results/inspect/ 便于人工核验兔子/水豚造型与头饰无穿模
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);
let playwright;
try {
  playwright = require('playwright');
} catch {
  playwright = require('/Users/chenxincheng/.npm-global/lib/node_modules/playwright');
}

const doInspect = process.argv.includes('--inspect');
const outDir = 'test-results/asset-bake';
await mkdir(outDir, { recursive: true });
await mkdir('art', { recursive: true });

// 打包两个离线烘焙入口
await Promise.all([
  build({ entryPoints: ['artwork/guests.js'], bundle: true, format: 'iife', outfile: `${outDir}/guests.js` }),
  build({ entryPoints: ['artwork/tools.js'], bundle: true, format: 'iife', outfile: `${outDir}/tools.js` })
]);

// 辅助静态页（内嵌自动裁边居中到 256x256 的 2D Canvas 函数，无需依赖额外图像库）
const html = `<!doctype html><meta charset="utf-8"><body>
<script>
window.trimAndFit = (dataUrl, size = 256, pad = 12) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
    let minX = width, minY = height, maxX = 0, maxY = 0;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3] > 6) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    const cw = Math.max(1, maxX - minX + 1);
    const ch = Math.max(1, maxY - minY + 1);
    const out = document.createElement('canvas');
    out.width = out.height = size;
    const octx = out.getContext('2d');
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    const avail = size - pad * 2;
    const scale = Math.min(avail / cw, avail / ch);
    const dw = cw * scale, dh = ch * scale;
    octx.drawImage(c, minX, minY, cw, ch, (size - dw) / 2, (size - dh) / 2, dw, dh);
    resolve(out.toDataURL('image/png'));
  };
  img.onerror = reject;
  img.src = dataUrl;
});
</script>
<script src="/${outDir}/guests.js"></script>
<script src="/${outDir}/tools.js"></script>
</body>`;
await writeFile(`${outDir}/index.html`, html);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.bin': 'application/octet-stream',
  '.png': 'image/png'
};
const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    const filePath = path.join(process.cwd(), urlPath === '/' ? `${outDir}/index.html` : urlPath.slice(1));
    const buf = await readFile(filePath);
    res.setHeader('Content-Type', mimeTypes[path.extname(filePath)] || 'application/octet-stream');
    res.end(buf);
  } catch {
    res.statusCode = 404;
    res.end('Not Found');
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;

const browser = await playwright.chromium.launch({
  args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader']
});

try {
  const page = await browser.newPage();
  page.on('pageerror', err => console.error('Bake page error:', err));
  await page.goto(`http://127.0.0.1:${port}/${outDir}/index.html`, { waitUntil: 'load' });

  // 1. 烘焙 4 张 3D 动物头像（224x224 透明底，居中饱满）
  for (const species of ['pig', 'rabbit', 'bear', 'capybara']) {
    const raw = await page.evaluate(s => window.guestPortrait(s), species);
    const fitted = await page.evaluate(u => window.trimAndFit(u, 224, 10), raw);
    await writeFile(`art/guest-${species}.png`, Buffer.from(fitted.split(',')[1], 'base64'));
    console.log(`Baked art/guest-${species}.png`);
  }

  // 2. 烘焙全部 3D 道具图标（256x256 透明底，统一比例留白）
  for (const tool of ['shower', 'jet', 'foam', 'next', 'recenter', 'bell', 'lens', 'replay', 'turn']) {
    const raw = await page.evaluate(n => window.bakeTool(n), tool);
    const fitted = await page.evaluate(u => window.trimAndFit(u, 256, 10), raw);
    await writeFile(`art/${tool}.png`, Buffer.from(fitted.split(',')[1], 'base64'));
    console.log(`Baked art/${tool}.png`);
  }

  // 3. 如传入 --inspect，生成多角度（含头饰与泥渍）质检图
  if (doInspect) {
    await mkdir('test-results/inspect', { recursive: true });
    const shots = [
      ['rabbit-front-crown', 'rabbit', 0.42, true, false],
      ['rabbit-side', 'rabbit', 1.45, true, false],
      ['rabbit-back', 'rabbit', 2.85, true, false],
      ['capybara-front-crown', 'capybara', 0.48, true, false],
      ['capybara-mud', 'capybara', 0.48, false, true],
      ['bear-crown-mud', 'bear', 0.44, true, true],
      ['pig-crown', 'pig', 0.44, true, false]
    ];
    for (const [name, sp, yaw, crown, mud] of shots) {
      const png = await page.evaluate(([s, y, c, m]) => window.inspectGuest(s, y, c, m), [sp, yaw, crown, mud]);
      await writeFile(`test-results/inspect/${name}.png`, Buffer.from(png.split(',')[1], 'base64'));
    }
    console.log('Saved inspection renders to test-results/inspect/');
  }
} finally {
  await browser.close();
  server.close();
}
