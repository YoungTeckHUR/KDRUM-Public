/* Browser evidence and matched, high-resolution screenshots. Never publishes. */
'use strict';
const {chromium}=require('playwright'),fs=require('node:fs'),path=require('node:path');
const out=process.env.REVIEW_DIR||'browser-artifacts/release-review';fs.mkdirSync(out,{recursive:true});
const base=(process.env.BASE_URL||'http://127.0.0.1:8000/KDRUM-Public').replace(/\/$/,'');
const live='https://youngteckhur.github.io/KDRUM-Public';
const data=require('../../docs/assets/site-content.json');
const metrics=[],captures=[],failures=[];
const pages=['home','overview','programs','research','download','community','numerical-methods','results','grid-hydrology-concepts'];
const details=['runoff','dwnet','structures','dam-operation','dam-forecast','dam-scenario','coupling','fullswe','temperature','estuary','flood-extras'];
async function ready(page,url){const r=await page.goto(url,{waitUntil:'networkidle',timeout:45000});if(r&&r.status()!==200)throw Error('HTTP '+r?.status()+' '+url);await page.evaluate(()=>document.fonts.ready);await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));}
async function check(page,label){const result=await page.evaluate(()=>({
 overflow:document.documentElement.scrollWidth>innerWidth+1,
 brokenImages:[...document.images].filter(e=>e.getClientRects().length&&e.complete&&!e.naturalWidth).map(e=>e.getAttribute('src')),
 math:document.querySelectorAll('math').length,
 untypeset:[...document.querySelectorAll('.formula')].filter(e=>!e.querySelector('math')).map(e=>e.textContent),
 timing:(()=>{const n=performance.getEntriesByType('navigation')[0];return {domContentLoadedMs:Math.round(n.domContentLoadedEventEnd),loadMs:Math.round(n.loadEventEnd),transferBytes:n.transferSize}})()
}));metrics.push({label,...result});if(result.overflow||result.brokenImages.length||result.untypeset.length)failures.push({label,...result});}
async function shot(page,version,lang,size,name){const file=`${version}-${lang}-${size}-${name}.png`;await page.screenshot({path:path.join(out,file),fullPage:true,animations:'disabled'});captures.push({version,lang,size,name,file,url:page.url(),dpr:2});}
async function run(){const browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
try{for(const version of (process.env.REVIEW_VERSIONS||'before,after').split(','))for(const lang of ['ko','en'])for(const [size,width,height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844]]){
 const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,reducedMotion:'reduce'}),page=await context.newPage();
 const jsErrors=[];page.on('pageerror',e=>jsErrors.push(e.message));
 const home=(version==='before'?live:base)+(lang==='ko'?'/ko/':'/');
 for(const id of pages){await ready(page,home+'#'+id);if(version==='after')await check(page,`${version}-${lang}-${size}-${id}`);await shot(page,version,lang,size,id);}
 for(const id of details){await ready(page,home+'#cap-'+id);const detail=page.locator('#cap-'+id+' .technical-details');if(await detail.count())await detail.evaluate(e=>e.open=true);if(version==='after')await check(page,`${version}-${lang}-${size}-${id}`);await shot(page,version,lang,size,id);}
 await ready(page,home+'#cap-dwnet');const image=page.locator('#cap-dwnet [data-enlarge]').first();
 if(await image.count()){await image.click();await page.locator('#image-viewer img').evaluate(e=>e.decode());await shot(page,version,lang,size,'image-popup');await page.keyboard.press('Escape');}
 if(version==='after'){
  await ready(page,home+'#capabilities');const menu=page.locator('.workspace-menu');if(!await menu.evaluate(e=>e.open))await menu.locator('summary').first().click();
  for(const [query,expected] of [['요지저류','runoff'],['층별','runoff'],['Mixed hydrologic','dwnet'],['fully submerged','estuary'],['Particle tracking','flood-extras']]){
   await page.locator('#feature-search').fill(query);const link=page.locator('[data-feature-link="'+expected+'"]');if(!await link.isVisible())failures.push({label:`search-${lang}-${size}`,query,expected});
  }
  await page.locator('#feature-reset').click();
  const all=await page.locator('[data-feature-link]').evaluateAll(es=>es.filter(e=>!e.hidden).map(e=>e.dataset.featureLink));if(all.length!==data.items.length)failures.push({label:'search reset',all});
  for(const tail of ['media.html?lang='+lang,'seo-kdrum.html',...(lang==='ko'?['ko/dynamic-wave-pilot.html']:['dynamic-wave-pilot.html'])]){
   await ready(page,base+'/'+tail);await check(page,`${lang}-${size}-${tail}`);await shot(page,version,lang,size,tail.replace(/[^a-z0-9]/gi,'-'));
  }
  if(jsErrors.length)failures.push({label:`console-${lang}-${size}`,jsErrors});
 }
 console.log('Captured',version,lang,size);await context.close();
}
}finally{await browser.close();fs.writeFileSync(path.join(out,'review-results.json'),JSON.stringify({generated:new Date().toISOString(),viewports:[1440,768,390],deviceScaleFactor:2,metrics,captures,failures},null,2));}
if(failures.length)throw Error(failures.length+' release-review failures; see JSON');
console.log('PASS release review:',captures.length,'high-resolution screenshots');}
run().catch(e=>{console.error(e);process.exitCode=1;});
