/* One film at a time. Data and video are requested separately. */
(()=>{
 let playing=null,book;
 const language=document.querySelector('.lang');
 function stop(){
   if(!playing)return;
   const {video,reset}=playing;
   playing=null;
   video.pause();
   video.removeAttribute('src');
   video.load();
   video.remove();
   reset();
 }
 document.addEventListener('vx-graph',stop);
 addEventListener('hashchange',()=>{if(playing&&location.hash!=='#'+playing.article.id)stop()});
 addEventListener('pagehide',stop);
 language.addEventListener('click',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)playing?.video.pause()});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&playing&&!document.fullscreenElement){
     const button=playing.button;
     stop();
     button.focus({preventScroll:true});
   }
 });
 const read=async url=>{
   const response=await fetch(url);
   if(!response.ok)throw Error(response.status);
   return response.json();
 };
 for(const box of document.querySelectorAll('.vf')){
   const article=box.closest('.vx'), lang=article.dataset.lang, ko=lang==='ko', L=(k,e)=>ko?k:e;
   const get=s=>box.querySelector(s), base=box.dataset.base, id=box.dataset.case;
   const button=get('.vf-watch'), label=button.innerHTML, panel=get('.vf-meter'), still=get('img');
   const poster=still.src, alt=still.alt, caption=get('.vf-caption');
   const slider=get('input'), stamp=get('b'), line=get('output');
   const pins=[...box.querySelectorAll('[data-at]')];
   const profile=get('.vf-profile');
   let data,generation=0,full=false;
   function setProfile(enabled){
     if(!profile)return;
     full=enabled;
     profile.setAttribute('aria-pressed',String(full));
     profile.textContent=full?L('마루 확대 · 14–26 m','Show crest · 14–26 m'):L('전체 수로 보기 · 60 m','Show full reach · 60 m');
   }
   if(profile)profile.onclick=()=>{setProfile(!full);display(slider.value)};
   function select(){
     document.dispatchEvent(new Event('vx-graph'));
     document.dispatchEvent(new Event('vf-select'));
     if(location.hash!=='#'+article.id)history.replaceState(null,'','#'+article.id);
     language.hash=article.id;
   }
   const zoom=get('.vf-zoom');
   zoom.onclick=()=>{
     const dialog=document.createElement('dialog'),close=document.createElement('button'),img=new Image();
     dialog.className='vf-expanded';
     dialog.setAttribute('aria-label',zoom.getAttribute('aria-label'));
     img.alt=still.alt;img.src=still.src;
     close.type='button';close.textContent=L('닫기','Close')+' ×';
     dialog.append(close,img);
     document.body.append(dialog);
     img.onclick=close.onclick=()=>dialog.close();
     dialog.addEventListener('close',()=>{dialog.remove();zoom.focus({preventScroll:true})},{once:true});
     dialog.showModal();
   };
   button.hidden=false;
   button.onclick=()=>{
     if(playing?.article===article){stop();return}
     select();
     const video=document.createElement('video'),track=document.createElement('track');
     video.controls=true;
     video.muted=true;
     video.playsInline=true;
     video.setAttribute('aria-label',article.querySelector('h3').textContent);
     video.poster=poster;
     video.src=button.dataset.src;
     track.kind='captions';
     track.label=L('한국어','English');
     track.srclang=lang;
     track.src=video.src.replace(/\.mp4$/,'.vtt');
     video.append(track);
     const reset=()=>{
       zoom.hidden=false;
       panel.hidden=false;
       button.innerHTML=label;
       button.setAttribute('aria-pressed','false');
       caption.hidden=true;
       caption.textContent='';
     };
     playing={article,video,button,reset};
     button.textContent=L('시각별 비교로 돌아가기','Back to comparison');
     button.setAttribute('aria-pressed','true');
     zoom.hidden=true;
     panel.hidden=true;
     zoom.after(video);
     const local=track.track;
     function render(){
       if(playing?.video!==video)return;
       if(local.mode==='disabled')local.mode='hidden';
       caption.hidden=local.mode==='showing';
       caption.textContent=Array.from(local.activeCues||[],cue=>cue.text).join(' · ');
     }
     local.mode='hidden';
     local.addEventListener('cuechange',render);
     video.textTracks.addEventListener('change',render);
     video.onerror=()=>{
       if(playing?.video!==video)return;
       stop();
       caption.hidden=false;
       caption.textContent=L('재생할 수 없습니다. 아래 MP4 링크를 이용하세요.','Unable to play. Open the MP4 link below.');
     };
     render();
     video.focus({preventScroll:true});
     video.play().catch(()=>{ /* The controls also support manual playback. */ });
   };
   function values(d,j,storage){
     const a=d.runs?.[0],b=d.runs?.[1],s=d.series;
     const f=(v,places=3)=>v.toFixed(places);
     const compare=(v,w,u,p=3)=>'A '+f(v,p)+'  /  B '+f(w,p)+' '+u;
     const volumes=()=> ' · '+L('누적 유출 ','Cumulative outflow ')+compare(a.totalOut[j],b.totalOut[j],'m³',2)+' · '+L('남은 물 ','Stored ')+compare(a.remaining[j],b.remaining[j],'m³',2);
     switch(id){
       case '01':return L('월류 ','Overtopping ')+compare(a.over[j],b.over[j],'m³',2)+' · '+L('저류 ','Stored ')+compare(a.stored[j],b.stored[j],'m³',2);
       case '02':{
         const gain=v=>1000*(v.v3[j]-v.v3[j-1]);
         return storage?L('마지막 구간의 1초 저류 증가 ','1 s storage gain in final reach ')+compare(gain(a),gain(b),'L',0):
          L('출구 유량 ','Outlet ')+compare(a.q3[j],b.q3[j],'m³/s')+' · '+L('유량 차이 ','Difference ')+f(a.q3[j]-b.q3[j],4)+' m³/s'+volumes();
       }
       case '03':return L('유입 ','In ')+f(s.into[j],2)+' L · '+L('회귀 ','Return ')+f(s.back[j],2)+' L · '+L('순변화 ','Net ')+f(1000*(s.storage[j]-s.storage[0]))+' L';
       case '04':return compare(a.Tout[j],b.Tout[j],'°C')+' · ΔT '+f(b.Tout[j]-a.Tout[j])+'°C';
       case '05':return L('상층 ','Upper ')+f(b.top[j])+' m/s · '+L('하층 ','Lower ')+f(b.bottom[j])+' m/s';
       case '06':return L('출구 ','Outlet ')+compare(a.qout[j],b.qout[j],'m³/s')+' · '+L('B 지류 ','B branches ')+f(b.q1[j])+' / '+f(b.q2[j])+' m³/s'+volumes();
       case '07':return L('하류 경계 ','Tailwater ')+f(d.boundary[j])+' m · x = 23.875 m   '+f(d.gauge[j])+' m · '+L('마루 수심 ','Crest depth ')+f(d.hcrest[j])+' m · '+L('통과유량 ','Crest flow ')+(d.crest[j]===null?'—':f(d.crest[j]))+' m³/s';
     }
   }
   function highlight(key){
     for(const p of pins)p.setAttribute('aria-pressed',String(p.dataset.at===key));
   }
   function summary(){
     generation++;
     setProfile(false);
     still.src=poster;
     still.alt=alt;
     stamp.textContent=L('핵심 결과','Key result');
     line.textContent=alt;
     slider.value=slider.defaultValue;
     slider.setAttribute('aria-valuetext',L('결과 요약, 시각을 선택하세요','Result summary. Select a time.'));
     highlight('result');
   }
   async function display(key){
     select();
     if(key==='result'){summary();return}
     const token=++generation, storage=key==='storage', j=storage?360:Number(key);
     slider.value=j;
     highlight(key);
     try{
       book??=read(base+'index.json');
       data??=read(base+id+'.json');
       const [list,d]=await Promise.all([book,data]);
       if(token!==generation)return;
       const item=list.find(a=>a.id===id);
       const clock=Number((item.start+item.dt*j).toFixed(2))+' s';
       const value=values(d,j,storage);
       const svg=KDFields.scene(item,d,lang,{i:j,hero:false,storage,full});
       still.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
       still.alt=clock+' · '+value;
       stamp.textContent=storage?'359–360 s':clock;
       line.textContent=value;
       slider.setAttribute('aria-valuetext',still.alt);
     }catch{
       data=book=null;
       if(token!==generation)return;
       summary();
       stamp.textContent=L('자료를 다시 불러오세요','Retry loading data');
     }
   }
   for(const p of pins)p.onclick=()=>display(p.dataset.at);
   slider.oninput=()=>display(slider.value);
   summary();
   panel.hidden=false;
 }
})();
