"""Render the two public thermal process schematics without publishing trial data."""
from pathlib import Path
import html

root=Path(__file__).resolve().parents[2]
out=root/'docs/assets/diagrams/thermal'
out.mkdir(parents=True,exist_ok=True)
for lang in ['ko','en']:
 ko=lang=='ko'
 L=lambda k,e:k if ko else e
 # Exact process topology rendered in SVG, keeping labels editable.
 parts=['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720" role="img"><title>'+L('토양온도와 하천수온의 연결','Linking soil and river temperature')+'</title><defs><marker id="arr" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" refX="8" refY="4" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="#168c9b"/></marker></defs><rect width="1200" height="720" rx="18" fill="#fff"/>']
 def txt(x,y,s,size=22,color='#143a53',weight=500,anchor='start'):
  parts.append(f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" font-weight="{weight}" text-anchor="{anchor}" font-family="Noto Sans KR,Malgun Gothic,Arial,sans-serif">{html.escape(s)}</text>')
 def rect(x,y,w,h,fill):parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="12" fill="{fill}"/>')
 def arrow(x1,y1,x2,y2,both=False):parts.append(f'<path d="M{x1} {y1}L{x2} {y2}" stroke="#168c9b" stroke-width="3" fill="none" marker-end="url(#arr)"'+(' marker-start="url(#arr)"' if both else '')+'/>')
 txt(56,70,L('토양에서 하천까지, 물과 함께 이동하는 열','Heat moves with water, from soil to river'),32,weight=700)
 txt(56,108,L('대기·적설·토양·하천의 열교환 연결 · 개념도','Atmosphere, snow, soil and river heat exchange · concept diagram'),20,color='#486171')
 rect(56,146,1088,76,'#eef6fb');txt(600,193,L('대기 기온','Atmospheric temperature'),27,weight=700,anchor='middle')
 rect(56,280,500,64,'#edf6fa');txt(84,322,L('적설 · 토양의 냉각·가열을 완충','Snow · insulates the soil'),23)
 for i,(a,c,k,e) in enumerate([('A','#d9e8d8','표층 반응','Upper-layer response'),('B','#d9dfc6','층간 열전도','Interlayer conduction'),('C','#e6d5b7','수분 의존 열물성','Moisture-dependent properties'),('D','#c9bfae','심부의 지연 반응','Delayed deep-layer response')]):
  y=362+i*62;rect(56,y,500,54,c);txt(82,y+36,a,25,weight=700);txt(138,y+35,L(k,e),21)
 arrow(306,230,306,274,True);txt(345,259,L('열전도','Conduction'),18)
 arrow(520,392,520,566,True)
 rect(744,340,400,210,'#edf8fa');txt(944,385,L('1D 하천수온','1D river temperature'),27,weight=700,anchor='middle')
 parts.append('<path d="M774 425 Q845 413 914 425 T1114 425 V475 Q1025 488 944 477 T774 478Z" fill="#78bfdc"/>')
 txt(944,518,L('하천 흐름을 따른 열수송','Heat transport with river flow'),21,anchor='middle')
 arrow(944,230,944,329,True);txt(980,274,L('대기 열교환','Air–water'),18);txt(980,301,L('선형 교환','heat exchange'),18)
 arrow(570,451,730,451);txt(651,399,L('물의 이동','Water flow'),20,anchor='middle');txt(651,426,L('현열 전달','Sensible heat'),20,anchor='middle')
 txt(651,488,L('융설·유출·토양수','Melt / runoff'),16,anchor='middle');txt(651,513,L('하천 유입','soil-water input'),16,anchor='middle')
 rect(56,632,1088,52,'#f3f7fa');txt(600,665,L('초기 온도 생성·저장·재사용 → 토양 4개 층·하천수온 NetCDF','Generate, save and reuse initial temperatures → four soil layers + river NetCDF'),21,anchor='middle')
 parts.append('</svg>');(out/('thermal-process-'+lang+'.svg')).write_text(''.join(parts))
