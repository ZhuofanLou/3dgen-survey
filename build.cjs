// Run node build.cjs after changing the source scripts or styles. No npm install needed.
const fs=require('node:fs'),{createHash}=require('node:crypto');
const read=name=>fs.readFileSync(name,'utf8').replace(/\r\n/g,'\n');
const write=(name,text)=>fs.writeFileSync(name,text);
process.chdir(__dirname);
let html=read('index.template.html');
function bundle(type,names) {
 const file='survey.'+type;
 const text=names.split(' ').map(name=>'/* '+name+'.'+type+' */\n'+read(name+'.'+type).trim().replace(/^[ \t]+$/gm,'')).join(type==='js'?'\n;\n':'\n')+'\n';
 const version=createHash('sha256').update(text).digest('hex').slice(0,12);
 write(file,text);
 html=html.replace(new RegExp('survey\\.'+type+'(\\?v=[a-f0-9]+)?'+'(?=")','g'),file+'?v='+version);
}
bundle('css','site compare motion library tour chapters');
bundle('js','data static-data exhibit car-view site compare motion library avatar-lab face-lab scene-lab chapters');
// Inline the 4.5-second first shot in half-second fragments. Browsers can start
// decoding before receiving the end of this HTML response or any other file.
const film=fs.readFileSync('assets/preview/intro.mp4');
const offsets=[];
for(let p=0;p<film.length;){
 const size=film.readUInt32BE(p);
 if(size<8||p+size>film.length)throw Error('Unexpected MP4 box');
 if(film.toString('ascii',p+4,p+8)==='moof')offsets.push(p);
 p+=size;
}
if(!offsets.length)throw Error('Expected fragmented MP4');
offsets[0]=0;
const parts=offsets.map((start,i)=>{
 const data=film.subarray(start,offsets[i+1]).toString('base64');
 return '<script>window.firstShot?.append("'+data+'",'+(i===offsets.length-1)+')</script>';
});
const player='<script>\n'+read('opening.js')+'</script>\n'+parts.shift();
html=html.replace('/* INLINE_CSS */',()=>read('survey.css'))
 .replace('<!-- INLINE_START -->',()=>player)
 .replace('<!-- FIRST_SHOT -->',()=>parts.join('\n'));
write('index.html',html);
