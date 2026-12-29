// Run from 3dgen-survey root. Encode the archived base64 data without quantization.
'use strict';
const fs=require('node:fs'), zlib=require('node:zlib');
const files=['scissors','drawer','garlic-press','chair'];
for(const name of files){
 const path='assets/motion/'+name;
 const src=fs.readFileSync(path+'.js','utf8');
 const data=JSON.parse(src.slice(src.indexOf(' = ')+3).trim().replace(/;$/,''));
 const chunks=[];
 let vertices=0,triangles=0,poses=0;
 for(const model of Object.values(data)){
  for(const part of model.parts){
   for(const [key,stride] of [['v',12],['i',2],['t',64]]){
    if(!part[key])continue;
    const raw=Buffer.from(part[key],'base64');
    if(raw.length%stride!==0)throw Error('Unexpected data size in '+name+' '+key);
    if(key==='v')vertices+=raw.length/stride;
    if(key==='t')poses+=raw.length/stride;
    if(key==='i'){
     triangles+=raw.length/6;
     // Zigzag-encode the signed difference between successive 16-bit indices.
     let prev=0;
     for(let k=0;k<raw.length;k+=2){
      const index=raw.readUInt16LE(k),delta=(index-prev)<<16>>16;
      raw.writeUInt16LE((delta<<1)^(delta>>15),k);
      prev=index;
     }
    }
    // Group equal byte positions across the sequence of records for DEFLATE.
    part[key]=raw.length;
    const stream=Buffer.allocUnsafe(raw.length);
    let cur=0;
    for(let j=0;j<stride;j++)for(let k=j;k<raw.length;k+=stride)stream[cur++]=raw[k];
    chunks.push(stream);
   }
  }
 }
 // JSON.stringify normally changes negative zero to zero. Keep the sign in archived measurements.
 const json=JSON.stringify(data,(_,x)=>Object.is(x,-0)?'__negative_zero__':x).replace(/"__negative_zero__"/g,'-0');
 const header=Buffer.from(json,'utf8'),len=Buffer.alloc(4);
 len.writeUInt32LE(header.length);
 const packed=zlib.gzipSync(Buffer.concat([len,header,...chunks]),{level:9});
 fs.writeFileSync(path+'.bin',packed);
 console.log(name,'JS',src.length,'gzip',zlib.gzipSync(src,{level:9}).length,'bin',packed.length,'verts',vertices,'triangles',triangles,'poses',poses);
}
