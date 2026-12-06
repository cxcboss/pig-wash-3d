"""Verify the built resources by HTTPS and interact with the public game using Chromium."""
import hashlib, json, mimetypes, os, subprocess, sys
from pathlib import Path
from urllib.parse import urljoin,urlsplit
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
site,revision=sys.argv[1:]
out=Path('test-results/v3/public');out.mkdir(parents=True,exist_ok=True)
def fetch(url):
 return subprocess.check_output(['curl','--fail','--silent','--show-error','--location','--max-time','25','--retry','2',url])
paths=['index.html','style.css','mark.svg','game.js']+[str(f) for folder in ['art','meshes'] for f in sorted(Path(folder).iterdir()) if f.is_file()]
def verify(p):
 data=fetch(urljoin(site,p)+'?release='+revision)
 assert data==Path(p).read_bytes(),p
 return p,hashlib.sha256(data).hexdigest()
with ThreadPoolExecutor(max_workers=4) as pool:verified=dict(pool.map(verify,paths))
url=site+'?release='+revision[:7]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('PIG_CHROMIUM','/tmp/chromium'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':360,'height':640},device_scale_factor=2)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 if os.getenv('PIG_OS_TLS'):
  def transport(route):
   target=route.request.url
   assert target.startswith(site)
   pathname=urlsplit(target).path
   route.fulfill(status=200,content_type=('text/html' if pathname.endswith('/') else mimetypes.guess_type(pathname)[0]) or 'application/octet-stream',body=fetch(target))
  page.route('**/*',transport)
 status=page.goto(url,timeout=180000).status
 assert status==200 and '温泉汤印' in page.title()
 page.wait_for_function("!!document.querySelector('canvas').getContext('webgl2') && document.querySelector('#lesson').hidden")
 guests={}
 for animal in ['pig','capybara','rabbit','bear','dumpling','ginger','panda','lamb']:
  if animal!='pig':
   page.locator('#guests').click();page.locator('[data-animal='+animal+']').click()
   page.wait_for_function("v=>document.querySelector('[data-animal][aria-pressed=true]').dataset.animal===v",arg=animal)
  assert page.locator('.track').get_attribute('aria-valuenow')=='0'
  page.mouse.move(170,356);page.mouse.down();page.wait_for_function("Number(document.querySelector('.track').getAttribute('aria-valuenow'))>0")
  if animal=='capybara':page.screenshot(path=str(out/'public.jpg'),quality=82,scale='css')
  page.mouse.up();guests[animal]=int(page.locator('.track').get_attribute('aria-valuenow'))
 page.locator('#order-badge').click();assert page.locator('#order-map button').count()==20
 page.locator('[data-level="1"]').click();page.locator('#order-hud').wait_for()
 assert not errors
 report=dict(url=url,commit=revision,webgl2=True,status=status,resources=verified,guests=guests,errors=errors)
 (out/'public.json').write_text(json.dumps(report,indent=2));print(len(verified),guests)
 b.close()
