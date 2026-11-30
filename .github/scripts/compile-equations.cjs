/* Optional authoring step. Website build consumes checked-in MathML without packages. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),katex=require('katex');
const root=path.resolve(__dirname,'../../docs/assets');
const {formulas}=JSON.parse(fs.readFileSync(path.join(root,'equations.json'),'utf8'));
const rendered={};
for(const [text,tex] of Object.entries(formulas)){
 const markup=katex.renderToString(tex,{output:'mathml',displayMode:true,throwOnError:true,strict:'error',trust:false});
 rendered[text]=markup.slice(markup.indexOf('<math'),markup.lastIndexOf('</math>')+7);
}
fs.writeFileSync(path.join(root,'equations-mathml.json'),JSON.stringify(rendered,null,2)+'\n');
console.log('Compiled',Object.keys(rendered).length,'reviewed mathematical expressions');
