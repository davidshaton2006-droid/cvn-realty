from html.parser import HTMLParser
from pathlib import Path
import re,json,xml.etree.ElementTree as ET
class Test(HTMLParser):
 def handle_starttag(self,t,attrs):
  if t not in ('input','img','br','meta','link'):self.stack.append(t)
 def handle_endtag(self,t):assert self.stack.pop()==t,t
maps={e.text for e in ET.parse('sitemap.xml').iter() if e.tag.endswith('loc')}
titles=set(); desc=set()
for p in Path('.').glob('*.html'):
 s=p.read_text()
 tester=Test();tester.stack=[];tester.feed(s);assert not tester.stack
 ids=re.findall(' id="([^"]+)"',s);assert len(ids)==len(set(ids)) and s.count('<h1>')==1
 for path in re.findall('(?:src|href)="([^"]+)"',s):
  if ':' in path:continue
  name,_,frag=path.partition('#')
  dest=Path(name.split("?")[0] or p)
  if dest.is_dir():dest=dest/'index.html'
  assert dest.exists(),dest
  if frag:assert 'id="'+frag+'"' in dest.read_text(),(p,frag)
 for pic in re.findall('srcset="([^"]+)"',s):
  assert all(Path(x.split()[0]).exists() for x in pic.split(','))
 url=re.search('rel="canonical" href="(.*?)"',s)[1]
 maps.remove(url)
 schema=json.loads(re.search('application/ld\\+json">(.*?)</script>',s)[1])
 assert schema['@graph'][1]['url']==url
 titles.add(re.search('<title>(.*?)</title>',s)[1]);desc.add(re.search('name="description" content="(.*?)"',s)[1])
 assert '300+ сделок' not in s and 'Сочи' not in s
assert len(titles)==len(desc)==17 and not maps
print('17 pages, HTML nesting, unique IDs, descriptions, titles, anchors, assets, sitemap, JSON-LD OK')
