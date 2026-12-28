const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
const slides=[
[$('h1').innerHTML,$('.copy p').innerHTML],
['Выкуп квартиры<br>с долгами','Расскажите о сумме задолженности и сроках продажи. Обсудим порядок расчётов по сделке.'],
['Выкуп жилья<br>с обременением','Уточним, какие ограничения есть у объекта и как они повлияют на сроки продажи.']
];
let idx=0,x,y;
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
const menu=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'));
$('#menu').onclick=menu;
document.addEventListener('click',e=>{if($('nav.open')&&!e.target.closest('#menu'))menu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('nav.open'))menu()});
function active(){$$('nav a').forEach(a=>a.classList.toggle('active',a.hash===(location.hash||'#home')))}
window.onhashchange=active;active();
const dlg=$('dialog'),f=$('form'),sel=$('select'),res=$('#result');
function setup(){
 let i=sel.selectedIndex;
 $('#title').textContent=i===3?'Инвесторам':'Оценка объекта';
 $('#hint').textContent=['Укажите площадь и желаемую дату продажи.','Укажите площадь, вид долга и примерную сумму задолженности.','Укажите площадь и вид обременения, например ипотеку.','Расскажите, какие объекты вы рассматриваете.'][i];
 $('#info').innerHTML=(i===3?'Ваши пожелания':'Об объекте')+'<textarea name="info" required maxlength="600" rows="3" placeholder="'+['Квартира, 48 м², продать до конца месяца','Квартира, 56 м², долг по ЖКУ 80 000 ₽','Квартира, 72 м², в ипотеке','Интересуют квартиры в центре города'][i]+'"></textarea>';
}
sel.onchange=setup;
$('#back').onclick=()=>{res.hidden=true;f.hidden=false;$('#copy').textContent='Скопировать текст'};
$$('[data-start]').forEach(b=>b.onclick=()=>{sel.selectedIndex=Number(b.dataset.start||idx);setup();$('#back').click();dlg.showModal()});
$('#close').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg&&!dlg.matches(':hover'))dlg.close()};
f.onsubmit=e=>{e.preventDefault();$('#title').textContent='Ваше обращение';$('#result textarea').value='Здравствуйте! Меня интересует '+sel.value.toLowerCase()+'. Город — '+f.elements.city.value.trim()+'. '+f.elements.info.value.trim();res.hidden=false;f.hidden=true};
$('#back').addEventListener('click',()=>{$('#title').textContent=sel.selectedIndex===3?'Инвесторам':'Оценка объекта'});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#result textarea').value);$('#copy').textContent='Текст скопирован'}catch{$('#result textarea').select();$('#copy').textContent='Скопируйте выделенный текст'}};
function mail(){ $('#send').href='mailto:89884250085x@gmail.com?subject='+encodeURIComponent(sel.value)+'&body='+encodeURIComponent($('#result textarea').value) }
f.addEventListener('submit',mail);$('#result textarea').oninput=mail;
