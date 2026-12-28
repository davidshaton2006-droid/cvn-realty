const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const theme=$('#theme'),root=document.documentElement;
function syncTheme(){
 const next=root.dataset.theme==='dark'?'Включить светлую тему':'Включить тёмную тему';
 theme.title=next;theme.setAttribute('aria-label',next)
}
theme.onclick=()=>{
 root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
 try{localStorage.setItem('cvn-theme',root.dataset.theme)}catch{}
 syncTheme()
};
syncTheme();
const slideTopics=['Срочный выкуп недвижимости','Выкуп квартиры с долгами','Выкуп жилья с ипотекой','Продажа к переезду','Выкуп без ремонта','Наследство и раздел имущества'];
const outcomes=[["Поступление", "+3 527 000 ₽", "Продажа квартиры"], ["Расчёт с кредитором", "Долг погашен", "Остаток переведён продавцу"], ["Платёж в банк", "Ипотека закрыта", "Получено подтверждение банка"], ["Сроки согласованы", "Даты закреплены", "Расчёт до переезда"], ["Осмотр завершён", "Цена согласована", "Квартира продана без ремонта"], ["Расчёт завершён", "Деньги получены", "Каждому владельцу — его доля"]];
let idx=0,x,y; if($('.hero')){const slides=[
[$('h1').innerHTML,$('.copy p').innerHTML],
['Выкуп квартиры<br>с долгами','Согласуем выплаты кредиторам и сумму, которая останется вам.'],
['Выкуп жилья<br>с ипотекой','Обсудим платёж банку и расчёт с вами после погашения кредита.'],
['Продажа<br>к переезду','Согласуем даты оплаты и передачи ключей с учётом переезда.'],
['Выкуп без<br>ремонта','Оценим квартиру как есть. Делать ремонт перед продажей не нужно.'],
['Наследство<br>и раздел','Согласуем с владельцами, как каждый получит деньги за свою долю.']
];
function change(delta){
 idx=(idx+delta+slides.length)%slides.length;
 $('.hero').dataset.slide=idx;
 const quick=$('#quick form');if(!quick.dataset.busy&&quick.classList.contains('done')){quick.classList.remove('done');quick.querySelector('.response').replaceChildren()}
 $$('.photos img').forEach((el,i)=>{el.classList.toggle('show',idx===i);el.setAttribute('aria-hidden',i!==idx)});
 const receipt=$('.outcome');
 const [event,value,detail]=outcomes[idx];
 receipt.querySelector('.caption span').textContent=event;
 receipt.querySelector('b').textContent=value;
 receipt.querySelector('.reason').textContent=detail;
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)receipt.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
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
function active(){
 const current=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
 const section=['index','kontakty','investoram'].includes(current)?current:'vykup';
 $$('nav a').forEach(a=>{
  const key=a.pathname.split('/').pop().replace(/\.html$/,'')||'index';
  a.classList.toggle('active',key===section);
  if(current===key)a.setAttribute('aria-current','page')
 })
}
active();
const dlg=$('dialog'), modalForm=dlg.querySelector('form');
const page=location.pathname.split('/').pop().split('.')[0]||'index';
const topics={kontakty:'Консультация по выкупу недвижимости',index:'Срочный выкуп недвижимости',vykup:'Срочный выкуп недвижимости',srochno:'Срочная продажа недвижимости',investoram:'Инвестиции в недвижимость',arest:'Продажа с арестом или обременением',nasledstvo:'Наследство и раздел имущества',ipoteka:'Выкуп жилья с ипотекой',pereezd:'Продажа к переезду',dolgi:'Выкуп недвижимости с долгами',raschet:'Расчёт цены выкупа'};
const towns={krasnodar:'Краснодар',kropotkin:'Кропоткин'};
const kinds={kvartiry:'Выкуп квартиры',doma:'Выкуп дома',uchastki:'Выкуп земельного участка',kommerciya:'Выкуп коммерческой недвижимости'};
const params=new URLSearchParams(location.search);
const safeChoice=(list,key)=>Object.hasOwn(list,key)?key:'';
const town=safeChoice(towns,page)||safeChoice(towns,params.get('city'));
const kind=safeChoice(kinds,page)||safeChoice(kinds,params.get('object'));
const isLanding=Object.hasOwn(towns,page)||Object.hasOwn(kinds,page);
const pageTopic=(isLanding?(kinds[kind]||'Выкуп недвижимости'):topics[page]||topics.index);
function showSelection(){
 const extra=Object.hasOwn(kinds,page)?towns[town]:kinds[kind];
 if(isLanding&&extra){
  const selection=document.createElement('div'),clear=document.createElement('a');
  selection.className='chosen';selection.textContent=extra;
  clear.href=Object.hasOwn(kinds,page)?'#geo':'#objects';clear.textContent='Изменить';selection.append(clear);
  document.querySelector('.landing button').before(selection);
 }
 if(!town&&!kind)return;
 for(const link of document.querySelectorAll('.cases a,#price a,.area .towns a,#quick a[href="kontakty.html"]')){
  const target=new URL(link.href);
  if(target.origin!==location.origin)continue;
  const slug=target.pathname.split('/').pop().split('.')[0];
  if(town&&!Object.hasOwn(towns,slug))target.searchParams.set('city',town);
  if(kind)target.searchParams.set('object',kind);
  link.href=target.href
 }
}

function signalGoal(event,placement){
 if(typeof window==='undefined')return;
 try{(window.dataLayer=window.dataLayer||[]).push({event,placement})}catch{}
}
function context(button){
 const block=button.closest('section')?.id;
 let topic=pageTopic,detail='';
 if(button.closest('.hero')||(page==='index'&&block==='quick')||(page==='index'&&button.closest('.dock')))topic=slideTopics[idx];
 if(block==='geo')detail=button.classList.contains('city')?'Город — '+button.textContent:'Другой населённый пункт';
 if(block==='price')detail='Консультация по расчёту стоимости';
 if(block!=='geo'){
  const extras=[town?'Город — '+towns[town]:'',kind&&!isLanding?kinds[kind]:'',detail];
  detail=extras.filter(Boolean).join(' · ');
 }
 return {topic,detail};
}
function openLead(topic,detail=''){
 if(modalForm.dataset.busy){dlg.showModal();return}
 modalForm.classList.remove('done');
 modalForm.querySelector('.response').replaceChildren();
 modalForm.dataset.topic=topic;modalForm.dataset.detail=detail;
 $('#topic').textContent=topic+(detail&&detail.startsWith('Город')?' · '+detail:'');
 dlg.showModal();modalForm.elements.phone.focus();
}
$$('[data-start]').forEach(button=>button.onclick=()=>{
 const {topic,detail}=context(button);signalGoal('cvn_form_open',button.closest('.dock')?'dock':'content');openLead(topic,detail)
});
$('#close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg&&!dlg.matches(':hover'))dlg.close()};
function phoneDigits(raw){
 let digits=raw.replace(/\D/g,'');
 if((digits.length===11&&/^[78]/.test(digits))||raw.trim().startsWith('+7'))digits=digits.slice(1);
 return digits
}
function formatPhone(d){
 return (d.length?'('+d.slice(0,3):'')+(d.length>3?') '+d.slice(3,6):'')+(d.length>6?'-'+d.slice(6,8):'')+(d.length>8?'-'+d.slice(8):'')
}
$$('.callback').forEach(form=>{
 const input=form.elements.phone,button=form.querySelector('button'),status=form.querySelector('.response');
 const label=button.textContent;
 input.oninput=()=>{
  const pos=input.selectionStart,raw=input.value;
  const before=phoneDigits(raw.slice(0,pos)).length;
  input.value=formatPhone(phoneDigits(raw).slice(0,10));
  if(pos<raw.length){const next=formatPhone(phoneDigits(input.value).slice(0,before)).length;input.setSelectionRange(next,next)}
  input.removeAttribute('aria-invalid');status.replaceChildren()
 };
 input.onpaste=e=>{
  const raw=e.clipboardData.getData('text');
  if(phoneDigits(raw).length===10){e.preventDefault();input.value=raw;input.oninput()}
 };
 form.onsubmit=async e=>{
  e.preventDefault();
  if(form.dataset.busy)return;
  const digits=phoneDigits(input.value);
  if(!/^[3489]\d{9}$/.test(digits)){
   status.textContent='Проверьте номер. После +7 нужно ввести 10 цифр российского номера.';
   input.setAttribute('aria-invalid','true');input.focus();return
  }
  const {topic,detail}=form===modalForm?form.dataset:context(form);
  const payload={name:'',phone:'+7'+digits,topic,page:page+'.html',comment:[form===modalForm?'Консультация':'Форма под первым экраном',detail].filter(Boolean).join('. ')};
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
  form.dataset.busy='1';button.disabled=true;input.disabled=true;button.textContent='Отправляем…';status.replaceChildren();
  try{
   const res=await fetch('https://cvn-site.romantik-baza.workers.dev',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctrl.signal});
   if(!res.ok)throw Error();
   if(res.headers.get('content-type')?.includes('application/json')){
    const data=await res.json();if(data.ok===false||data.success===false||data.error)throw Error()
   }
   form.classList.add('done');input.value='';signalGoal('cvn_lead_success',form===modalForm?'dialog':'inline');status.textContent='Заявка принята. Специалист ЦВН перезвонит вам по указанному номеру.';
  }catch{
   signalGoal('cvn_lead_error',form===modalForm?'dialog':'inline');status.innerHTML='Не удалось подтвердить отправку. <a href="tel:+79884250085">Позвоните в ЦВН</a> или <a href="https://t.me/cvn_estate">напишите в Telegram</a>.'
  }finally{clearTimeout(timer);delete form.dataset.busy;button.disabled=false;input.disabled=false;button.textContent=label}
 }
});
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
    openLead(inv?topics.investoram:selected.has(2)?topics.arest:selected.has(0)?'Ипотека или долги':selected.has(1)?topics.nasledstvo:topics.srochno,note)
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
  const [market,debts,costs]=fields.map(amount),offer=Math.round(market*.75),rest=offer-debts-costs;
  $('#discount').textContent='−'+fmt(market-offer)+' ₽';
  $('#offer').textContent=fmt(offer)+' ₽';
  $('.calc output').innerHTML=(!fields[0].value?'Укажите рыночную стоимость':(rest<0?'Не хватает':'Останется')+'<b>'+fmt(Math.abs(rest))+' ₽</b>');
 };
 update();
 fields.forEach(el=>{
  el.oninput=()=>{el.value=el.value.replace(/\D/g,'').slice(0,12);update()};
  el.onfocus=()=>{el.value=String(amount(el));el.select()};
  el.onblur=()=>{if(el.value)el.value=fmt(amount(el));update()}
 });
}


const dock=$('.dock'),first=$('main section');
const mobile=matchMedia('(max-width:760px)');
function syncDock(){
 const activeField=document.activeElement?.matches('input,textarea,select');
 const pastHero=first.getBoundingClientRect().bottom<=0;
 const contacts=$('#contacts').getBoundingClientRect();
 dock.hidden=!mobile.matches||!pastHero||activeField||dlg.open||$('nav.open')!==null||contacts.top<innerHeight-60;
}
let queued=false;
function refreshDock(){
 if(queued)return;
 queued=true;requestAnimationFrame(()=>{queued=false;syncDock()})
}
for(const type of ['scroll','resize','pageshow','focusin','focusout','click','keydown'])window.addEventListener(type,refreshDock,{passive:true});
dlg.addEventListener('close',refreshDock);
syncDock();
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a)return;
 const placement=a.closest('.dock')?'dock':a.closest('header')?'header':'content';
 if(a.protocol==='tel:')signalGoal('cvn_call_click',placement);
 if(['t.me','max.ru','www.avito.ru'].includes(a.hostname))signalGoal('cvn_message_click',a.hostname);
 if(a.hostname==='yandex.ru')signalGoal('cvn_map_click',placement)
});
showSelection();
