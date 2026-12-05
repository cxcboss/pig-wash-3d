import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {readFile,writeFile} from 'node:fs/promises';

await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',target:'es2020',outfile:'game.js',legalComments:'eof'});
const html=await readFile('index.html','utf8');
const revision=createHash('sha256').update(await readFile('game.js')).digest('hex').slice(0,16);
const entry=html.replace(/src="game\.js(?:\?v=[a-f0-9]+)?"/,'src="game.js?v='+revision+'"');
if(!entry.includes('game.js?v='+revision))throw new Error('Missing game entry');
await writeFile('index.html',entry);
