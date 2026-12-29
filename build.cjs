// Run node build.cjs after changing the source scripts or styles. No npm install needed.
const fs=require('node:fs'),{createHash}=require('node:crypto');
const read=name=>fs.readFileSync(name,'utf8').replace(/\r\n/g,'\n');
const write=(name,text)=>fs.writeFileSync(name,text);
process.chdir(__dirname);
let html=read('index.html');
function bundle(type,names) {
 const file='survey.'+type;
 const text=names.split(' ').map(name=>'/* '+name+'.'+type+' */\n'+read(name+'.'+type).trim().replace(/^[ \t]+$/gm,'')).join(type==='js'?'\n;\n':'\n')+'\n';
 const version=createHash('sha256').update(text).digest('hex').slice(0,12);
 write(file,text);
 html=html.replace(new RegExp('survey\\.'+type+'(\\?v=[a-f0-9]+)?'+'(?=")','g'),file+'?v='+version);
}
bundle('css','site compare motion library tour chapters');
bundle('js','data static-data exhibit car-view site compare motion library avatar-lab face-lab scene-lab chapters');
write('index.html',html);
