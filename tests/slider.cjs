const vm=require('vm'),fs=require('fs'),assert=require('assert'),js=fs.readFileSync('app.js','utf8');
let els={},$=key=>els[key]??={style:{},dataset:{},classList:{contains:()=>false,toggle(k,v){this.show=v}},setAttribute(){},querySelector:$};
let photos=Array.from({length:6},(_,i)=>$('img'+i)),btn=[$('prev'),$('next')],$$=key=>key==='.photos img'?photos:btn;
vm.runInNewContext(js.slice(js.indexOf('const slideTopics'),js.indexOf('const menu=')),{$,$$,matchMedia:()=>({matches:true})});
for(let i=1;i<=6;i++){
 btn[1].onclick();assert.equal(photos.findIndex(el=>el.classList.show),i%6);assert.equal(photos.filter(el=>el.classList.show).length,1);
 console.log($('#count').textContent,$('.caption span').textContent,$('b').textContent,$('.reason').textContent)
}
assert.equal($('b').textContent,'+3 527 000 ₽');btn[0].onclick();assert.equal($('#count').textContent,'06')
