const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
let idx=0,x,y; if($('.hero')){const slides=[
[$('h1').innerHTML,$('.copy p').innerHTML],
['Выкуп квартиры<br>с долгами','Расскажите о сумме задолженности и сроках продажи. Обсудим порядок расчётов по сделке.'],
['Выкуп жилья<br>с ипотекой','Обсудим остаток долга перед банком и порядок снятия обременения.']
];
function change(delta){
 idx=(idx+delta+3)%3;
 $$('.photos img').forEach((el,i)=>el.classList.toggle('show',idx===i));
 $('#count').textContent='0'+(idx+1);
 $('.track i').style.transform='translateX('+idx*100+'%)';
 $('h1').innerHTML=slides[idx][0];$('.copy p').innerHTML=slides[idx][1];
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.copy').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],350)
}
$$('.controls button').forEach((b,i)=>b.onclick=()=>change(i?1:-1));
$('.hero').ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
$('.hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>Math.max(45,Math.abs(e.changedTouches[0].clientY-y)))change(dx<0?1:-1)};
$('.art svg').innerHTML=Array.from({length:56},(_,i)=>'<path d="M'+i*10+' 0 Q'+i*10+' '+(190-i*3)+' 800 '+(190-i*3)+'"/>').join('');
}
const menu=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('#menu').onclick=menu;
document.addEventListener('click',e=>{if($('nav.open')&&!e.target.closest('#menu'))menu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav.open'))menu()});
function active(){$$('nav a').forEach(a=>a.classList.toggle('active',location.hash==='#contacts'?a.hash==='#contacts':(!a.hash && a.pathname===(location.pathname.endsWith('/')?location.pathname+'index.html':location.pathname))))}
window.onhashchange=active;active();
const dlg=$('dialog'),f=$('form'),sel=$('select'),res=$('#result');
function setup(){
 let i=sel.selectedIndex;
 $('#title').textContent=i===3?'Инвесторам':'Оценка объекта';
 $('#hint').textContent=['Укажите площадь и желаемую дату продажи.','Укажите площадь, вид долга и примерную сумму задолженности.','Укажите площадь и вид обременения, например ипотеку.','Расскажите, какие объекты вы рассматриваете.','Укажите количество собственников и площадь объекта.','Укажите площадь и желаемую дату переезда.','Укажите площадь и остаток по ипотеке.'][i];
 $('#info').innerHTML=(i===3?'Ваши пожелания':'Об объекте')+'<textarea name="info" required maxlength="600" rows="3" placeholder="'+['Квартира, 48 м², продать до конца месяца','Квартира, 56 м², долг по ЖКУ 80 000 ₽','Квартира, 72 м², в ипотеке','Интересуют квартиры в центре города','Дом, 90 м², три собственника','Квартира, 50 м², переезд в мае','Дом, 100 м², ипотека'][i]+'"></textarea>';
}
sel.onchange=setup;
$('#back').onclick=()=>{res.hidden=true;f.hidden=false;$('#copy').textContent='Скопировать текст'};
$$('[data-start]').forEach(b=>b.onclick=()=>{if(b.classList.contains('city')) f.elements.city.value=b.textContent;sel.selectedIndex=Number(b.dataset.start||[0,1,6][idx]);setup();$('#back').click();dlg.showModal()});
$('#close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg&&!dlg.matches(':hover'))dlg.close()};
f.onsubmit=e=>{e.preventDefault();$('#title').textContent='Ваше обращение';$('#result textarea').value='Здравствуйте! Меня интересует '+sel.value.toLowerCase()+'. Город — '+f.elements.city.value.trim()+'. '+f.elements.info.value.trim()+[f.elements.person.value,f.elements.phone.value].filter(Boolean).map(v=>'\n'+v).join('');res.hidden=false;f.hidden=true};
$('#back').addEventListener('click',()=>{$('#title').textContent=sel.selectedIndex===3?'Инвесторам':'Оценка объекта'});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#result textarea').value);$('#copy').textContent='Текст скопирован'}catch{$('#result textarea').select();$('#copy').textContent='Скопируйте выделенный текст'}};
function mail(){ $('#send').href='mailto:89884250085x@gmail.com?subject='+encodeURIComponent(sel.value)+'&body='+encodeURIComponent($('#result textarea').value) }
f.addEventListener('submit',mail);$('#result textarea').oninput=mail;
const panel=$('#steps');
if(panel){
 const goals=['Продать недвижимость','Вложить средства в объект'];
 const timing=['В течение недели','В течение месяца','Без срочности'];
 const issues=['Ипотека или долги','Несколько собственников','Арест или обременение','Сложностей нет'];
 const types=['Квартира','Дом','Земельный участок','Коммерческая недвижимость','Рассмотрю разные варианты'];
 const regions=['Краснодарский край','Крым','Оба региона'];
 let step=0,answers=[null,null,null],selected=new Set();
 function render(){
  const inv=answers[0]===1;
  const multi=step===2&&!inv;
  const lists=[goals,inv?types:timing,inv?regions:issues];
  const titles=['Что вы хотите сделать?',inv?'Какие объекты вам интересны?':'Когда хотите завершить продажу?',inv?'Какой регион рассматриваете?':'Есть ли сложности с объектом?'];
  panel.innerHTML='';
  function add(tag,txt,cls='',fn){
   let el=document.createElement(tag);el.className=cls;el.textContent=txt;if(fn)el.onclick=fn;panel.append(el);return el
  }
  if(step<3){
   add('small','Вопрос '+(step+1)+' из 3');add('h3',titles[step]);
   if(multi)add('p','Можно выбрать несколько вариантов.');
   lists[step].forEach((label,i)=>{
    const choice=add('button',label,'option',()=>{
     if(multi){
      if(selected.has(i))selected.delete(i);
      else{if(i===3)selected.clear();else selected.delete(3);selected.add(i)}
     }else{
      if(!step&&answers[0]!==i){answers=[null,null,null];selected.clear()}
      answers[step++]=i
     }
     render()
    });
    choice.setAttribute('aria-pressed',multi?selected.has(i):answers[step]===i)
   });
   if(multi&&selected.size)add('button','Показать результат','pill blue',()=>{step++;render()});
  }else{
   const chosen=Array.from(selected);
   const note=inv?'Интересуют объекты для инвестирования. '+types[answers[1]]+'. Регион — '+regions[answers[2]]+'. Прошу прислать актуальные предложения и условия участия.':'Срок продажи — '+timing[answers[1]].toLowerCase()+'. '+chosen.map(i=>issues[i]).join(', ')+'. ';
   add('small','Ваши ответы');add('h3',inv?'Подбор объекта для инвестиций':'Прямой выкуп недвижимости');add('p',note);
   if(inv)add('p','Запросите список доступных объектов. До выбора обсудите расходы на подготовку, срок продажи и порядок расчёта. Участвовать можно дистанционно.');
   else{
    add('p','Оценка обычно занимает до 24 часов. '+['Сразу сообщите точную дату, к которой нужны деньги. Срок расчёта можно уточнить после проверки документов.','Назовите ориентир по дате сделки, чтобы согласовать график оформления.','Начните с бесплатной оценки и сравните предложение со своими ожиданиями.'][answers[1]]);
    chosen.forEach(i=>add('p',['Уточните остаток задолженности и наличие просрочки.','Укажите, сколько владельцев у недвижимости и как распределены доли.','Расскажите, кем наложено ограничение. От этого зависит возможность продажи.','Для оценки укажите город, тип объекта, площадь и состояние.'][i]))
   }
   add('button',inv?'Запросить объекты':'Оценить объект','pill blue',()=>{
    sel.selectedIndex=inv?3:selected.has(2)?2:selected.has(0)?1:selected.has(1)?4:0;setup();$('#back').click();f.elements.info.value=note;dlg.showModal()
   });
   add('a','Подробнее','prev').href=inv?'investoram.html':'vykup.html';
   add('button','Сначала','prev',()=>{step=0;answers=[null,null,null];selected.clear();render()})
  }
  if(step)add('button','Назад','prev',()=>{step--;render()})
 }
 render()
}
const calc=$('.calc');
if(calc){
 const fields=$$('.calc input'),fmt=n=>n.toLocaleString('ru-RU');
 const amount=el=>Number(el.value.replace(/\D/g,'').slice(0,12));
 const update=()=>{
  const [offer,debts,costs]=fields.map(amount),rest=offer-debts-costs;
  $('.calc output').innerHTML=(!fields[0].value?'Укажите предложение покупателя':(rest<0?'Не хватает':'Останется')+'<b>'+fmt(Math.abs(rest))+' ₽</b>');
 };
 fields.forEach(el=>{
  el.oninput=()=>{el.value=el.value.replace(/\D/g,'').slice(0,12);update()};
  el.onfocus=()=>{el.value=String(amount(el));el.select()};
  el.onblur=()=>{if(el.value)el.value=fmt(amount(el));update()}
 });
}
