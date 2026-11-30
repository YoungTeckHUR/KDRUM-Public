'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto'),cp=require('node:child_process');
const {chromium}=require('playwright'),engineering=require('./engineering-figures.cjs'),originals=require('../../docs/assets/verified-result-images.json').items;
const root=path.resolve(__dirname,'../..'),out=process.env.IMAGE_REVIEW_DIR||'browser-artifacts/image-review';fs.mkdirSync(out,{recursive:true});
const base=process.env.BASE_URL||'http://127.0.0.1:8000/KDRUM-Public',before=process.env.BASELINE_URL||'http://127.0.0.1:8001/KDRUM-Public';
const views=['overview',...new Set([...Object.keys(engineering.features),...originals.flatMap(x=>x.features)])].map(x=>x==='overview'?x:'cap-'+x);
const results={content:[],originals:[],svg:[],pages:[],captures:[],performance:[]};
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function run(){
 for(const file of ['site-content.json','capability-review.json','technical-method-register.json','numerical-review.json','equations.json','equations-mathml.json','theory-current.json']){
  const rel='docs/assets/'+file,baseline=cp.execFileSync('git',['show',(process.env.BASE_REF||'c20ce95')+':'+rel],{cwd:root});
  assert.equal(fs.readFileSync(path.join(root,rel),'utf8').replaceAll('\r\n','\n'),baseline.toString('utf8').replaceAll('\r\n','\n'),file+' technical content preserved');results.content.push({file,status:'PASS'});
 }
 for(const x of originals){const bytes=fs.readFileSync(path.join(root,'docs',x.asset_path));assert.equal(hash(bytes),x.original_sha256);assert.equal(hash(bytes),x.sha256);results.originals.push({id:x.id,bytes:bytes.length,status:'PASS'});}
 const browser=await chromium.launch();
 try{
  const p=await browser.newPage({viewport:{width:1200,height:720},deviceScaleFactor:2});
  for(const type of Object.keys(engineering.titles))for(const lang of ['ko','en']){
   const url=base+'/'+engineering.directory+'/'+type+'-'+lang+'.svg';assert.equal((await p.goto(url)).status(),200);await p.evaluate(()=>document.fonts.ready);
   const errors=await p.evaluate(()=>[...document.querySelectorAll('text')].flatMap(e=>{const r=e.getBBox();return r.x<0||r.y<0||r.x+r.width>1201||r.y+r.height>721?[e.textContent]:[]}));assert.deepEqual(errors,[],type+' '+lang);
   const file=`diagram-${type}-${lang}.png`;await p.screenshot({path:path.join(out,file)});results.svg.push({type,lang,status:'PASS',file});
  }await p.close();
  for(const version of ['before','after'])for(const lang of ['ko','en'])for(const [size,width,height] of [['desktop',1440,1000],['tablet',768,1024],['mobile',390,844]]){
   const c=await browser.newContext({viewport:{width,height},deviceScaleFactor:2,reducedMotion:'reduce'}),page=await c.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   const home=(version==='after'?base:before)+(lang==='ko'?'/ko/':'/');
   await page.goto(home,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
   if(version==='after')results.performance.push({lang,size,...await page.evaluate(()=>({loadMs:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd),imageBytes:performance.getEntriesByType('resource').filter(x=>x.initiatorType==='img').reduce((s,x)=>s+x.transferSize,0),originalImagesRequestedOnHome:performance.getEntriesByType('resource').filter(x=>x.name.includes('results-20261130')).length}))});
   for(const view of views){await page.goto(home+'#'+view);await page.waitForFunction(()=>document.documentElement.dataset.siteReady==='true');await page.evaluate(()=>document.fonts.ready);
    const technical=page.locator('#'+view+' .technical-details');if(await technical.count())await technical.evaluate(e=>e.open=true);
    for(const img of await page.locator('main img:visible').all())await img.evaluate(e=>e.decode());
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'page overflow '+view);
    const file=`${version}-${lang}-${size}-${view}.png`;await page.screenshot({path:path.join(out,file),fullPage:true,animations:'disabled'});results.captures.push({version,lang,size,view,file,dpr:2});
    if(version==='after'){
     const id=view.replace(/^cap-/,'');const expected=originals.filter(x=>x.features.includes(id));assert.equal(await page.locator('#'+view+' .verified-result').count(),expected.length);
     for(const x of expected){const fig=page.locator('[data-result-id="'+x.id+'"]:visible');assert.equal(await fig.locator('img').getAttribute('src'),(lang==='ko'?'../':'')+x.asset_path);assert.ok((await fig.innerText()).includes(x[lang==='ko'?'conditionsKo':'conditionsEn']));await fig.locator('a[data-enlarge]').first().click();await page.locator('#image-viewer img').evaluate(i=>i.decode());assert.ok(await page.locator('#image-viewer').evaluate(d=>d.open));if(size==='mobile'){const popup=`popup-${lang}-${x.id}.png`;await page.screenshot({path:path.join(out,popup),fullPage:true});}await page.keyboard.press('Escape');}
     results.pages.push({lang,size,view,originals:expected.length,status:'PASS'});
    }
   }assert.deepEqual(errors,[]);await c.close();console.log('PASS image review',version,lang,size);
  }
 }finally{await browser.close();fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));}
 console.log('PASS image review:',results.captures.length,'paired page captures;',results.svg.length,'diagram renders');
}
run().catch(e=>{console.error(e);process.exitCode=1;});
