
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
function syncLang(){alternate.hash=location.hash}
window.addEventListener('hashchange',syncLang);syncLang();
