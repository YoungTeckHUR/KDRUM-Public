(() => {
 let active;
 document.addEventListener('vf-select',stop);
 document.addEventListener('play', e=>{if(e.target.closest('.vx'))stop()},true);
 function stop(){
   if(!active)return;
   cancelAnimationFrame(active.frame);
   active.button.textContent=active.button.dataset.go;
   active=null;
 }
 async function attach(box){
   const article=box.closest('.vx');
   const response=await fetch(box.dataset.source);
   if(!response.ok)return;
   const {samples:s}=await response.json();
   const input=box.querySelector('input'), output=box.querySelector('output');
   const cursor=article.querySelector('.vx-cursor'), button=box.querySelector('button');
   const unit=box.querySelector('output').textContent.split(' ').at(-1);
   function show(j){
     input.value=j;
     const [t,a,b]=s[j], fraction=(t-s[0][0])/(s.at(-1)[0]-s[0][0]);
     cursor.setAttribute('transform','translate('+(48+360*fraction)+' 0)');
     output.textContent=t+' s · '+a.toFixed(3)+' / '+b.toFixed(3)+' '+unit;
     input.setAttribute('aria-valuetext',output.textContent);
   }
   function select(){
     document.dispatchEvent(new Event('vx-graph'));

     if(location.hash!=='#'+article.id)history.replaceState(null,'','#'+article.id);
     document.querySelector('.lang').hash=article.id;
   }
   input.oninput=()=>{stop();select();show(+input.value)};
   button.onclick=()=>{
     select();
     const same=active?.button===button;
     stop();
     if(same)return;
     if(+input.value===s.length-1)show(0);
     const start=performance.now(),first=+input.value;
     button.textContent=button.dataset.pause;
     active={button};
     function step(now){
       const j=Math.min(s.length-1,first+Math.floor(Math.max(0,now-start)*(s.length-1)/30000));
       show(j);
       if(j===s.length-1)stop();
       else active.frame=requestAnimationFrame(step);
     }
     step(start);
   };
   box.querySelector('.vx-controls').hidden=false;
   show(+input.value);
 }
 for(const box of document.querySelectorAll('.vx-timeline'))attach(box).catch(()=>{ /* Keep static charts and downloads available. */ });
 for(const event of ['hashchange','pagehide'])addEventListener(event,stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
 document.querySelector('.lang').addEventListener('click',stop);
})();

(() => {
  const langLink=document.querySelector('.lang');
  let current;
  function stop(){
    if(!current)return;
    const {video,button}=current;
    current.caption.remove();
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.remove();
    button.hidden=false;
    current=null;
  }
  document.querySelectorAll('.vx-play').forEach(button=>{
    button.addEventListener('click',()=>{
      document.dispatchEvent(new Event('vx-graph'));
      stop();
      const box=button.closest('.vx'), lang=box.dataset.lang;
      if(location.hash!=='#'+box.id)history.replaceState(null,'','#'+box.id);
      langLink.hash=box.id;
      const video=document.createElement('video');
      const caption=document.createElement('div');
      caption.className='vx-caption';
      caption.lang=lang;
      current={video,button,box,caption};
      video.controls=true;
      video.playsInline=true;
      video.muted=true;
      video.setAttribute('aria-label',box.querySelector('h3').textContent);
      video.poster=button.querySelector('img').src;
      video.src=box.dataset.film;
      for(const code of ['ko','en']){
        const track=document.createElement('track');
        track.kind='captions';track.srclang=code;
        track.label=code==='ko'?'한국어':'English';
        track.default=false;
        track.src=new URL(code+'.vtt',video.src);
        video.append(track);
      }
      button.hidden=true;
      button.after(video,caption);
      // Put the default language below the plot. Native CC controls still allow switching tracks.
      const tracks=Array.from(video.textTracks);
      const local=tracks.find(t=>t.language===lang);
      function render(){
        const native=tracks.some(t=>t.mode==='showing');
        caption.hidden=native;
        if(!native){
          if(local.mode==='disabled')local.mode='hidden';
          caption.textContent=Array.from(local.activeCues||[],c=>c.text).join(' ');
        }
      }
      local.mode='hidden';
      local.addEventListener('cuechange',render);
      video.textTracks.addEventListener('change',render);
      video.addEventListener('fullscreenchange',()=>{
        if(document.fullscreenElement===video&&!caption.hidden)local.mode='showing';
        else if(!document.fullscreenElement&&local.mode==='showing')local.mode='hidden';
      });
      render();
      video.focus({preventScroll:true});
      video.play().catch(()=>{ /* Native controls remain available. */ });
    });
  });
  for(const archive of document.querySelectorAll('.vx-archive')){
    archive.addEventListener('toggle',()=>{
      if(!archive.open&&current&&archive.contains(current.video))stop();
    });
  }
  function sync(){
    if(current&&location.hash!=='#'+current.box.id)stop();
    if(/^#virtual-\d{2}$/.test(location.hash))langLink.hash=location.hash;
  }
  document.addEventListener('vx-graph',stop);
  addEventListener('hashchange',sync);
  addEventListener('pagehide',stop);
  langLink.addEventListener('click',stop);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&current&&!document.fullscreenElement){
      const button=current.button;stop();button.focus({preventScroll:true});
    }
  });
  sync();
})();
