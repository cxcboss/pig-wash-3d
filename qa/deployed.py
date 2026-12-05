"""Verify the public Pages files against this checkout and use the live shower."""
import hashlib
import json
import os
import sys
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright

site, revision = sys.argv[1:]
def fetch(url):
    with urlopen(Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'PigBath-release-verification'}), timeout=20) as response:
        return response.read()

paths = ['index.html', 'style.css', 'mark.svg', 'game.js'] + sorted(str(p) for p in Path('art').iterdir() if p.is_file())
verified = {}
for path in paths:
    remote = fetch(urljoin(site, path) + '?version=' + revision)
    assert remote == Path(path).read_bytes(), path
    verified[path] = hashlib.sha256(remote).hexdigest()

with sync_playwright() as pw:
    opts = {'args': ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']}
    if os.getenv('PIG_CHROMIUM') or Path('/tmp/chromium').exists():
        opts['executable_path'] = os.getenv('PIG_CHROMIUM', '/tmp/chromium')
    browser = pw.chromium.launch(**opts)
    page = browser.new_page(viewport={'width': 390, 'height': 750})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    status = page.goto(site, wait_until='networkidle').status
    assert status == 200
    page.wait_for_function("document.getElementById('lesson').hidden")
    assert page.title() == '猪猪冲冲澡'
    page.mouse.move(155, 363)
    page.mouse.down()
    page.wait_for_function("Number(document.querySelector('.track').getAttribute('aria-valuenow')) > 0")
    page.screenshot(path='evidence/public-pages-washing.png')
    page.mouse.up()
    progress = int(page.locator('.track').get_attribute('aria-valuenow'))
    assert progress > 0 and not errors
    browser.close()
report = dict(url=site, revision=revision, status=status, runtimeFiles=verified, cleanAfterHit=progress, errors=errors)
Path('evidence/public-pages.json').write_text(json.dumps(report, ensure_ascii=False, indent=2))
print(report)
