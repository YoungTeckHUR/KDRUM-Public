(() => {
  const open = document.getElementById('show-seomjin');
  const dialog = document.getElementById('seomjin');
  if (!open || !dialog?.showModal) return;
  const ko = document.documentElement.lang === 'ko';
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const buttons = [...dialog.querySelectorAll('[data-shot]')];
  const pan = dialog.querySelector('.sj-pan');
  const zoom = dialog.querySelector('.sj-zoom');
  const close = dialog.querySelector('.sj-close');
  let index = 0;
  function size(actual) {
    pan.classList.toggle('actual',actual);
    zoom.textContent = actual ? (ko?'화면에 맞춤':'Fit to screen') : (ko?'원본 크기':'Actual size');
    pan.scrollTo(0,0);
  }
  function select(next) {
    next = (next + buttons.length) % buttons.length;
    const pair = i => ['temperature','salt'].includes(buttons[i].dataset.shot);
    if (!(pair(index) && pair(next))) size(false);
    index = next;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    const b = buttons[index];
    image.src = new URL(b.dataset.shot+'.png', open.href).href;
    image.alt = b.textContent;
    caption.textContent = b.dataset.caption;
  }
  open.addEventListener('click', e=>{
    e.preventDefault();
    size(false);
    select(index);
    dialog.showModal();
    close.focus();
  });
  buttons.forEach((b,i)=>b.onclick=()=>select(i));
  close.onclick=()=>dialog.close();
  dialog.onclose=()=>open.focus({preventScroll:true});
  dialog.onkeydown=e=>{
    if (e.altKey || e.metaKey || e.ctrlKey || e.target===pan) return;
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      select(index+(e.key==='ArrowLeft'?-1:1));
    }
  };
  zoom.onclick=()=>size(!pan.classList.contains('actual'));
})();
