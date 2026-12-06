import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2020',
  outfile: 'game.js',
  legalComments: 'eof'
});

let html = await readFile('index.html', 'utf8');
const jsRev = createHash('sha256').update(await readFile('game.js')).digest('hex').slice(0, 16);
const cssRev = createHash('sha256').update(await readFile('style.css')).digest('hex').slice(0, 12);

html = html.replace(/src="game\.js(?:\?v=[a-f0-9]+)?"/, `src="game.js?v=${jsRev}"`);
html = html.replace(/href="style\.css(?:\?v=[a-f0-9]+)?"/, `href="style.css?v=${cssRev}"`);

if (!html.includes(`game.js?v=${jsRev}`)) throw new Error('Missing game entry');
await writeFile('index.html', html);
console.log(`Built game.js?v=${jsRev} & style.css?v=${cssRev}`);
