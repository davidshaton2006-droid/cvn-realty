const vm=require('vm'),fs=require('fs'),assert=require('assert'),js=fs.readFileSync('app.js','utf8');
const cities={krasnodar:'Краснодар',kropotkin:'Кропоткин'},objects={doma:'Выкуп дома',kvartiry:'Выкуп квартиры',uchastki:'Выкуп земельного участка',kommerciya:'Выкуп коммерческой недвижимости'};
let tests=0;
for (const [town,city] of Object.entries(cities))for (const [obj,object] of Object.entries(objects)){
 for(const address of [town+'.html?object='+obj,obj+'.html?city='+town,'dolgi.html?city='+town+'&object='+obj]){
 const location=new URL('https://cvn-dom.ru/'+address);
 const ctx={location,URL,URLSearchParams,$:()=>({querySelector(){}})};
 vm.runInNewContext(js.slice(js.indexOf('const dlg='),js.indexOf('function openLead')),ctx);
 for(const id of ['quick','price','contacts','']){
 let {topic,detail}=ctx.context({closest:q=>q==='section'?{id}:null});
 assert(detail.includes(city));assert((topic+detail).includes(object));tests++
 }
 }
}
console.log(tests,'routes OK')
