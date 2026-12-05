"""Bake the original static environment for the CPU renderer."""
import os, subprocess, http.server, threading, base64
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path('test-results/courtyard-bake');out.mkdir(parents=True,exist_ok=True)
subprocess.run(['node_modules/.bin/esbuild','artwork/plates.js','--bundle','--outfile='+str(out/'plates.js')],check=True)
(out/'index.html').write_text('<script src="plates.js"></script>')
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    opts={'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader']}
    if Path('/tmp/chromium').exists():opts['executable_path']='/tmp/chromium'
    b=p.chromium.launch(**opts);page=b.new_page();page.goto(f'http://127.0.0.1:{server.server_port}/{out}/')
    for name,spec in [('near',[.55,5,9,700,1260]),('middle',[1,7,7,1008,1008]),('wide',[1.8,15,6,1800,720])]:
        data=page.evaluate('spec=>bakeCourtyard(spec)',spec)
        Path('art/courtyard-'+name+'.webp').write_bytes(base64.b64decode(data.split(',')[1]))
    b.close()
