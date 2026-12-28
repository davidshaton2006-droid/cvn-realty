const fs=require('fs'),assert=require('assert'),vm=require('vm');
let js=fs.readFileSync('app.js','utf8');
let output={},fields=['8000000','1250000','0'].map(value=>({value})),map={'#offer':{},'#discount':{}};
vm.runInNewContext(js.slice(js.indexOf('const calc='),js.indexOf('const dock=')),{$:s=>map[s]||output,$$:()=>fields});
fields[0].oninput();assert(output.innerHTML.replace(/\s/g,'').includes('4750000'));assert(map['#offer'].textContent.replace(/\s/g,'').includes('6000000'));
fields[1].value='8000000';fields[1].oninput();assert(output.innerHTML.includes('Не хватает'));
console.log('Calculator OK')
let theme={setAttribute(){}},root={dataset:{theme:'light'}},storage={setItem(k,v){this.value=v}};
vm.runInNewContext(js.slice(js.indexOf('const theme'),js.indexOf('const slideTopics')),{$:()=>theme,document:{documentElement:root},localStorage:storage});
theme.onclick();assert.equal(storage.value,'dark');theme.onclick();assert.equal(storage.value,'light');
console.log('Theme OK')
async function test(page){
 const input={value:'',removeAttribute(){},setAttribute(){},focus(){}},btn={},status={replaceChildren(){}},f={elements:{phone:input},dataset:{},classList:{add(){},remove(){}},querySelector:q=>q==='button'?btn:status},dlg={showModal(){},querySelector:()=>f};
 let requests=[],ctx={URLSearchParams,location:{pathname:'/'+page},$:q=>q==='dialog'?dlg:{},$$:q=>q==='.callback'?[f]:[],setTimeout,clearTimeout,AbortController,fetch:async(url,opt)=>{requests.push(JSON.parse(opt.body));return {ok:true,headers:{get(){return null}}}}};
 vm.runInNewContext(js.slice(js.indexOf('const slideTopics'),js.indexOf('let idx='))+'let idx=2;'+js.slice(js.indexOf('const dlg='),js.indexOf('const panel='))+';openLead(pageTopic)',ctx);
 const submit=()=>f.onsubmit({preventDefault(){}});
 input.value='999';input.oninput();await submit();assert(!requests.length);
 for(let raw of ['9001234567','+7 (900) 123-45-67','89001234567']){
 input.value=raw;input.oninput();assert.equal(input.value,'(900) 123-45-67');await submit();assert.equal(requests.at(-1).phone,'+79001234567');assert.equal(requests.at(-1).page,page);
 }
 assert.equal(ctx.context({closest:q=>q==='.hero'}).topic,'Выкуп жилья с ипотекой');
 console.log(page,requests[0].topic);
}
Promise.all(fs.readdirSync('.').filter(p=>p.endsWith('.html')).map(test))
