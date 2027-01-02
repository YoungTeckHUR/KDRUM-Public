
const m=document.getElementById("modal"),large=m.querySelector('img'),closebtn=m.querySelector('button');let srcbtn;
function hide(){if(m.hidden)return;m.hidden=true;document.body.style.overflow='';srcbtn.focus()}
document.querySelectorAll('.zoom').forEach(b=>{b.addEventListener('click',()=>{srcbtn=b;large.src=b.firstElementChild.src;large.alt=b.firstElementChild.alt;m.hidden=false;document.body.style.overflow='hidden';m.scrollTop=0;m.scrollLeft=0;closebtn.focus()})});
closebtn.onclick=hide;large.onclick=hide;document.addEventListener('keydown',e=>{if(!m.hidden){if(e.key==='Escape')hide();if(e.key==='Tab'){e.preventDefault();closebtn.focus()}}});

document.querySelectorAll('.tabs').forEach(t=>{
 const labels=t.querySelectorAll('label');
 labels.forEach(label=>{const input=label.control;if(input){input.setAttribute('aria-controls','view-'+input.id);
 const panel=t.querySelector('.p'+input.id);if(panel)panel.id='view-'+input.id;}});
});
const alternate=document.querySelector('.lang');
const bar=alternate.closest('.top');
const jump=document.querySelector('.jump');
const topics=[...jump.querySelectorAll('a[href^="#"]')];
const choices=[...document.querySelectorAll('.tabs input[type="radio"]')];
const saved=new URLSearchParams(location.search);
for(const choice of choices){
 const key=choice.name.slice(2),value=choice.id.slice(choice.name.length);
 if(saved.get(key)===value)choice.checked=true;
 const label=choice.labels[0];
 choice.addEventListener('focus',()=>label.classList.add('focused-choice'));
 choice.addEventListener('blur',()=>label.classList.remove('focused-choice'));
}
let currentTopic='';
function syncLang(){
 const peer=new URL(alternate.getAttribute('href'),document.baseURI);
 peer.search='';
 for(const r of choices.filter(i=>i.checked&&!i.defaultChecked))peer.searchParams.set(r.name.slice(2),r.id.slice(r.name.length));
 const active=document.querySelector('.vx:target');
 const visible=active&&active.getBoundingClientRect().bottom>offset&&active.getBoundingClientRect().top<innerHeight;
 peer.hash=visible?location.hash:currentTopic;
 alternate.href=peer.href;
}
// Keep the language link in reach, without scrolling back through earlier chapters.
let offset=0;
function measureBars(){
 const root=document.documentElement.style;
 const height=getComputedStyle(jump).position==='sticky'?jump.offsetHeight:0;
 root.setProperty('--bar-height',bar.offsetHeight+'px');
 root.setProperty('--topic-height',height+'px');
 offset=bar.offsetHeight+height;
 refreshTopics();
}
function refreshTopics(){
 const limit=offset+Math.min(120,Math.max(40,(innerHeight-offset)*0.2));
 const current=topics.filter(a=>document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top<=limit).pop();
 if((current?.hash||'')!==currentTopic){
  currentTopic=current?.hash||'';
  topics.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  if(current&&jump.scrollWidth>jump.clientWidth)jump.scrollLeft=current.offsetLeft-(jump.clientWidth-current.offsetWidth)/2;
  syncLang();
 }
}
choices.forEach(r=>r.addEventListener('change',()=>{
 refreshTopics();
 syncLang();
}));
window.addEventListener('scroll',()=>{refreshTopics();if(location.hash.startsWith('#virtual-'))syncLang()},{passive:true});
window.addEventListener('resize',measureBars);
if('ResizeObserver' in window){
 const resize=new ResizeObserver(measureBars);
 resize.observe(bar);resize.observe(jump);
}
window.addEventListener('hashchange',()=>{refreshTopics();syncLang()});
measureBars();syncLang();
