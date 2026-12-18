/* Conceptual soil and river heat transfer. */
'use strict';
const dir='assets/diagrams/thermal/';
const captions={ko:'대기·적설·A/B/C/D 토양층·1D 하천을 연결하는 열전도와 물의 현열수송 개념입니다.',en:'Conduction and water-borne sensible heat connect atmosphere, snow, A/B/C/D soil layers and a 1D river.'};
function asset(lang,pre=''){return {src:pre+dir+'thermal-process-'+lang+'.svg',width:1200,height:720,caption:captions[lang],shared:false};}
module.exports={asset};
