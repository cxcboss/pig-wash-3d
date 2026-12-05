"""Render original Three.js miniatures to transparent HUD sprites."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from base64 import b64decode
import http.server,threading,os,subprocess
from PIL import Image
from io import BytesIO
out=Path('test-results/prop-bake');out.mkdir(parents=True,exist_ok=True)
subprocess.run(['node_modules/.bin/esbuild','artwork/tools.js','--bundle','--format=iife','--outfile='+str(out/'tools.js')],check=True)
(out/'index.html').write_text('<script src="tools.js"></script>')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
 opts={'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader']}
 if Path('/tmp/chromium').exists():opts['executable_path']='/tmp/chromium'
 b=p.chromium.launch(**opts);page=b.new_page();page.goto(f'http://127.0.0.1:{srv.server_port}/{out}/')
 Path('art').mkdir(exist_ok=True)
 for name in ['shower','turn','bell','lens','replay']:
  raw=page.evaluate('n=>bakeTool(n)',name).split(',')[1];im=Image.open(BytesIO(b64decode(raw))).convert('RGBA')
  trim=im.crop(im.getbbox());pad=Image.new('RGBA',(256,256));trim.thumbnail((240,236),Image.Resampling.LANCZOS);pad.alpha_composite(trim,((256-trim.width)//2,(256-trim.height)//2));pad.save('art/'+name+'.png',optimize=True)
 b.close()
