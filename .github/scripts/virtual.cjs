'use strict';
const fs = require('node:fs');
const path = require('node:path');
const docs = path.resolve(__dirname,'../../docs');
const list = require('../../docs/assets/virtual/experiments.json');
const esc = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
function plot(a,i,compact=false) {
 const {samples:s} = require('../../docs/assets/virtual/'+a.id+'.json');
 const L=a.chart.labels, n=s.length, unit=esc(L[2]);
 const t0=s[0][0],t1=s[n-1][0];
 const values=s.flatMap(r=>r.slice(1));
 const hi=Math.ceil(Math.max(...values)*10)/10,lo=Math.floor(Math.min(0,...values)*10)/10;
 const x=t=>+(48+360*(t-t0)/(t1-t0)).toFixed(2),y=v=>+(155-126*(v-lo)/(hi-lo)).toFixed(2);
 const step=Math.max(1,Math.round(n/(compact?90:460)));
 const rows=s.filter((r,j)=>j%step===0||j===a.chart.start||j===n-1);
 const line=(k,color,dash)=>`<polyline points="${rows.map(r=>x(r[0])+','+y(r[k])).join(' ')}" fill="none" stroke="${color}" stroke-width="2.7" stroke-dasharray="${dash}" stroke-linejoin="round"/>`;
 const initial=s[a.chart.start];
 const labels=[esc(L[i+3]),esc(L[i+5])];
 return `<div class="vx-plot"><svg viewBox="0 0 430 192" role="img" aria-label="${esc(a.alt[i])}">
 <g font-size="14" font-family="system-ui,sans-serif" fill="#d5f4ff">
 <text x="13" y="17" font-weight="650">${esc(L[i])} · ${unit}</text>
 ${[hi,lo,...(lo<0?[0]:[])].map(v=>`<path d="M48 ${y(v)}h360" stroke="#628194" stroke-width="1"/><text x="41" y="${y(v)+5}" text-anchor="end">${v}</text>`).join('')}
 <text x="48" y="179">${t0} s</text><text x="408" y="179" text-anchor="end">${t1} s</text>
 ${line(1,'#71eece','none')}${line(2,'#ffc078','7 4')}
${compact?'':`<path class="vx-cursor" d="M0 26V156" transform="translate(${x(initial[0])} 0)" stroke="#fff" stroke-width="1.3"/>`}
 </g></svg>
 <div class="vx-key"><span>━ ${labels[0]}</span><span>┄ ${labels[1]}</span></div>
${compact?'':`<div class="vx-timeline" data-source="${i===0?'../':''}assets/virtual/${a.id}.json">
 <output>${initial[0]} s · ${initial[1].toFixed(3)} / ${initial[2].toFixed(3)} ${unit}</output>
 <div class="vx-controls" hidden><button type="button" data-go="${i===0?'그래프 재생':'Play chart'}" data-pause="${i===0?'일시정지':'Pause'}">${i===0?'그래프 재생':'Play chart'}</button>
 <input type="range" aria-label="${i===0?'경과 시간':'Elapsed time'}" min="0" max="${n-1}" value="${a.chart.start}"></div></div>`}
 </div>`;
}


