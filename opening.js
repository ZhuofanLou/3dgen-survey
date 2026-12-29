// Fragmented, silent H.264. The first shot arrives inside the HTML. The remaining
// 708 frames extend the same timeline without a seek or a second video decoder.
(() => {
 const video=document.getElementById('cover');
 const net=navigator.connection;
 // Device width and an estimated connection speed are unreliable predictors of detail.
 const conserve=net?.saveData||/^(slow-)?2g$/.test(net?.effectiveType);
 const size=conserve?'small':'cover';
 const base='assets/preview/';
 window.previewFilm=id=>base+id+'-'+size+'.mp4';
 const normal=window.previewFilm('parallax');
 const allowed=(!location.hash||location.hash==='#home')&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!net?.saveData;
 const poster=base+'parallax-poster.webp';
 video.muted=video.defaultMuted=true;
 if(!allowed){
  video.poster=poster;video.src=normal;return
 }
 const controller=new AbortController(),options={signal:controller.signal};
 const type='video/mp4; codecs="avc1.640028"';
 const canStream=location.protocol!=='file:'&&window.MediaSource?.isTypeSupported?.(type)&&window.ReadableStream;
 const queue=[];
 let inlineBytes=0,prefetch;
 function nextSize(){
  if(conserve)return 'small';
  // Use measured delivery of the opening shot, excluding the wait for GitHub.
  const nav=performance.getEntriesByType('navigation')[0];
  const start=nav?.responseStart||0;
  const elapsed=(nav?.responseEnd||performance.now())-start;
  const mbps=inlineBytes*8/(1000*elapsed);
  // The native-size continuation averages 4.69 Mb/s and briefly peaks near
  // 7.85 Mb/s. Reserve room for pending scripts and for bursts in the scan.
  return start&&elapsed>0&&mbps<6.4?'cover':'hd'
 }
 let source,buffer,objectURL,finished=false,live=true,remote=false,changed=false,active=true;
 function play(){
  const p=video.play();
  if(p)p.catch(err=>{if(err.name==='NotAllowedError'&&video.readyState<2)video.poster=poster})
 }
 function dispose(){
  if(!live)return;
  live=false;controller.abort();
  if(objectURL)URL.revokeObjectURL(objectURL);
  queue.length=0;window.firstShot=null
 }
 function native(time=video.currentTime,run=!video.paused||!!video.error){
  if(!live)return;
  dispose();
  video.loop=true;video.src=normal;video.preload='auto';
  if(time>0)video.currentTime=time;
  if(run)play()
 }
 function fail(){
  if(live&&video.src===objectURL)native(video.currentTime,!video.paused||!!video.error)
 }
 function flush(){
  if(!live||!buffer||buffer.updating||source.readyState!=='open')return;
  try{
   if(!queue.length){
    if(finished)source.endOfStream();
    return
   }
   const tail=queue[0].tail;
   if(tail&&!changed){
    buffer.timestampOffset=4.5;
    changed=true
   }
   let n=0,len=0;
   while(n<queue.length&&queue[n].tail===tail)len+=queue[n++].bytes.length;
   const chunk=new Uint8Array(len);
   let p=0;
   for(const {bytes} of queue.splice(0,n)){chunk.set(bytes,p);p+=bytes.length}
   buffer.appendBuffer(chunk)
  }catch{fail()}
 }
 // Start the next request before the last in-page fragments arrive. Keep
 // their decode order even when the continuation is already cached.
 function warmTail(){
  if(!prefetch&&!document.hidden){
   const rendition=nextSize();
   prefetch=fetch(base+'next-'+rendition+'.mp4',{signal:controller.signal,priority:'low'}).catch(()=>null)
  }
 }
 async function continueFilm(){
  if(!live||remote)return;
  if(document.hidden){
   document.addEventListener('visibilitychange',continueFilm,{...options,once:true});return
  }
  remote=true;
  try{
   warmTail();
   const r=await prefetch;
   if(!r?.ok||!r.body)throw Error('Video unavailable');
   const reader=r.body.getReader();
   let pending=0;
   while(live){
    const part=await reader.read();
    if(part.done){finished=true;flush();return}
    queue.push({bytes:part.value,tail:true});pending+=part.value.length;
    if(pending>=49152){pending=0;flush()}
   }
  }catch{fail()}
 }
 function append(str,last){
  if(!live)return;
  let bytes;
  if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(str);
  else{
   const raw=atob(str);bytes=new Uint8Array(raw.length);
   for(let n=0;n<bytes.length;n++)bytes[n]=raw.charCodeAt(n)
  }
  inlineBytes+=bytes.length;
  queue.push({bytes,tail:false});
  if(canStream){
   flush();
   if(inlineBytes>=520000&&(nextSize()==='hd'||inlineBytes>=690000))warmTail();
   if(last)continueFilm()
  }else if(last){
   // Local file previews and browsers without MediaSource still play the first
   // shot from memory. Preload the normal file in the background.
   const pre=document.createElement('video');
   pre.muted=true;pre.playsInline=true;pre.preload='auto';pre.src=normal;
   video.loop=false;
   objectURL=URL.createObjectURL(new Blob(queue.map(c=>c.bytes),{type:'video/mp4'}));
   video.src=objectURL;
   video.addEventListener('ended',()=>native(4.5,true),options);
   controller.signal.addEventListener('abort',()=>{pre.removeAttribute('src');pre.load()},{once:true});
   if(!document.hidden)play()
  }
 }
 window.firstShot={append,exit:native,dispose};
 video.addEventListener('error',fail,options);
 video.addEventListener('emptied',()=>{if(video.src!==objectURL)dispose()},options);
 video.addEventListener('seeking',()=>{
  if(video.src!==objectURL||!canStream)return;
  const t=video.currentTime,b=video.buffered;
  for(let i=0;i<b.length;i++)if(t>=b.start(i)-.05&&t<=b.end(i)+.01)return;
  native(t)
 },options);
 if(canStream){
  try{
   source=new MediaSource();
   source.addEventListener('sourceopen',()=>{
    if(!live||buffer)return;
    try{
     source.duration=34;
     buffer=source.addSourceBuffer(type);
     buffer.addEventListener('updateend',flush,options);
     buffer.addEventListener('error',fail,options);
     flush()
    }catch{fail()}
   },options);
   objectURL=URL.createObjectURL(source);
   video.src=objectURL;if(!document.hidden)play()
  }catch{native(0,true)}
 }
 // Only handle early input until the main page script installs its controls.
 document.addEventListener('click',e=>{
  if(window.coverBound||!e.target.closest('#cover-control,#cover'))return;
  active=video.paused;
  if(active)play();else video.pause();
  window.coverPausedEarly=!active;
  const b=document.getElementById('cover-control');
  if(b){
   b.setAttribute('aria-label',active?'Pause animation':'Play animation');
   b.querySelector('i').textContent=active?'Ⅱ':'▶'
  }
 },options);
 document.addEventListener('visibilitychange',()=>{
  if(window.coverBound)return;
  if(document.hidden)video.pause();else if(active)play()
 },options);
})();
