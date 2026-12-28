const vm=require('vm'),fs=require('fs'),assert=require('assert'),js=fs.readFileSync('app.js','utf8');
let top=999,bottom=600,dock={},document={activeElement:null},dlg={open:false};
let c={document,innerHeight:800,dlg,matchMedia:()=>({matches:true}),$:key=>({'.dock':dock,'main section':{getBoundingClientRect:()=>({bottom})},'#contacts':{getBoundingClientRect:()=>({top})}}[key]||null)};
vm.runInNewContext(js.slice(js.indexOf('const dock='),js.indexOf('let queued=')),c);
c.syncDock();assert(dock.hidden);bottom=-10;c.syncDock();assert(!dock.hidden);dlg.open=true;c.syncDock();assert(dock.hidden);dlg.open=false;top=600;c.syncDock();assert(dock.hidden);console.log('Dock visibility OK')
