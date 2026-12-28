"""Rebuild city and property pages from pages.py and the current shared site sections."""
import json,re,html
from pathlib import Path
from pages import properties,cities
out=Path(__file__).resolve().parents[1]/'dist'
home=(out/'index.html').read_text()
base='https://cvn-dom.ru/'
def section(key):return re.search(f'<section [^>]*id="{key}".*?</section>',home,re.S)[0]
def photo(n,top=False):
 alt={0:'Консультация по документам',1:'Осмотр жилой квартиры',4:'Собственница проверяет расчёт',7:'Подписание договора',9:'Оценка недвижимости по плану',10:'Осмотр дома и участка',11:'Проверка плана земельного участка',12:'Осмотр коммерческого помещения',13:'Встреча с собственником во дворе многоквартирного дома'}[n]
 return f'<img src="{n}.webp" width="1536" height="1024" srcset="{n}-sm.webp 768w, {n}.webp 1536w" sizes="(max-width:760px) 94vw, 46vw" alt="{alt}" decoding="async" '+('fetchpriority="high"' if top else 'loading="lazy"')+'>'
def directory(city=''):
 heading='Что хотите продать?'
 if city:heading='Что хотите продать в '+cities[city][1]+'?'
 suffix='?city='+city if city else ''
 cards=''.join(f'<a href="{k}.html{suffix}" data-property="{k}">{photo(v[3])}<span>{v[0]}</span></a>' for k,v in properties.items())
 return f'<section class="block catalog" id="objects"><h2>{heading}</h2><div class="propertyGrid">{cards}</div></section>'
def head(key,title,desc,n):
 s=home.split('<main id="content">')[0]
 url=base+key+'.html'
 s=re.sub('<title>.*?</title>',f'<title>{title}</title>',s)
 s=re.sub('(<meta (?:name="description"|property="og:description") content=")[^"]+',lambda m:m[1]+desc,s)
 s=re.sub('(<meta property="og:title" content=")[^"]+',lambda m:m[1]+title,s)
 s=s.replace('href="'+base+'"','href="'+url+'"').replace('content="'+base+'"','content="'+url+'"')
 s=s.replace('content="'+base+'4.webp"','content="'+base+str(n)+'.webp"')
 graph=json.loads(re.search('application/ld\\+json">(.*?)</script>',s)[1])
 site,web=graph['@graph']
 web.update({'name':title,'description':desc,'@id':url+'#page','url':url})
 web['mainEntity']['name']=title.split(' |')[0]
 if key in cities:web['mainEntity']['areaServed']={'@type':'City','name':cities[key][0]}
 crumbs=[('Главная',base),('Выкуп',base+'vykup.html'),(title.split(' |')[0],url)]
 graph['@graph'].append({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i+1,'name':v[0],'item':v[1]} for i,v in enumerate(crumbs)]})
 return re.sub('<script type="application/ld\\+json">.*?</script>',lambda m:'<script type="application/ld+json">'+json.dumps(graph,ensure_ascii=False)+'</script>',s)+'<main id="content">'
