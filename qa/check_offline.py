from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,sys
with sync_playwright() as p:
 opts={'args':['--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.getenv('PIG_CHROMIUM') or Path('/tmp/chromium').exists():opts['executable_path']=os.getenv('PIG_CHROMIUM','/tmp/chromium')
 b=p.chromium.launch(**opts);page=b.new_page(viewport={'width':1080,'height':730})
 schemes=[];errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:schemes.append(r.url.split(':')[0]))
 page.goto(Path(sys.argv[1]).resolve().as_uri());page.wait_for_timeout(1200);page.screenshot(path='evidence/desktop.png')
 page.mouse.move(478,359);page.mouse.down();samples=[]
 for i in range(6):
  page.wait_for_timeout(1650);samples.append(int(page.locator('.track').get_attribute('aria-valuenow')))
 page.mouse.up()
 stats=dict(stationary=samples,externalRequests=sum(s in ['http','https'] for s in schemes),pageErrors=errors)
 print(stats,flush=True);assert samples[-1]>0 and samples[-1]==samples[-2]==samples[-3] and not stats['externalRequests'] and not errors
 Path('evidence/offline.json').write_text(json.dumps(stats,indent=2));b.close()
