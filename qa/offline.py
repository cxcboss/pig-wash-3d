"""Package the same built game as a self-contained offline HTML for private delivery."""
from pathlib import Path
from base64 import b64encode
import sys,re
out=Path(sys.argv[1])
html=Path('index.html').read_text()
logo='data:image/svg+xml;base64,'+b64encode(Path('mark.svg').read_bytes()).decode()
html=html.replace('mark.svg',logo).replace('<link rel="stylesheet" href="style.css">','<style>'+Path('style.css').read_text()+'</style>')
for icon in Path('art').glob('*.png'):
 html=html.replace(str(icon),'data:image/png;base64,'+b64encode(icon.read_bytes()).decode())
script=Path('game.js').read_text().replace('</script','<\\/script')
for plate in Path('art').glob('*.webp'):
 script=script.replace(str(plate),'data:image/webp;base64,'+b64encode(plate.read_bytes()).decode())
html,count=re.subn(r'<script type="module" src="game[.]js(?:[?]v=[a-f0-9]+)?"></script>',lambda _: '<script type="module">'+script+'</script>',html)
assert count==1,'missing game entry'
html=html.replace('</html>','<!--\n'+Path('THIRD_PARTY_LICENSES.txt').read_text().replace('--','—')+'\n-->\n</html>')
out.write_text(html)
