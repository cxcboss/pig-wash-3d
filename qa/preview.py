from pathlib import Path
from playwright.sync_api import sync_playwright
import os,sys,threading,http.server
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
os.environ['PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS']='1'
out=Path('test-results');out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 for engine in sys.argv[1:] or ['chromium','webkit']:
  args={'executable_path':os.environ.get('PIG_CHROMIUM','/tmp/chromium'),'args':['--enable-unsafe-swiftshader','--use-angle=swiftshader','--no-sandbox']} if engine=='chromium' else {}
  browser=getattr(pw,engine).launch(**args)
  page=browser.new_page(viewport={'width':390,'height':750},has_touch=True,device_scale_factor=1)
  page.on('console',lambda msg:print(msg.type,msg.text[:1500],flush=True) if msg.type in ('error','warning') else None)
  page.on('pageerror', lambda e:print('PAGE ERROR',e,flush=True))
  page.goto(f'http://127.0.0.1:{server.server_port}');page.wait_for_timeout(1600)
  page.screenshot(path=str(out/(engine+'-phone.png')))
  page.set_viewport_size({'width':1080,'height':730});page.wait_for_timeout(500);page.screenshot(path=str(out/(engine+'-wide.png')))
  print(engine,browser.version, page.locator('#stage').bounding_box(),flush=True)
  browser.close()
