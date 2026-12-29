// Run from the site root. Repack the original vehicle data for delivery over HTTP.
'use strict';
const fs=require('node:fs'),zlib=require('node:zlib'),path=require('node:path');
const js=path.resolve('assets/coachwork/vehicle.js');
const source=fs.readFileSync(js,'utf8');
const [meta,payload]=JSON.parse(source.slice(source.indexOf('['),source.lastIndexOf(']')+1));
const raw=zlib.gunzipSync(Buffer.from(payload,'base64'));
const header=Buffer.from(JSON.stringify(meta)),prefix=Buffer.alloc(4);
prefix.writeUInt32LE(header.length);
const buf=Buffer.alloc(raw.length);let pos=0,cursor=0;
for(const [part,mat,grid,count,n] of meta){
 for(const [stride,num] of [[8,count],[1,n]]){
  for(let k=0;k<stride;k++){
   let prev=0;const recent=[];
   for(let i=0;i<num;i++){
    const v=raw.readUInt16LE(pos+(i*stride+k)*2);
    const delta=(v-prev)<<16>>16;
    let z=(delta<<1)^(delta>>15);
    if(stride===1){
     // A triangle usually shares two indices with its predecessor.
     const index=recent.indexOf(v);
     if(index>=0)z=index;
     else{z+=8;prev=v}
     recent.unshift(v);if(recent.length>8)recent.pop()
    }else prev=v;
    if(z>65535)throw Error('Index difference too large');
    buf[cursor+i]=z&255;buf[cursor+i+num]=z>>8;
   }
   cursor+=num*2;
  }
  pos+=num*stride*2;
 }
}
if(cursor!==raw.length)throw Error('Unexpected geometry length');
const packed=zlib.gzipSync(Buffer.concat([prefix,header,buf]),{level:9});
fs.writeFileSync(path.join(path.dirname(js),'vehicle.bin'),packed);
console.log('jsGz',zlib.gzipSync(fs.readFileSync(js),{level:9}).length,'packed',packed.length,'inflated',raw.length);
