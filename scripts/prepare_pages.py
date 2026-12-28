"""Generate a Pages artifact with its own URLs, leaving sources unchanged."""
import sys
import shutil
from pathlib import Path
from urllib.parse import urlparse

base=sys.argv[1].rstrip('/')+'/'
if urlparse(base).scheme!='https' or not urlparse(base).netloc:
    raise SystemExit('Missing HTTPS Pages base URL')
out=Path('_site')
shutil.copytree('dist',out)
for path in [*out.glob('*.html'),out/'sitemap.xml',out/'robots.txt']:
    html=path.read_text(encoding='utf-8')
    path.write_text(html.replace('https://cvn-dom.ru/',base),encoding='utf-8')
(out/'.nojekyll').touch()
