'use strict';
const fs=require('node:fs'),path=require('node:path');
const formulas=require('../../docs/assets/equations-mathml.json');
const decode=s=>s.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const norm=s=>decode(s).replace(/\s+/g,'');
const map=new Map(Object.entries(formulas).map(([k,v])=>[norm(k),v]));
function typeset(html){return html.replace(/(<div class="formula"[^>]*>)([\s\S]*?)(<\/div>)/g,(_,open,body,close)=>{
 if(body.includes('<math'))return open+body+close;
 const math=map.get(norm(body));if(!math)throw Error('Unreviewed formula: '+decode(body));
 // Give the scroll region a keyboard focus; the MathML itself supplies semantics.
 return open.replace('role="math"','role="region" tabindex="0"')+math+close;
});}
function build(){for(const file of ['index.html','ko/index.html','media.html','seo-kdrum.html','dynamic-wave-pilot.html','ko/dynamic-wave-pilot.html']){
 const p=path.resolve(__dirname,'../../docs',file);fs.writeFileSync(p,typeset(fs.readFileSync(p,'utf8')));
}}
module.exports={typeset,build};
if(require.main===module)build();
