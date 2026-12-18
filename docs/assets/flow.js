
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
 peer.hash=currentTopic||(window.scrollY>24?location.hash:'');
 alternate.href=peer.href;
}
function refreshTopics(){
 const offset=jump.offsetHeight+14;
 document.documentElement.style.setProperty('--jump-offset',offset+'px');
 const current=topics.filter(a=>document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top<=offset+36).pop();
 if((current?.hash||'')!==currentTopic){
  currentTopic=current?.hash||'';
  topics.forEach(a=>{if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
  if(current&&jump.scrollWidth>jump.clientWidth)jump.scrollLeft=current.offsetLeft-(jump.clientWidth-current.offsetWidth)/2;
  syncLang();
 }
}
choices.forEach(r=>r.addEventListener('change',syncLang));
window.addEventListener('scroll',refreshTopics,{passive:true});
window.addEventListener('resize',refreshTopics);
window.addEventListener('hashchange',()=>{refreshTopics();syncLang()});
refreshTopics();syncLang();
