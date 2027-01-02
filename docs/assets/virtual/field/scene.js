/* K-DRUM output playback. Frame selection is discrete. The same renderer produces
   the static poster, the interactive view and the video master. */
(function(root){
'use strict';
const record=(item,frame)=>{
  const f=Math.min(item.frames-1,Math.max(0,frame|0));
  const cut=item.cuts.find(c=>c.f<=f&&c.f+c.n>f);
  const i=cut.a+Math.floor((f-cut.f)*(cut.b-cut.a)/cut.n);
  return {i,cut,hero:cut.hero,rate:(cut.b-cut.a)*item.dt*24/cut.n};
};
function scene(item,d,lang,o){
 const en=lang==='en',l=+en,L=(a,b)=>en?b:a;
 const {i,hero}=o,c=o.cut,rate=o.rate||0,k=+item.id;
 const a=d.runs?.[0],b=d.runs?.[1],time=i*item.dt+item.start;
 const mint='#66f1cf',apricot='#ffaf72',sky='#74cbff',white='#f5fbff',muted='#b1cbd8',line='#335062',yellow='#ffe799',night='#091e2e',red='#ff976f';
 const colours=[mint,apricot];let s='';
 const n=x=>+x.toFixed(2);
 const F=(x,p=3)=>(Math.abs(x)<0.5*Math.pow(10,-p)?0:x).toFixed(p);
 const sign=(v,p=3)=>(v>0?'+':'')+F(v,p).replace('-','−');
 const ts=t=>Number(t.toFixed(2))+' s';
 const peak=v=>Math.max(...v);
 const enc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 function rect(x,y,w,h,fill,r=0,opacity=1){if(w>0&&h>0)s+='<rect x="'+n(x)+'" y="'+n(y)+'" width="'+n(w)+'" height="'+n(h)+'" fill="'+fill+'" rx="'+r+'" opacity="'+opacity+'"/>'}
 function dot(x,y,r,fill){s+='<circle cx="'+n(x)+'" cy="'+n(y)+'" r="'+r+'" fill="'+fill+'"/>'}
 const pts=p=>p.map(q=>n(q[0])+','+n(q[1])).join(' ');
 function stroke(p,col=line,w=2,dash='',opacity=1){s+='<polyline points="'+pts(p)+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+opacity+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>'}
 function area(p,col,op=1){s+='<polygon points="'+pts(p)+'" fill="'+col+'" opacity="'+op+'"/>'}
 function text(x,y,txt,size=28,color=white,weight=600,anchor='start',limit=1480,number=false){
  const estimate=Array.from(String(txt)).reduce((sum,v)=>sum+(/[가-힣]/.test(v)?.99: /[ ilI.,:·’()1]/.test(v)?.34:/[WMOm@%]/.test(v)?.9:.6),0);
  const fs=Math.min(size,limit/Math.max(estimate,.1));
  s+='<text x="'+n(x)+'" y="'+n(y+fs*.343)+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="'+anchor+'" font-size="'+n(fs)+'" '+(number?'font-family="Arial, sans-serif"':'')+'>'+enc(txt)+'</text>';
 }
 const mid=(x,y,t,size=28,col=white,weight=640,mw=700,num=false)=>text(x,y,t,size,col,weight,'middle',mw,num);
 const right=(x,y,t,size=28,col=white,weight=640,mw=700,num=false)=>text(x,y,t,size,col,weight,'end',mw,num);
 function metric(x,y,t,value,unit,col,limit=430,size=65){
  text(x,y-60,t,27,muted,560,'start',limit);
  text(x,y,value+(unit?' '+unit:''),size,col,750,'start',limit,true)
 }
 function arrow(x1,y1,x2,y2,col,w=10,head=27){
  const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy);if(len<.01)return;
  const u=dx/len,v=dy/len,H=Math.min(head,len*.7),x=x2-u*H,y=y2-v*H;
  stroke([[x1,y1],[x,y]],col,w);area([[x2,y2],[x-v*H*.6,y+u*H*.6],[x+v*H*.6,y-u*H*.6]],col)
 }
 function tag(x,y,j,t,limit=555){
  if(!j)dot(x+20,y,19,mint);else rect(x+1,y-19,38,38,apricot,4);
  mid(x+20,y,'AB'[j],25,night,800,35,true);text(x+55,y,t,31,colours[j],690,'start',limit)
 }
 function band(x,y,w,h){rect(x,y,w,h,'#103145',12);rect(x,y,w,1.6,'#365365')}
 function trace(x,y,w,h,series,tmax,hi,lo,at,opts={}){
  const px=t=>x+w*t/tmax,py=v=>y+h-h*(v-lo)/(hi-lo),last=Math.min(tmax,at);
  if(opts.shade)rect(x,y,w*opts.shade/tmax,h,'#245470',2,.38);
  for(let r=0;r<=2;r++){
   const v=lo+(hi-lo)*r/2,yy=py(v);
   stroke([[x,yy],[x+w,yy]],v===0?'#7491a1':line,v===0?2.3:1.7);
   right(x-17,yy,+v.toFixed(3),24,muted,530,82,true)
  }
  for(let t of (opts.ticks||[0,tmax/2,tmax]))mid(px(t),y+h+37,(t*(opts.scale||1)).toFixed(opts.digits||0)+(t===tmax?' s':''),25,muted,550,129,true);
  if(opts.unit)text(x,y-37,opts.unit,25,muted,580,'start',w);
  for(let [j,dv] of series.entries()){
   let curve=[];
   for(let p=0;p<=last;p++)curve.push([px(p),py(dv[p])]);
   const col=(opts.colors||colours)[j];
   if(curve.length>1){
    if(!j&&lo>=0)area([[x,y+h],...curve,[px(last),y+h]],'url(#mist)');
    stroke(curve,col,opts.lw||6,j?'14 11':'');
   }
  }
  if(!opts.hide&&at<=tmax){
   stroke([[px(at),y],[px(at),y+h]],white,1.9,'6 6',.74);
   for(let [j,dv] of series.entries()){
    const xx=px(at),yy=py(dv[at]),col=(opts.colors||colours)[j];dot(xx,yy,12-j*2,night);dot(xx,yy,9-j*2,col)
   }
  }
  return {px,py}
 }
 function ramp(z,stops){
  const t=Math.min(1,Math.max(z,0))*(stops.length-1),m=Math.min(stops.length-2,Math.floor(t)),q=t-m;
  return 'rgb('+stops[m].map((v,j)=>Math.round(v*(1-q)+stops[m+1][j]*q)).join(',')+')'
 }
 const salt=[[99,213,238],[69,149,207],[121,123,187],[215,131,105],[255,188,94]];
 const water=[[18,59,81],[33,114,160],[52,189,201],[139,248,213]];
 const heat=[[97,199,253],[194,213,213],[255,144,104]];
 const title=hero?item.headline[l]:c?c.title[l]:item.name[l];
 const caption=c?c.caption[l]:item.brief[l];
 s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" role="img" font-family="Noto Sans KR, Malgun Gothic, Apple SD Gothic Neo, Arial, sans-serif"><title>'+enc(title)+'</title>';
 s+='<defs><linearGradient id="bg" x2=".95" y2=".75"><stop stop-color="#0e3042"/><stop offset="1" stop-color="#061a2a"/></linearGradient><linearGradient id="mist" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#59edcb" stop-opacity=".24"/><stop offset="1" stop-color="#59edcb" stop-opacity=".02"/></linearGradient><linearGradient id="river" x2="0" y2="1"><stop stop-color="#3189aa"/><stop offset="1" stop-color="#103e59"/></linearGradient></defs>';
 rect(0,0,1600,900,'url(#bg)');
 rect(61,39,8,32,mint,2);text(82,55,'K-DRUM',32,white,800,'start',165,true);
 text(268,54,item.id,27,mint,760,'start',50,true);
 text(340,54,item.cap[l],26,muted,580,'start',735);
 const rateText=rate?Number(rate.toFixed(2))+'×':L('정지','HOLD');
 right(1540,55,hero?L('가상 모의 결과','SIMULATION RESULT'):ts(time)+'    /    '+(c?rateText:L('계산 시각','MODEL TIME')),27,hero?mint:white,640,413);
 stroke([[60,97],[1540,97]],line,1.6);
 text(58,157,title,60,white,750,'start',1475);
 stroke([[60,776],[1540,776]],line,2);
 text(61,830,caption,32,'#e2eff1',560,'start',1325);
 right(1538,829,'v3.0.6.0',23,muted,560,129,true);
 if(k===1){
  for(const [j,v] of d.runs.entries()){
   const x=60+j*752,col=colours[j];band(x,226,727,507);
   tag(x+30,278,j,j?L('두 번째 홍수','Second flood'):L('첫 번째 홍수','First flood'));
   right(x+692,277,L('시작 ','Initial ')+F(v.stored[0],2)+' m³',26,muted,600,300);
   const q=hero?600:i;
   const g=v.grid[q];for(let p=0;p<100;p++)rect(x+31+(p%10)*27,341+Math.floor(p/10)*27,26.5,26.5,g[p]?ramp(g[p]/3500,water):'#b5aa90');
   text(x+31,645,L('수심','Depth')+'  /  m',23,muted,590);
   for(let p=0;p<50;p++)rect(x+71+3.3*p,679,3.6,13,ramp(p/49,water));text(x+31,684,'0',20);right(x+288,684,'3.5',21);
   metric(x+336,392,L('누적 월류량','Overtopping'),F(v.over[q],2),'m³',col,366,61);
   rect(x+336,448,352,10,'#345365',5);rect(x+336,448,352*v.over[q]/200,10,col,5);
   for(const [n,[label,amount,unit]] of [[L('회귀량','Returned'),v.back[q],'m³'],[L('저류량','Stored'),v.stored[q],'m³'],[L('하천 수위','River stage'),v.river[q],'m']].entries()){
    const y=521+n*71;text(x+336,y,label,25,muted,540,'start',155);right(x+693,y,F(amount,2)+' '+unit,30,white,690,193,true)
   }
  }
 }

 if(k===2){
  if(!hero&&i===360&&(o.storage||(c&&c.a===c.b))){
   const sc=493;
   for(let j of [0,1]){
    const v=d.runs[j],x=470,y=369+j*242,up=v.q2[i]*sc,lat=v.in3[i]*sc,out=v.q3[i]*sc,dv=(v.v3[i]-v.v3[i-1])*1000;
    tag(68,y,j,j?L('하류부터','Lower first'):L('상류부터','Upper first'),230);
    for(let u=0;u<2;u++){
     const yy=y-36+u*73;rect(x,yy-23,730,46,line,3);
     right(x-20,yy,u?L('유출','Out'):L('유입','In'),26,muted);
    }
    rect(x,y-59,up,46,sky,3);rect(x+up,y-59,lat,46,mint,3);rect(x,y+14,out,46,apricot,3);
    stroke([[x+out+4,y+17],[x+out+4,y+57],[x+up+lat,y+57],[x+up+lat,y-6]],colours[j],4);
    mid(1380,y-45,L('저류량 증가','Storage gain'),26,muted);mid(1380,y+21,'+'+Math.round(dv).toLocaleString('en-US')+' L',56,colours[j],750,290,true)
   }
   for(let [j,val]of [L('상류 유입','Upstream'),L('사면 유입','Local slope'),L('출구','Outlet')].entries()){
    rect(462+j*257,229,26,23,[sky,mint,apricot][j],5);text(503+j*257,241,val,24)
   }
  }else{
   const end=hero?1800:(c&&c.a>=460&&c.b>460||i>600?1800:600);
   const p=trace(144,312,937,353,[a.q3,b.q3],end,1,0,hero?end:i,{ticks:end===600?[0,120,240,360,480,600]:[0,360,720,1080,1440,1800],shade:360,hide:hero,unit:L('출구 유량  /  m³/s','Outlet discharge  /  m³/s')});
   stroke([[p.px(360),312],[p.px(360),665]],sky,2,'5 7');
   right(1077,275,L('강우 0–360 s　·　각 300 m³','Rain 0–360 s    /    300 m³ each'),26,sky,580,519);
   for(let j of [0,1]){
    const x=1148,y=273+242*j,v=d.runs[j],col=colours[j],idx=hero?(j?239:460):i;
    tag(x,y,j,j?L('하류부터','Downstream first'):L('상류부터','Upstream first'),327);
    text(x,y+85,F(v.q3[idx])+' m³/s',52,col,730,'start',395,true);
    if(hero){
     text(x,y+154,(j?'239 s':'460 s')+'  ·  '+L('첨두','Peak'),30,white);
     const xx=p.px(idx),yy=p.py(v.q3[idx]);
     dot(xx,yy,14,night);dot(xx,yy,10,col);
     const lx=j?191:xx+89,ly=j?yy-100:yy+7;
     stroke(j?[[xx,yy-15],[xx,ly+29]]:[[xx+14,yy],[lx-17,ly]],col,3);
     text(lx,ly,'AB'[j]+'   '+ts(idx),30,col,730)
    }else{
     for(let zone=0;zone<3;zone++){
      const v0=v['in'+(zone+1)][i],r=i>0&&i<=360&&Math.floor((i-1)/120)===(j?2-zone:zone);
      const xx=x+124*zone;
      rect(xx,y+136,113,15,line,3);rect(xx,y+136,v0/.85*113,15,col,3);
      text(xx,y+181,L(['상류','중류','하류'][zone],['Upper','Middle','Lower'][zone]),23,r?sky:muted,r?750:500,'start',105);
      if(r)for(let t=0;t<5;t++)stroke([[xx+15+t*18,y+107],[xx+8+t*18,y+122]],sky,3);
     }
    }
   }
   if(!hero)text(144,748,L('빗금은 강우 위치, 막대는 사면 유입량 (0–0.85 m³/s)','Slashes mark rainfall. Bars show local runoff (0–0.85 m³/s).'),22,muted,540,'start',1080)
  }
 }
 if(k===3){
  const v=d.series,dt=i/4,delta=(v.storage[i]-v.storage[0])*1000;
  band(61,225,1480,505);
  const boxX=563;
  rect(116,306,260,361,'#195878',8);
  for(let p=0;p<5;p++)stroke([[130+p*53,311],[130+p*53,662]],'#3682a0',2.3,'10 14');
  arrow(246,347,246,625,'#9cdcec',11,28);
  mid(247,269,L('하천','River'),29,white);
  rect(boxX,307,395,360,'#116274',7);rect(boxX+10,318,375,339,'#15495c',4);
  mid(760,270,L('범람지','Floodplain'),29);
  arrow(329,380,628,380,mint,19,41);arrow(630,584,329,584,apricot,19,41);
  mid(471,334,F(v.up[i])+' L/s',29,mint,710,184,true);
  mid(471,635,F(-v.down[i])+' L/s',29,apricot,710,184,true);
  mid(759,434,L('저류량','Storage'),27,muted,580);
  mid(759,502,F(v.storage[i],5)+' m³',39,white,750,362,true);
  const rows=[[L('누적 유입','Inflow'),v.into[i],mint],[L('누적 회귀','Return'),v.back[i],apricot],[L('저류 변화','Storage change'),delta,white]];
  for(let [j,[title,nv,co]] of rows.entries()){
   const yy=309+j*140;text(1022,yy,title,27,muted);text(1022,yy+58,(j===2?sign(nv,3):F(nv,2))+' L',52,co,750,'start',480,true)
  }
  right(1494,270,'Δt  '+ts(dt),25,muted);
  text(118,699,L('B  /  두 턱 개방　·　1,440초부터 적산','B   /   Two open sills   ·   Accumulation since 1,440 s'),22,muted,500)
 }
 if(k===4){
  for(let j of [0,1]){
   const x=61+j*750,v=d.runs[j];band(x,224,730,272);
   tag(x+28,265,j,j?L('따뜻한 지류 75%','75% warm inflow'):L('찬 지류 75%','75% cold inflow'));
   const ti=v.Tout[i],fill=ramp((ti-10)/20,heat);
   for(let u of [0,1]){
    const co=u?red:sky,cur=v['in'+(u+1)][i],yy=340+u*104;
    text(x+28,yy,(u?'30°C':'10°C')+'  '+cur+' m³/s',27,co,720,'start',197,true);
    stroke([[x+219,yy],[x+278,yy],[x+345,392]],co,10*cur)
   }
   arrow(x+344,392,x+474,392,fill,40,42);
   text(x+486,375,F(ti)+'°C',46,fill,750,'start',223,true);
   text(x+488,435,F(v.qout[i],1)+' m³/s',29,white)
  }
  trace(151,543,1335,155,[a.Tout,b.Tout],600,26,14,i,{ticks:[0,120,240,360,480,600]});
  text(81,513,'°C',21,muted)
 }
 if(k===5){
  const x=93,y=327,w=1034,h=274,md=x+w*19.5/40;
  const g=b.grid[i];text(x,246,L('A　균일 염분 15 PSU','A   Uniform salinity 15 PSU'),25,muted);
  rect(x+402,236,630,21,ramp(.5,salt),3);
  text(x,293,L('B　염분 차이로 발생한 흐름','B   Flow driven by a salinity contrast'),27,white);
  for(let p=0;p<320;p++)rect(x+p%40*w/40,y+Math.floor(p/40)*h/8,w/40+.4,h/8+.4,ramp(g[p]/300,salt));
  stroke([[md,y],[md,y+h]],night,2,'6 5');
  for(let j of [0,1]){
   const u=j?b.bottom[i]:b.top[i],yy=y+(j?7.25:.75)*h/8;
   if(Math.abs(u)>.001)arrow(md,yy,md+u*827,yy,'#071f2a',12,26);
   const ry=358+j*166;
   metric(1178,ry+35,j?L('하층 유속','Lower layer'):L('상층 유속','Upper layer'),sign(u),'m/s',j?apricot:sky,365,54)
  }
  for(let [xx,lab] of [[x,'0 m'],[md,'48.72 m'],[x+w,'100 m']])mid(xx,y+h+34,lab,24,muted,600);
  text(96,706,L('염분','Salinity')+'   /   PSU',24,muted);text(345,706,0,23);
  for(let p=0;p<96;p++)rect(382+p*7,695,7.4,22,ramp(p/95,salt));
  text(1076,706,30,23);right(1532,681,L('오른쪽이 양의 방향','Positive to the right'),25,muted,560,362);
  right(1532,721,L('연직 확대 단면','Vertical exaggeration'),24,muted,560,363);
  right(1533,248,'t = '+ts(time),30,mint)
 }

 if(k===6){
  for(let j of [0,1]){
   const x=60+j*750,v=d.runs[j],col=colours[j],tmax=700,at=Math.min(700,i);
   band(x,222,731,513);tag(x+29,264,j,j?L('짧은 지류 147초 지연','Short branch delayed 147 s'):L('동시 출발','Simultaneous start'),493);
   right(x+701,264,(hero?L('첨두 ','Peak '):'')+'m³/s',23,muted);
   const X=t=>x+212+473*t/tmax;
   for(let u of [0,1,2]){
    const d0=v[['q1','q2','qout'][u]],yy=405+u*131,hi=peak(d0),idx=d0.indexOf(hi),co=[sky,mint,apricot][u];
    const y0=v=>yy-86*v/1.8;
    text(x+28,yy-69,[L('짧은 지류','Short branch'),L('긴 지류','Long branch'),L('하류 출구','Outlet')][u],23,muted,600,'start',172);
    text(x+28,yy-24,F(hero?hi:d0[i]),38,co,750,'start',171,true);
    stroke([[X(0),yy],[X(700),yy]],line,2);
    const path=d0.slice(0,at+1).map((v,k)=>[X(k),y0(v)]);
    if(path.length>1){area([[X(0),yy],...path,[X(at),yy]],co,.095);stroke(path,co,4.6)}
    if(at>=idx){dot(X(idx),y0(hi),7,co);text(X(idx)+20,y0(hi)-14,ts(idx),23,white,620,'start',120,true)}
    if(!hero)dot(X(at),y0(d0[at]),6,white);
    if(u<2&&idx<=at)stroke([[X(idx),311],[X(idx),552]],yellow,2,'4 7')
   }
   for(let t of [0,350,700])mid(X(t),704,t+' s',22,muted);
   if(!hero)stroke([[X(at),309],[X(at),670]],white,1.8,'4 6',.75)
  }
 }
 if(k===7){
  const x=144,w=1341,h=352,y=662,px=j=>x+w*(j+.5)/240,py=v=>y-v*h/2,at=px(95);
  for(let n of [0,.5,1,1.5,2]){
   stroke([[x,py(n)],[x+w,py(n)]]);right(x-14,py(n),n.toFixed(1),24,muted)
  }
  const profile=j=>d.eta[j].map((v,t)=>[px(t),py(v/1000)]);
  const bed=d.bed.map((v,t)=>[px(t),py(v/1000)]);
  const indices=hero?[255,525]:[i];
  for(let j of indices){
   const col=j===525||(!hero&&i>=450)?apricot:mint;
   area([...profile(j),...bed.slice().reverse()],col,.13);
   stroke(profile(j),col,5,j===525&&hero?'14 9':'')
  }
  const boundary=py(d.boundary[i]);
  stroke([[px(231),boundary],[px(239)+12,boundary]],white,3,'5 5');
  area([...bed,[px(239),y+7],[px(0),y+7]],'#826950',.96);stroke(bed,'#ffce8d',4);
  stroke([[at,py(2)+8],[at,y+9]],yellow,2,'6 5');
  text(73,266,L('수위','Stage')+' / m',24,muted,580);
  mid(at,267,'x = 23.875 m',28,yellow,660);
  right(1489,267,L('하류 경계  ','Tailwater  ')+F(d.boundary[i],2)+' m',30,white,660);
  for(let j of indices){
   const Y=py(d.gauge[j]),col=j===525||(!hero&&i>=450)?apricot:mint;
   dot(at,Y,13,night);dot(at,Y,8,col);
   const ly=hero?(j===255?565:348):357;
   stroke([[at+10,Y],[at+38,Y],[at+78,ly]],col,3);
   rect(at+78,ly-31,478,60,night,6,.94);
   text(at+93,ly,ts(j*.5)+'   /   '+F(d.gauge[j])+' m',34,col,730,'start',448,true)
  }
  for(let u of [0,20,40,60])mid(x+u*w/60,701,u+' m',24,muted);
  text(145,751,L('B   /   지형 마루　·　연직 확대','B   /   Resolved crest   ·   Exaggerated vertical scale'),22,muted,550,'start',627);
  if(hero){right(1479,745,L('실선  상승기　　　 파선  하강기','Solid   Rising          Dashed   Falling'),24,muted)}
  else right(1478,745,L('마루 통과 유량　','Crest flow   ')+F(d.crest[i])+' m³/s',24,muted)
 }
 return s+'</svg>';
}
const api={record,scene};
if(typeof module==='object'&&module.exports)module.exports=api;
else root.KDFields=api;
})(globalThis);
