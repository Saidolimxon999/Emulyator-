const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'public','index.html'),'utf8');
const scripts=[...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)].map(x=>x[1]).filter(x=>x.trim());
if(scripts.length!==1)throw new Error('Expected one inline application script, found '+scripts.length);
new vm.Script(scripts[0],{filename:'social-city-inline.js'});\nnew vm.Script(fs.readFileSync(require('node:path').join(__dirname,'server.js'),'utf8'),{filename:'social-city-server.js'});
console.log('Social City inline JavaScript syntax: OK');
