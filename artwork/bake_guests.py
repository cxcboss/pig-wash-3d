from pathlib import Path
import sys,base64,subprocess,threading,http.server,os
from playwright.sync_api import sync_playwright
out=Path('test-results/guest-bake');out.mkdir(exist_ok=True,parents=True)
subprocess.run(['node_modules/.bin/esbuild','artwork/guests.js','--bundle','--outfile='+str(out/'guests.js')],check=True)
(out/'index.html').write_text('<script src="guests.js"></script>')
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('PIG_CHROMIUM') or ('/tmp/chromium' if Path('/tmp/chromium').is_file() else None),args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
 page=browser.new_page();page.goto(f'http://127.0.0.1:{server.server_port}/{out}/')
 for species in sys.argv[1:] or ['pig','rabbit','bear','capybara','dumpling','ginger','panda','lamb']:
  png=page.evaluate('type=>guestPortrait(type)',species)
  Path('art/guest-'+species+'.png').write_bytes(base64.b64decode(png.split(',')[1]))
 browser.close()