function small(id,i){
 const test=require('../../docs/assets/virtual/checks.json')[id];
 if(!test)return '';
 const [title,method,outcome]=test[i];
 const tool=['inputstudio','river-viewer','viewer'].includes(id);
 const label=tool?(i===0?'합성 자료 · 도구 시연':'Synthetic data · Tool demonstration'):(i===0?'K-DRUM v3.0.6.0 · 합성 조건 모듈 시험':'K-DRUM v3.0.6.0 · Synthetic module test');
 return '<div class="vx-detail"><small>'+label+'</small><h4>'+esc(title)+'</h4><p>'+esc(method)+'</p><p><strong>'+esc(outcome)+'</strong></p></div>';
}
function related(id, lang, pre) {
 const ko=lang==='ko',i=ko?0:1;
 return small(id,i)+list.filter(a=>a.features.includes(id)).map(a=>{
   const link='flow.html#virtual-'+a.id, dir=pre+'assets/virtual/'+a.id+'.json';
   if(a.features[0]!==id) return `<p class="vx-related"><a href="${link}">${ko?'계산 결과':'Simulation'} ${a.id} · ${esc(a.title[i])} →</a></p>`;
   return `<div class="vx-teaser"><a class="vx-still" href="${link}"><img loading="lazy" width="1600" height="900" src="${pre}assets/virtual/${a.id}/poster.jpg" alt="${esc(a.posterAlt[i])}"></a><div><p class="vx-label">K-DRUM · ${ko?'가상 모의 결과':'Virtual simulation'} ${a.id}</p><h4>${esc(a.question[i])}</h4><p>${esc(a.rule[i])}</p><div class="vx-links"><a href="${link}">${ko?'계산 영상과 결과 보기':'Watch the simulation'} →</a><a href="${dir}" download="KDRUM-${a.id}.json">${ko?'재현 자료':'Example files'} (JSON)</a></div></div></div>`;
 }).join('');
}
function experiment(a,lang){
 const ko=lang==='ko',i=ko?0:1,L=(k,e)=>ko?k:e,dir=(ko?'../':'')+'assets/virtual/'+a.id+'.json';
 const cells=(xs,tag)=>xs.map(x=>`<${tag}${tag==='th'?' scope="col"':''}>${esc(x)}</${tag}>`).join('');
 return `<article class="vx" id="virtual-${a.id}" aria-labelledby="vx-name-${a.id}" data-film="${dir.slice(0,-5)}/film.mp4" data-lang="${lang}">
 <div class="vx-heading"><span class="vx-label">K-DRUM · ${L('가상 모의 결과','Virtual simulation')} ${a.id}</span><span>v3.0.6.0 · ${L('모듈 연계 시험','Module test')}</span></div>
 <h3 id="vx-name-${a.id}">${esc(a.title[i])}</h3>
 <p class="vx-q">${esc(a.question[i])} ${esc(a.rule[i])}</p>
 <div class="vx-player"><div class="vx-media">
 <button class="vx-play" type="button" aria-label="${L('재생','Play')} ${esc(a.title[i])}"><img width="1600" height="900" loading="lazy" src="${dir.slice(0,-5)}/poster.jpg" alt="${esc(a.posterAlt[i])}"><span><b aria-hidden="true">▶</b> ${L('계산 영상 보기','Play simulation')} · ${a.duration} s</span></button>
 </div><div class="vx-meta">${esc(a.method[i])} · ${L('무음 · 한국어 및 영어 자막','Silent · English and Korean captions')}</div></div>
 <div class="vx-body"><div>${plot(a,i)}<div class="vx-meta">${esc(a.method[i])} · ${L('합성 입력 · 경과시간(초)','Synthetic inputs · Elapsed seconds')}</div></div>
 <div class="vx-data"><p class="vx-result">${esc(a.result[i])}</p>
 <table><caption>${L('계산 결과','Simulation results')}</caption><thead><tr>${cells(a.head[i].split('|'),'th')}</tr></thead>
 <tbody>${a.rows.map(row=>'<tr>'+cells(row,'td')+'</tr>').join('')}</tbody></table>
 <p class="vx-meta">${L('최대 누적 수지 잔차','Maximum cumulative balance residual')} ≤ ${esc(a.balance)}</p></div></div>
 <p class="vx-scope">${esc(a.limit[i])}</p>
 <details class="vx-input"><summary>${L('입력 조건과 재현 방법','Inputs and reproduction notes')}</summary><p>${esc(a.recipe[i])}</p>
 <p>${L('합성 조건을 다른 모형에 옮겨 비교할 수 있는 자료입니다. 시계열은 시작부터 경과한 초로 표시합니다. 실행 프로그램은 포함하지 않습니다.','Reconstruct this synthetic case using the geometry, forcing and reference results. Time is in elapsed seconds. The package contains data only.')}</p><div class="vx-hash">JSON · SHA-256 <code>${a.hash}</code></div>${a.id==='02'?L('<table><caption>구역별 강우 입력</caption><tr><th>분</th><th>A</th><th>B</th><th>강우량</th></tr><tr><td>0–2</td><td>상류</td><td>하류</td><td>10 mm</td></tr><tr><td>2–4</td><td>중류</td><td>중류</td><td>10 mm</td></tr><tr><td>4–6</td><td>하류</td><td>상류</td><td>10 mm</td></tr></table>','<table><caption>Rainfall inputs</caption><tr><th>min</th><th>A</th><th>B</th><th>Depth</th></tr><tr><td>0–2</td><td>Upper</td><td>Lower</td><td>10 mm</td></tr><tr><td>2–4</td><td>Middle</td><td>Middle</td><td>10 mm</td></tr><tr><td>4–6</td><td>Lower</td><td>Upper</td><td>10 mm</td></tr></table>'):''}</details>
 <div class="vx-links"><a class="vx-download" download="KDRUM-${a.id}.zip" href="${dir.slice(0,-5)}/example.zip">${L('재현 자료','Example files')} (ZIP)</a><a href="${dir.slice(0,-5)}/inputs.jpg">${L('입력 조건','Input diagram')}</a><a href="${dir.slice(0,-5)}/SHA256SUMS.txt">SHA-256</a><a download="KDRUM-${a.id}.json" href="${dir}">${L('입력과 결과 다운로드','Download inputs and results')} (JSON)</a><a href="./#cap-${a.features[0]}">${L('기능 설명','Method')} →</a></div>
 </article>`;
}
function flow(){
 for(const lang of ['ko','en']){
  const file=path.join(docs,lang==='ko'?'ko':'','flow.html');
  let page=fs.readFileSync(file,'utf8').replace(/<!--vx:start-->[\s\S]*?<!--vx:end-->/g,'');
  for(const topic of ['cell','river','exchange','estuary','release']){
   const a=page.indexOf('<section id="'+topic+'"'), b=page.indexOf('</section>',a);
   if(a<0||b<a)throw Error('Missing guide topic '+topic);
   const part=page.slice(a,b), before=part.indexOf('<details'), after=part.lastIndexOf('<a class="tech"');
   if(after<0) throw Error('Missing method '+topic);
   const block=html=>'<!--vx:start-->'+html+'<!--vx:end-->';
   const put=(n,html)=>{page=page.slice(0,a+n)+block(html)+page.slice(a+n)};
   const cards=list.filter(c=>c.topic===topic);
   if(topic==='cell'){
     put(before,`<p class="vx-related"><a href="#virtual-02">${lang==='ko'?'같은 양의 비가 반대 방향으로 이동하면? 계산 결과 02':'What if the storm travels the other way? See experiment 02'} →</a></p>`);
   }else if(topic==='river'){
     put(after,experiment(cards.find(c=>c.id==='07'),lang));put(before,experiment(cards.find(c=>c.id==='02'),lang));
   }else put(topic==='exchange'?before:after,cards.map(c=>experiment(c,lang)).join(''));
  }
  fs.writeFileSync(file,page);
 }
}
module.exports={related,flow};
