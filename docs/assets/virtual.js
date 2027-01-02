(() => {
 let active;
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