def page(key,label,main,desc,n,second,subtitle,rows,questions):
 city=key in cities
 title=(label if city else label+' в Краснодарском крае и Крыму')+' | ЦВН'
 hero=f'''<section class="lead inner landing"><div><a class="parent" href="vykup.html">Выкуп недвижимости</a><h1>{main}</h1><p>{desc}</p><button class="pill" data-start="0">Оценить бесплатно</button></div>{photo(n,True)}</section>'''
 facts='''<div class="terms"><div><b>24 часа</b>на предварительную оценку</div><div><b>75%</b>от рыночной стоимости</div><div><b>Свои средства</b>без поиска покупателя</div></div>'''
 local=directory(key) if city else '''<section class="block area" id="geo"><h2>Где находится объект?</h2><p>Работаем по всему Краснодарскому краю и Республике Крым. Выберите город или оставьте номер, если объект находится в другом населённом пункте этих регионов.</p><div class="towns">'''+''.join(f'<a href="{c}.html?object={key}">{t[0]}</a>' for c,t in cities.items())+'''<button data-start="0">Другой населённый пункт</button></div></section>'''
 detail=f'<section class="columns block illustrated"><div class="cover">{photo(second)}<h2>{subtitle}</h2></div><div>'+''.join(f'<article><h3>{a}</h3><p>{b}</p></article>' for a,b in rows)+'</div></section>'
 faq='<section class="columns block" id="faq"><h2>Частые вопросы</h2><div>'+''.join(f'<details><summary>{q}</summary>{a}</details>' for q,a in questions)+'</div></section>'
 quick=section('quick')
 if city:
  if key=='krasnodar':
   localInfo='<h2>Встреча в Краснодаре</h2><p>Обсудите объект по телефону или договоритесь о встрече в офисе на Восточно-Кругликовской, 24, на втором этаже.</p><a href="kontakty.html">Контакты и карта</a>'
  else:
   localInfo='<h2>Начните со звонка</h2><p>Офис находится в Краснодаре. Для первой консультации ехать туда не нужно. Расскажите, где находится объект и кто сможет показать его на месте.</p><a href="tel:+79884250085">+7 988 425-00-85</a>'
  quick=re.sub('<div>.*?</div><form','<div>'+localInfo+'</div><form',quick,count=1)
  local+=detail+quick
 else:
  local=detail+quick+local
 price=section('price')
 if second==9:price=re.sub('<img [^>]+>',photo(0),price,count=1)
 related={'kvartiry':['ipoteka','dolgi','nasledstvo'],'doma':['nasledstvo','pereezd','arest'],'uchastki':['arest','nasledstvo','srochno'],'kommerciya':['srochno','dolgi','arest'],'krasnodar':['ipoteka','pereezd','srochno'],'kropotkin':['nasledstvo','dolgi','pereezd']}
 case=section('cases')
 case=re.sub('<a href="(\\w+).html".*?</a>',lambda m:m[0] if m[1] in related[key] else '',case)
 if key in ('doma','kropotkin'):case=case.replace('Квартира досталась по наследству','Дом достался по наследству')
 if key in ('uchastki','kommerciya'):case=case.replace('Квартира досталась по наследству','Участок достался по наследству')
 if city:
  case+='<section class="block area" id="geo"><h2>Другие города</h2><div class="towns">'+''.join(f'<a href="{c}.html">{v[0]}</a>' for c,v in cities.items() if c!=key)+'<a href="./#geo">Все города и населённые пункты</a></div></section>'
 tail=section('contacts')+'</main>'+home.split('</main>')[1]
 result=head(key,title,desc,n)+hero+facts+local+price+faq+case+tail
 (out/(key+'.html')).write_text(result)
for k,(city,where,n,i,desc,subtitle,rows,faq) in cities.items():
 label='Выкуп недвижимости в '+where
 page(k,label,'Выкуп недвижимости<br>в '+where,desc,n,i,subtitle,rows,faq)
for k,(label,title,desc,n,i,rows,faq) in properties.items():
 page(k,title,title,desc,n,i,'Что влияет на оценку',rows,faq)
for p in out.glob('*.html'):
 s=p.read_text()
 if p.stem in ('index','vykup'):
  s=re.sub('<section class="block catalog" id="objects">.*?</section>','',s,flags=re.S)
  if p.stem=='vykup':s=re.sub('<section class="columns block illustrated">.*?</section>','',s,count=1,flags=re.S)
  s=s.replace('<section id="cases"',directory()+'<section id="cases"',1)
 if p.stem not in ['investoram']:
  for k,v in cities.items():
   suffix='?object='+p.stem if p.stem in properties else ''
   s=re.sub('<button class="city" data-start="0">'+v[0]+'</button>',f'<a class="city featured" href="{k}.html{suffix}">{v[0]}</a>',s)
 if 'href="./#objects"' not in s:s=s.replace('<a href="./#cases">','<a href="./#objects">Типы объектов</a><a href="./#cases">')
 if p.stem in cities or p.stem in properties:s=s.replace('<a href="#geo">Города</a>','<a href="./#geo">Города</a>')
 (out/p.name).write_text(s)
paths=['']+sorted(p.name for p in out.glob('*.html') if p.stem!='index')
(out/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('<url><loc>'+base+x+'</loc></url>\n' for x in paths)+'</urlset>')
