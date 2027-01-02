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
 const mint='#0078BC',apricot='#CC490B',sky='#1578BC',white='#193440',muted='#496371',line='#cadfe8',yellow='#C45308',night='#fff',red='#CF4806';
 const blue='#009FDB',orange='#F58220',ice='#EAF8FE',gold='#FEBB24';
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
  mid(x+20,y,'AB'[j],25,'#fff',800,35,true);text(x+55,y,t,31,colours[j],690,'start',limit)
 }
 function band(x,y,w,h){rect(x,y,w,h,'#F2F9FC',8);rect(x,y,w,2,'#A3D9EF')}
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
 const salt=[[103,213,244],[43,163,227],[87,133,201],[237,141,81],[255,187,64]];
 const heat=[[0,117,188],[83,98,123],[205,77,10]];
 const title=hero?item.headline[l]:c?c.title[l]:item.name[l];
 const caption=c?c.caption[l]:item.brief[l];
 s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900" role="img" font-family="Noto Sans KR, Malgun Gothic, Apple SD Gothic Neo, Arial, sans-serif"><title>'+enc(title)+'</title>';
 s+='<defs><linearGradient id="sun"><stop stop-color="#eb5207"/><stop offset="1" stop-color="#ffc32d"/></linearGradient><linearGradient id="air"><stop stop-color="#3ec6ef"/><stop offset="1" stop-color="#2589dc"/></linearGradient><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#079ee3" stop-opacity=".35"/><stop offset="1" stop-color="#5bcdfb" stop-opacity=".10"/></linearGradient><linearGradient id="stream" x2="0" y2="1"><stop stop-color="#8addfa"/><stop offset="1" stop-color="#d7f6ff"/></linearGradient></defs>';
 rect(0,0,1600,900,'#fff');
 text(60,55,'K-DRUM',32,'#164368',800,'start',169,true);
 text(238,55,item.id,28,apricot,750,'start',45,true);
 text(308,55,item.cap[l],26,muted,620,'start',692);
 const rateText=rate?Number(rate.toFixed(2))+'×':L('정지','HOLD');
 right(1540,55,hero?(k===7?'t = '+ts(time):L('가상 모의 결과','SIMULATION RESULT')):ts(time)+'    /    '+(c?rateText:L('계산 시각','MODEL TIME')),27,mint,670,416);
 stroke([[60,98],[1540,98]],line,2);
 text(58,158,title,57,white,740,'start',1472);
 stroke([[60,777],[1540,777]],line,2);
 rect(60,775,130,6,'url(#sun)',2);
 text(62,831,caption,30,white,550,'start',1305);
 right(1537,832,'v3.0.6.0',23,muted,570,130,true);
 if(k===1){
  for(let [j,v] of d.runs.entries()){
   const x=60+755*j,ix=i,co=colours[j];tag(x+7,245,j,j?L('두 번째 홍수','Second flood'):L('첫 번째 홍수','First flood'),330);
   right(x+706,246,L('초기 ','Start ')+F(v.stored[0],2)+' m³',26,muted,570,270);
   const u=x+50,H=538,W=478,y=h=>H-h*61,bank=u+W;
   rect(u,304,650,H-304,'#f4fbff');
   for(let val of [0,1,2,3]){
    stroke([[u,y(val)],[u+650,y(val)]],val===1?'#d9b369':line,1.8,val===1?'6 6':'');
    right(u-12,y(val),val,21,muted);
   }
   text(u,286,L('범람지 단면 / m','Floodplain section / m'),23,muted,570);
   right(u+647,286,L('하천 / m','River / m'),23,muted);
   const lineY=v.section[ix],pts1=lineY.map((z,p)=>[u+(p+.5)*W/10,y(z)]);
   if(v.stored[ix]>.00001){
    area([[u,H],[u,y(lineY[0])],...pts1,[bank,y(lineY.at(-1))],[bank,H]],'url(#stream)');
    stroke(pts1,mint,4.6);
    for(let p of pts1)dot(...p,6,mint);
    stroke([[u,y(v.stored[ix]/100)],[bank,y(v.stored[ix]/100)]],apricot,3.5,'12 7');
   }
   const h1=y(v.river[ix]);
   rect(bank+20,h1,152,H-h1,'url(#stream)');stroke([[bank+20,h1],[bank+172,h1]],mint,4);
   rect(u,H,650,9,'#a89576');rect(bank,y(1),20,61,'#967a53');
   right(bank+168,h1-25,F(v.river[ix],2)+' m',24,white,680);
   mid(bank+9,569,L('1 m 턱','1 m sill'),22,'#885a20',650);
   text(u,569,'x = 0',21,muted);mid(u+W/2,569,'5 m',21,muted);
   if(ix>0){
    const flux=(v.over[ix]-v.over[ix-1]-v.back[ix]+v.back[ix-1])/4;
    if(Math.abs(flux)>.005){
     const dir=flux>0?-1:1;
     arrow(bank+8-dir*43,356,bank+8+dir*43,356,apricot,7,21);
     mid(bank,324,flux>0?L('월류','Spill'):L('회귀','Return'),23,apricot,740);
    }
   }
   const data=[[L('월류','Overtopping'),v.over],[L('회귀','Return'),v.back],[L('저류','Stored'),v.stored]];
   for(let [ii,[name,arr]]of data.entries()){
    const xx=x+10+ii*236;
    text(xx,625,name+'   /   m³',23,muted);text(xx,676,F(arr[ix],2),48,ii===2?co:white,750,'start',217,true)
   }
   text(x+10,732,L('100칸 수위  ','100 cells   ')+F(v.lo[ix],4)+' – '+F(v.hi[ix],4)+' m',25,white,650,'start',418);
   right(x+700,732,L('평균 ','Mean ')+F(v.stored[ix]/100)+' m',24,apricot,650,248)
  }
  stroke([[790,229],[790,742]],line,2);
 }

 if(k===2||k===6){
  const rain=k===2,vol=rain?300:360,flow=rain?'q3':'qout',tsum=hero?1800:i;
  const labels=rain?[L('상류부터','Upstream first'),L('하류부터','Downstream first')]:[L('동시 방류','Same start'),L('147초 지연','147 s delay')];
  const rateEnd=rain?600:700,hi=rain?1:2;
  if((o.storage||c&&c.a===360&&c.b===360)&&i===360&&rain){
   for(let j of [0,1]){
    const v=d.runs[j],x=391,y=328+j*140,sc=538,up=v.q2[i]*sc,lat=v.in3[i]*sc,out=v.q3[i]*sc,dv=(v.v3[i]-v.v3[i-1])*1000;
    tag(66,y,j,labels[j],215);
    rect(x,y-39,800,32,ice,4);rect(x,y+8,800,32,ice,4);
    rect(x,y-39,up,32,mint,3);rect(x+up,y-39,lat,32,'#52c4f0',3);rect(x,y+8,out,32,orange,3);
    right(x-18,y-24,L('유입','In'),24,muted);right(x-18,y+26,L('유출','Out'),24,muted);
    right(1535,y-18,'+'+Math.round(dv).toLocaleString('en-US')+' L',53,colours[j],745,280,true);
    right(1535,y+35,L('1초 저류 증가','1 s storage gain'),24,muted)
   }
   for(let [j,val] of [L('상류 유입','Upstream'),L('사면 유입','Slope'),L('출구','Outlet')].entries()){
    rect(390+j*240,222,25,23,[mint,'#52c4f0',orange][j],4);text(431+j*240,233,val,24)
   }
  }else if(!rain&&!hero&&tsum<=335){
    for(let j of [0,1]){
     const x=152+j*760,v=d.runs[j];
     tag(x-50,240,j,labels[j],305);
     right(x+580,240,'m³/s',24,muted);
     const curves=trace(x,302,583,184,[v.q1,v.q2],400,1.6,0,tsum,{ticks:[0,100,200,300,400],lw:4.6,colors:[colours[j],colours[j]]});
     for(let [who,flow] of [v.q1,v.q2].entries()){
      const pk=peak(flow),at=flow.indexOf(pk);
      if(at>tsum)continue;
      text(curves.px(at)-(j&&who?60:18),curves.py(pk)-(who?10:25),(who?L('긴 지류 ','Long '):L('짧은 지류 ','Short '))+ts(at),23,colours[j],700,'end',222);
      dot(curves.px(at),curves.py(pk),6,colours[j]);
     }
     text(x,554,L('실선  짧은 지류      파선  긴 지류','Solid   Short branch      Dashed   Long branch'),20,muted,570,'start',570);
    }
  }else{
   for(let j of [0,1]){
    const x=j?944:139,w=j?562:629,y=292,h=199;
    const end=j?1800:rateEnd,measure=j?'totalOut':flow;
    const vals=[a[measure],b[measure]],max=j?vol:hi;
    const sc=trace(x,y,w,h,vals,end,max,0,Math.min(end,tsum),{ticks:j?[0,600,1200,1800]:rain?[0,120,240,360,480,600]:[0,175,350,525,700],hide:hero||tsum>end,lw:4.8});
    text(x,235,j?L('누적 유출량','Cumulative outflow'):L('출구 유량','Outlet discharge'),31,white,690,'start',356);
    right(x+w,235,j?L('30분 전체  ·  m³','30 min  ·  m³'):L('첨두 구간  ·  m³/s','Peak window  ·  m³/s'),23,muted,600,257);
    if(!j){
     if(rain){
      stroke([[sc.px(360),y],[sc.px(360),y+h]],'#849ba7',2,'5 6');
      for(let u=0;u<3;u++){
       rect(sc.px(120*u),y-16,sc.px(120)-sc.px(0)-2,9,['#bce9fb','#6ec9f2','#12a5e4'][u])
      }
     }
     for(let [idx,arr]of vals.entries()){
       const pk=peak(arr),at=arr.indexOf(pk),x0=sc.px(at),y0=sc.py(pk),co=colours[idx];
       if(at>tsum)continue;
       dot(x0,y0,10,'#fff');dot(x0,y0,7,co);
       const dx=rain?(idx?-24:-121):(idx?22:-22);
       const dxY=rain?(idx?-44:35):(idx?-26:-34);
       text(x0+dx,y0+dxY,'AB'[idx]+'  '+ts(at),24,co,780,dx<0?'end':'start',142)
     }
    }
   }
  }
  stroke([[61,568],[1539,568]],line,2);
  const xs=[58,525,790,1030,1280,1536];
  for(let [j,lbl] of [L('강우 순서','Rain sequence'),hero?L('첨두 m³/s','Peak m³/s'):L('현재 m³/s','Flow m³/s'),L('총유입 m³','Input m³'),L('누적 유출 m³','Outflow m³'),L('남은 물 m³','Stored m³')].entries()){
    if(!j)text(xs[0]+13,603,rain?lbl:L('지류 첨두 도달 시각','Branch peaks at junction'),24,muted,590);
    else right(xs[j+1],603,lbl,24,muted,600,211)
  }
  for(const [j,v]of d.runs.entries()){
   const y=660+j*70;rect(60,y-30,1481,60,j?'#fff6e9':'#edf9fe',4);
   const name=rain?j?L('하류 → 중류 → 상류','Lower → Middle → Upper'):L('상류 → 중류 → 하류','Upper → Middle → Lower'):j?L('시차  335 · 335 s','Delayed  335 · 335 s'):L('동시  188 · 335 s','Together  188 · 335 s');
   if(rain&&tsum>0&&tsum<=360&&!o.storage&&!(c&&c.a===360&&c.b===360)){
     tag(72,y,j,'');
     let active=Math.floor((tsum-1)/120);
     for(let h=0;h<3;h++){
      const id=j?2-h:h,x=126+h*161;
      if(h===active)rect(x-7,y-23,132,46,colours[j],6);
      mid(x+58,y,L(['상류','중류','하류'][id],['Upper','Middle','Lower'][id]),26,h===active?'#fff':colours[j],710,125);
      if(h<2)mid(x+139,y,'→',23,muted)
     }
    }else tag(72,y,j,name,465);
   [F(hero?peak(v[flow]):v[flow][tsum]),F(v.totalIn[tsum],2),F(v.totalOut[tsum],2),F(v.remaining[tsum],2)].forEach((z,u)=>right(xs[u+2]-8,y,z,u===0||u===2?39:32,u===0||u===2?colours[j]:white,720,218,true))
  }
 }
 if(k===3){
  const v=d.series,dt=i/4,delta=(v.storage[i]-v.storage[0])*1000;
  band(61,225,1480,505);
  const boxX=563;
  rect(116,306,260,361,'#c2e8fa',8);
  for(let p=0;p<5;p++)stroke([[130+p*53,311],[130+p*53,662]],'#8fc8e4',2.3,'10 14');
  arrow(246,347,246,625,'#218ecf',11,28);
  mid(247,269,L('하천','River'),29,white);
  rect(boxX,307,395,360,'#71b9e3',7);rect(boxX+10,318,375,339,'#DDF2FC',4);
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

 if(k===7){
  const full=!!o.full,x=126,w=918,y=597,h=316,lo=full?0:14,hi=full?60:26,ix=full?0:56,ex=full?240:104;
  const px=t=>x+(t-lo)*w/(hi-lo),py=z=>y-z*h/2,centre=px(20),gx=px(19.875);
  for(let z of [0,.5,1,1.5,2]){stroke([[x,py(z)],[x+w,py(z)]]);right(x-14,py(z),F(z,1),22,muted)}
  const path=arr=>arr.slice(ix,ex).map((v,p)=>[px((p+ix+.5)*.25),py(v/1000)]);
  const bed=path(d.bed),surface=path(d.eta[i]);
  area([...surface,...bed.slice().reverse()],'url(#stream)');stroke(surface,mint,5);
  area([...bed,[px(hi)-3,y+6],[px(lo)+3,y+6]],'#d7cbb4');stroke(bed,'#9d8152',3);
  text(x,233,L('수면 표고 / m','Water level / m'),27,white,650);
  right(x+w,233,full?L('전체 종단 · 연직 확대','Full reach · Vertical exaggeration'):L('마루 확대 · 연직 확대','Crest detail · Vertical exaggeration'),25,muted,600,465);
  const roof=py(.8),top=py(.8+d.hcrest[i]);
  if(!full){
   mid(centre,roof+58,L('마루 표고','Crest level'),23,'#614f32',610);
   mid(centre,roof+97,'0.80 m',33,'#594b2e',750);
   stroke([[gx,top],[gx,roof]],apricot,4);dot(gx,top,6,apricot);dot(gx,roof,6,apricot);
   rect(gx-150,(roof+top)/2-20,137,40,'#fff',6,.96);
   mid(gx-81,(roof+top)/2,F(d.hcrest[i])+' m',26,apricot,750,127,true);
   const xx=px(15.875);
   dot(xx,py(d.up[i]),6,mint);mid(xx,py(d.up[i])-30,F(d.up[i])+' m',25,mint,690,181);
   arrow(px(14.5),py(.6),px(16.12),py(.6),mint,6,17);
   mid(px(15.33),py(.375),L('유입','Inflow')+' 2 m³/s',20,white,660,187);
   dot(px(23.875),py(d.gauge[i]),7,mint);
  }
  for(let t of full?[0,10,20,30,40,50,60]:[14,16,18,20,22,24,26])mid(px(t),636,t+' m',22,muted);
  stroke([[1087,228],[1087,635]],line,2);
  for(const [u,[name,z,unit]]of [[L('월류유량','Crest discharge'),d.crest[i],'m³/s'],[L('마루 위 수심','Depth over crest'),d.hcrest[i],'m'],[L('하류 경계수위','Tailwater level'),d.boundary[i],'m']].entries()){
   const yy=246+u*132;
   text(1142,yy,name,27,muted,600);
   text(1142,yy+59,(z==null?'—':F(z,u===2?2:3))+' '+unit,52,[mint,apricot,white][u],760,'start',397,true)
  }
  text(1141,631,'Fr  '+F(d.fr[i])+'    /    x = 19.875 m',24,muted,600,'start',407);
  for(let [u,q] of [d.crest,d.boundary].entries()){
    const xx=62+u*760,x0=xx+186,X=j=>x0+540*j/720,Y=v=>738-65*v/[3.3,1.6][u];
    text(xx,694,u?L('경계수위','Tailwater'):L('마루 유량','Crest flow'),23,colours[u],650);
    text(xx,727,u?'m':'m³/s',22,muted);
    stroke([[x0,738],[X(720),738]]);
    stroke(q.map((v,j)=>[X(j),Y(v)]).slice(u?0:1),colours[u],2.2);
    stroke([[X(i),669],[X(i),738]],white,2,'3 4');if(q[i]!=null)dot(X(i),Y(q[i]),6,colours[u]);
    for(let j of [0,360,720])mid(X(j),757,ts(j/2),18,muted)
  }
 }
 return s+'</svg>';
}
const api={record,scene};if(typeof module==='object'&&module.exports)module.exports=api;else root.KDFields=api;
})(globalThis);
