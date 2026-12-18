'use strict';
// Use the visible title itself as the zoom target. Long captions keep their explanatory copy.
function apply(html,lang){
 const label=lang==='ko'?'그림 확대':'Enlarge figure';
 return html.replace(/<figcaption>([\s\S]*?)<\/figcaption>/g,(full,inside)=>{
  const action=inside.match(/<a\b[^>]*\bdata-enlarge\b[^>]*>[^<]*<\/a>/);
  if(!action)return full;
  const body=inside.replace(action[0],'');
  const anchor=action[0].slice(0,action[0].indexOf('>')+1).replace('<a ','<a class="zoom-title" ');
  const title=body.match(/<(strong|span|p)>([^<>]{1,120})<\/\1>/);
  const linked=title?body.replace(title[0],() => '<'+title[1]+'>'+anchor+title[2]+'</a></'+title[1]+'>'):body+anchor+label+'</a>';
  return '<figcaption>'+linked+'</figcaption>';
 });
}
module.exports={apply};
