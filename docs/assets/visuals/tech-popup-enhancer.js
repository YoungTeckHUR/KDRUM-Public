(()=>{
  const dlg=document.getElementById('kexp-dialog');
  if(!dlg)return;

  const img=dlg.querySelector('#kexp-img');
  const conceptPanel=dlg.querySelector('#kexp-visual-concept');
  const box=dlg.querySelector('#kexp-techbox');
  if(!box||!img)return;

  const HQ={
    '격자 기반 분포형 모형':'../assets/visuals/explainers/01-grid-distributed.svg',
    '강우·유출 전 과정 모의':'../assets/visuals/explainers/02-rainfall-runoff.svg',
    '1D 하천수리 해석':'../assets/visuals/explainers/03-river-1d.svg',
    '2D 홍수범람 해석':'../assets/visuals/explainers/04-flood-2d.svg',
    '1D-2D 연계':'../assets/visuals/explainers/05-coupling-1d2d.svg'
  };

  const STATUS={
    '격자 기반 분포형 모형':['ESTABLISHED','기반 기능'],
    '강우·유출 전 과정 모의':['ESTABLISHED','기반 기능'],
    '1D 하천수리 해석':['ACTIVE DEVELOPMENT','개발 중'],
    '2D 홍수범람 해석':['ACTIVE DEVELOPMENT','개발 중'],
    '강우·기상':['ESTABLISHED','기반 기능'],
    '유역 수문':['ESTABLISHED','기반 기능'],
    '하천':['ACTIVE DEVELOPMENT','확장 개발'],
    '범람원':['VALIDATED DEVELOPMENT','검증 개발'],
    '결과 분석':['ACTIVE DEVELOPMENT','개발 중'],
    '분포형 수문해석':['ESTABLISHED','기반 기능'],
    '하천수리·2D 범람':['ACTIVE DEVELOPMENT','개발 중'],
    '1D-2D 연계':['VALIDATED DEVELOPMENT','검증 개발'],
    'FloodViewer':['RELEASE CANDIDATE','RC'],
    '홍수유출·레이더 강우':['ESTABLISHED','공개 연구'],
    '장기유출·융설':['ESTABLISHED','공개 연구'],
    '가뭄·물순환':['RESEARCH APPLICATION','연구 적용'],
    '병렬계산':['ESTABLISHED','기반/연구'],
    '지표수·지하수 연계':['RESEARCH APPLICATION','연구 적용'],
    '산불·극한호우':['RESEARCH APPLICATION','연구 적용'],
    'K-DRUM Core':['MIXED MATURITY','통합 개발'],
    'K-DRUM Studio':['ACTIVE DEVELOPMENT','개발 중'],
    'ChannelBed':['ACTIVE DEVELOPMENT','개발 중'],
    '통합 출력':['ACTIVE DEVELOPMENT','개발 중'],
    'Estuary2DV':['EXPERIMENTAL','실험 연구'],
    '논문·연구기록':['PUBLIC RECORD','공개 자료'],
    '기능 소개':['PUBLIC GUIDE','공개 안내'],
    '개발 현황':['LIVE STATUS','상태 문서'],
    'Model Card':['PUBLIC GUIDE','적용 안내']
  };

  // One status row is shared by every popup layer regardless of load order.
  let statusRow=box.querySelector('.kexp-statusrow');
  if(!statusRow){
    statusRow=document.createElement('div');
    statusRow.className='kexp-statusrow';
    statusRow.innerHTML='<span class="kexp-status"></span><span class="kexp-statusko"></span>';
    const label=box.querySelector('.kexp-tech-label');
    if(label)label.after(statusRow);
  }

  const grid=box.querySelector('.kexp-tech-grid');
  let imageLabel=box.querySelector('.kexp-image-label');
  if(!imageLabel){
    imageLabel=document.createElement('div');
    imageLabel.className='kexp-image-label';
    imageLabel.textContent='대표 기술 이미지';
    if(grid){
      grid.after(imageLabel);
      imageLabel.after(img);
    }
  }

  let post=box.querySelector('#kexp-post');
  if(!post){
    const sections=[...box.querySelectorAll('.kexp-section')];
    post=document.createElement('section');
    post.id='kexp-post';
    sections.forEach(x=>post.appendChild(x));
    img.after(post);
  }

  if(!document.getElementById('kexp-popup-enhancer-style')){
    const css=document.createElement('style');
    css.id='kexp-popup-enhancer-style';
    css.textContent=`#kexp-dialog{width:min(1240px,96vw)!important;max-height:94vh!important;overflow:auto!important;background:#081823!important;border-color:#527f99!important;color:#f6fbfd!important}.kexp-bar{position:sticky;top:0;z-index:4;background:#0a2030!important;border-bottom:1px solid #365b72!important}.kexp-close{background:#123247!important;border-color:#527f99!important;color:#fff!important}#kexp-techbox{padding:22px 26px 18px!important;background:linear-gradient(180deg,#0b2231,#091b28)!important;border-bottom:0!important}.kexp-tech-label{color:#73d6f5!important;font-size:.8rem!important;font-weight:850!important;letter-spacing:.08em!important}.kexp-statusrow{display:flex;align-items:center;gap:9px;margin:8px 0 11px}.kexp-status{display:inline-block;padding:4px 9px;border:1px solid #4a7891;border-radius:999px;background:#123247;color:#b6e9fb;font-size:.71rem;font-weight:850;letter-spacing:.04em}.kexp-statusko{color:#c2d5df;font-size:.82rem}#kexp-techdesc{color:#e0ebf1!important;font-size:1.04rem!important;line-height:1.88!important}.kexp-tech-grid{gap:12px!important;margin-top:19px!important}.kexp-tech-grid>div{padding:13px 15px!important;background:#102a3b!important;border-color:#416b83!important}.kexp-tech-grid span{color:#7fdcff!important;font-size:.77rem!important}.kexp-tech-grid strong{color:#f5fafe!important;font-size:.93rem!important;line-height:1.48!important}.kexp-image-label{margin-top:19px;padding-top:15px;border-top:1px solid #335b72;color:#78d7f5;font-size:.8rem;font-weight:850;letter-spacing:.05em}#kexp-img{display:block;width:100%!important;max-height:min(62vh,760px)!important;object-fit:contain!important;background:#06131d!important;padding:12px 18px 18px!important;border-top:0!important}#kexp-img[hidden]{display:none!important}#kexp-post{padding:0 26px 26px;background:#091b28}.kexp-section{padding-top:19px!important;margin-top:0!important;border-top:1px solid #335b72!important}.kexp-section h4{color:#f7fbfd!important;font-size:1.03rem!important;margin-bottom:11px!important}.kexp-section p{color:#dbe8ef!important;font-size:1.01rem!important;line-height:1.85!important}.kexp-eq{background:#06141f!important;color:#edf9fe!important;border-left-color:#56c9f0!important;font-size:.96rem!important;line-height:1.68!important;padding:11px 14px!important}.kexp-note{background:#0d2634!important;border-color:#416b83!important;margin:17px 0!important}.kexp-status[data-kind="ESTABLISHED"]{background:#103b32;color:#a9f2d2;border-color:#3e8b70}.kexp-status[data-kind="ACTIVE DEVELOPMENT"]{background:#10334b;color:#a9e2ff;border-color:#4184ad}.kexp-status[data-kind="VALIDATED DEVELOPMENT"]{background:#0d3f42;color:#a8f2ef;border-color:#3d9295}.kexp-status[data-kind="RELEASE CANDIDATE"]{background:#34264a;color:#dfceff;border-color:#8065ad}.kexp-status[data-kind="EXPERIMENTAL"]{background:#493615;color:#ffe1a3;border-color:#9b7631}@media(max-width:720px){#kexp-techbox,#kexp-post{padding-left:17px!important;padding-right:17px!important}#kexp-techdesc,.kexp-section p{font-size:.98rem!important;line-height:1.78!important}.kexp-eq{font-size:.86rem!important;overflow-x:auto!important;white-space:nowrap!important}#kexp-img{padding:8px!important;max-height:50vh!important}}`;
    document.head.appendChild(css);
  }

  function title(el){return(el.querySelector('h3,b,strong')?.textContent||'').trim()}
  function apply(el){
    const t=title(el);
    const s=STATUS[t]||['PUBLIC INFO','공개 설명'];
    const a=statusRow.querySelector('.kexp-status');
    const b=statusRow.querySelector('.kexp-statusko');
    if(a){a.textContent=s[0];a.dataset.kind=s[0];}
    if(b)b.textContent=s[1];

    if(HQ[t]){
      img.hidden=false;
      if(conceptPanel)conceptPanel.hidden=true;
      img.src=HQ[t];
      img.alt=t+' 고해상도 기술 설명 이미지';
    }else if(!img.getAttribute('src')){
      img.hidden=true;
      if(conceptPanel)conceptPanel.hidden=false;
    }
  }

  document.addEventListener('click',e=>{
    const el=e.target.closest('.kexp,#features .feature,#functions .card');
    if(el)setTimeout(()=>apply(el),0);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      const el=e.target.closest('.kexp,#features .feature,#functions .card');
      if(el)setTimeout(()=>apply(el),0);
    }
  });
})();
