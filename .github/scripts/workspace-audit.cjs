/* Current navigation contract: short home, one selected feature, complete static fallback.
   Replaces grid-layout assertions; preserves content, keyboard, media and link guarantees. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const data=require('../../docs/assets/site-content.json'),guidance=require('./capability-guidance.cjs'),layout=require('./navigation-layout.cjs');
const base=(process.env.BASE_URL||'http://127.0.0.1:8000').replace(/\/$/,'');
const home=lang=>base+(lang==='ko'?'/ko/':'/')+(base.startsWith('file:')?'index.html':'');
// A visible element can still be far below the viewport. Browser-native lazy
// loading can defer its request forever if the audit never scrolls that far.
async function decodeVisible(page,label){
 const count=await page.locator('main img:visible').evaluateAll(async images=>{
  await Promise.all(images.map(async image=>{
   image.loading='eager';
   let timer;
   try{
    await Promise.race([image.decode(),new Promise((_,reject)=>{
     timer=setTimeout(()=>reject(new Error('Image decode timeout')),20000);
    })]);
    if(!image.naturalWidth||!image.naturalHeight)throw new Error('Empty image');
   }catch(e){throw new Error(image.src+' — '+e.message);}
   finally{clearTimeout(timer);}
  }));
  return images.length;
 });
 console.log('Decoded',count,'visible images',label);
}
async function bounds(page,label){
 const errors=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,clipped:[...document.querySelectorAll('h1,h2,h3,h4,p,li,figcaption')].filter(e=>e.getClientRects().length&&getComputedStyle(e).display!=='none'&&e.scrollWidth>e.clientWidth+2).map(e=>e.textContent.slice(0,80))}));
 assert.equal(errors.overflow,false,label+' page overflow');assert.deepEqual(errors.clipped,[],label+' clipped text');
}
async function ready(page,url){await page.goto(url);await page.waitForFunction(()=>document.documentElement.dataset.siteReady==='true');await page.evaluate(()=>document.fonts.ready);}
async function diagramScale(page){
 const image=page.locator('#programs .figure img');await image.evaluate(img=>img.decode());
 const sizes=await image.evaluate(img=>({diagramLabel:23*img.getBoundingClientRect().width/img.naturalWidth,cardLabel:parseFloat(getComputedStyle(document.querySelector('#programs .program h3')).fontSize)}));
 assert.ok(sizes.diagramLabel<=sizes.cardLabel*1.1,'Program diagram labels must stay proportional to program card titles');
}
async function menuOpen(page){const menu=page.locator('.workspace-menu');if(!await menu.evaluate(el=>el.open))await menu.locator(':scope>summary').click();}
async function choose(page,item){await menuOpen(page);const group=page.locator('.feature-group[data-group="'+item.g+'"]');if(!await group.evaluate(el=>el.open))await group.locator(':scope>summary').click();await group.locator('[data-feature-link="'+item.id+'"]').click();await page.waitForFunction(id=>!document.getElementById('cap-'+id).hidden,item.id);}
async function zoom(page,link){await link.click();assert.ok(await page.locator('#image-viewer').evaluate(d=>d.open));await page.locator('#image-viewer img').evaluate(img=>img.decode());const slider=page.locator('#image-viewer input');await slider.fill('2');await slider.dispatchEvent('input');assert.equal(await page.locator('#image-viewer img').evaluate(el=>el.style.width),'200%');await page.keyboard.press('Escape');assert.ok(await link.evaluate(el=>el===document.activeElement),'image focus restoration');}
async function contrast(page){
 const results=await page.evaluate(()=>{
  const rgb=s=>s.match(/[\d.]+/g).map(Number),lum=a=>a.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  return ['.workspace-nav a[aria-current]','.hero .support','.button.primary','.site-footer p','.site-footer a','.feature-answer p','.capability:not([hidden]) .badge','.workspace-menu summary'].map(selector=>{
   const e=document.querySelector(selector);if(!e||!e.getClientRects().length)return null;let p=e,bg=[255,255,255];while(p){const c=rgb(getComputedStyle(p).backgroundColor);if(c.length===3||c[3]===1){bg=c;break;}p=p.parentElement;}const a=lum(rgb(getComputedStyle(e).color)),b=lum(bg);return {selector,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
  }).filter(Boolean);
 });for(const r of results)assert.ok(r.ratio>=4.5,r.selector+' contrast '+r.ratio);return results;
}
async function inspectFeature(page,item,lang,width){
 const suffix=lang==='ko'?'Ko':'En',card=page.locator('#cap-'+item.id),guide=guidance.get(item.id,lang),pic=layout.asset(item,lang);
 assert.equal(await page.locator('.capability:visible').count(),1);
 assert.equal(await card.getAttribute('data-status'),item.s);assert.equal(await card.locator('h3').innerText(),item[lang]);
 assert.equal(await card.locator(':scope>summary p').innerText(),require('./feature-use-cases.cjs').get(item.id,lang));assert.equal(await card.locator('.feature-answer p').innerText(),guide.goal);
 assert.equal(await card.locator('.feature-reference').count(),pic?1:0);
 assert.equal(await card.locator('.technical-details .figure-reading').count(),0);
 // Warm-up and flood extras keep their detailed image inside this disclosure.
 // Reveal it before decoding so native lazy loading can actually start.
 const technical=card.locator('.technical-details');assert.equal(await technical.evaluate(e=>e.open),false);await technical.locator(':scope>summary').click();
 if(pic){const caption=card.locator('.feature-reference figcaption > p');assert.equal(await caption.count(),1);assert.ok((await caption.textContent()).trim());const img=card.locator('.feature-reference img');
  await img.scrollIntoViewIfNeeded({timeout:10000});
  await img.evaluate(async i=>{
   i.loading='eager';
   let timer;
   try {await Promise.race([i.decode(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Image timeout: '+i.src)),15000)})]);}
   finally{clearTimeout(timer);}
  });
  assert.deepEqual(await img.evaluate(i=>[i.naturalWidth,i.naturalHeight]),[pic.width,pic.height]);assert.ok((await img.getAttribute('src')).endsWith(pic.src));if(pic.reviewed)assert.equal(await img.getAttribute('alt'),pic.alt);else assert.ok((await img.getAttribute('alt')).startsWith(require('./engineering-figures.cjs').asset(item,lang)?.caption||require('./feature-specific-figures.cjs').get(item.id,lang)?.caption||guide.figure));await zoom(page,card.locator('.feature-reference-image'));}
 else { assert.ok(item.id==='wq'||require('./feature-reference-images.cjs').linkedConcepts[item.id],item.id+' has explicit reference links'); }
 assert.equal(await card.locator('.detail-overview').innerText(),item['detail'+suffix]);const current=require('./current-content.cjs'),reviewed=current.review.items[item.id],status=card.locator('.detail-status.lifecycle-status');
 assert.equal(await status.getAttribute('data-review-date'),current.review.revision,item.id+' review date');
 assert.deepEqual(await status.locator('dt').allTextContents(),lang==='ko'?['현재 구현','적용 시 확인','공식 배포']:['Current implementation','Application check','Official distribution'],item.id+' lifecycle axes');
 assert.equal(await status.locator('dd').nth(0).innerText(),current.label(reviewed.status,lang),item.id+' implementation label');
 assert.equal(await status.locator('dd').nth(1).innerText(),reviewed[lang].check,item.id+' application conditions');
 assert.ok((await status.locator('dd').nth(2).innerText()).includes('MyWater'),item.id+' official distribution');
 assert.equal(await status.locator('dd').nth(2).locator('a').getAttribute('href'),'#download',item.id+' distribution link');
 assert.equal(await card.locator('.interpretation-check p').innerText(),guide.check);
 assert.deepEqual(await card.locator('ol li').allTextContents(),item['steps'+suffix].map((s,i)=>(lang==='ko'?['입력·상태','처리·계산','결과·활용']:['Input / state','Processing','Output / use'])[i]+' — '+s));
 assert.deepEqual(await card.locator('.related-capabilities a').evaluateAll(els=>els.map(e=>e.getAttribute('href'))),guide.related.map(id=>'#cap-'+id));
 for(const a of await technical.locator('[data-enlarge]:not(.feature-reference-image)').all())await zoom(page,a);
 await bounds(page,lang+' '+width+' '+item.id);await technical.locator(':scope>summary').click();
}
async function navigation(page,lang,width){
 await page.locator('.hero .button.primary').click();await page.locator('#overview').waitFor({state:'visible'});assert.equal(await page.locator('.start-guide a').count(),4);assert.equal(await page.locator('[data-feature-link][aria-current]').count(),0);
 assert.ok(await page.locator('.workspace-menu').evaluate(e=>e.getBoundingClientRect().top>=document.querySelector('.site-header').getBoundingClientRect().bottom),'Contents clear the sticky header');
 await page.locator('.overview-depth>summary').click();assert.ok(await page.locator('.overview-depth .feature-reading').isVisible());await page.locator('.overview-depth>summary').click();
 await page.locator('.start-guide a[href="#cap-rain-spatial"]').click();await page.locator('#cap-rain-spatial').waitFor({state:'visible'});assert.ok((await page.locator('.model-location').innerText()).includes(lang==='ko'?'강우':'Rainfall'));
 await page.locator('.model-next a[href="#results"]').click();await page.locator('#results').waitFor({state:'visible'});assert.equal(await page.locator('[data-feature-link][aria-current]').count(),0);
 assert.ok(await page.locator('.model-next a[href="#results"]').isHidden());
 await page.locator('.model-next [data-from-results]').waitFor({state:'visible'});
 await page.locator('.model-next a[href="#download"]').click();await page.locator('#download').waitFor({state:'visible'});
 await page.locator('.workspace-nav [data-page-link="capabilities"]').click();await page.locator('#overview').waitFor({state:'visible'});await choose(page,data.items.find(i=>i.id==='ga'));assert.equal(await page.locator('.capability:visible').count(),1);
 await menuOpen(page);const search=page.locator('#feature-search');await search.fill('zz-no-matching-feature');assert.ok(await page.locator('#no-results').isVisible());assert.equal(await page.locator('[data-feature-link]:visible').count(),0);assert.equal(await page.locator('.capability:visible').count(),1);
 await search.fill('NetCDF');assert.ok(await page.locator('[data-feature-link="netcdf"]').isVisible());await page.locator('[data-feature-link="netcdf"]').click();await page.locator('#cap-netcdf').waitFor({state:'visible'});assert.ok(page.url().endsWith('#cap-netcdf'));assert.equal(await search.inputValue(),'');
 if(width<680)assert.equal(await page.locator('.workspace-menu').evaluate(e=>e.open),false);
 await menuOpen(page);await search.fill('강우');assert.ok(await page.locator('[data-feature-link="rain-spatial"]').isVisible());await page.locator('#feature-reset').click();assert.equal(await search.inputValue(),'');assert.ok(await search.evaluate(e=>e===document.activeElement));
 await search.fill('estuary');
 await search.press('Enter');
 await page.locator('#cap-estuary').waitFor({state:'visible',timeout:5000});
 const estuary=page.locator('#cap-estuary');
 await estuary.locator('.technical-details>summary').click();
 const theoryLink=estuary.locator('.numerical-link');
 assert.equal(await theoryLink.getAttribute('href'),'#numerical-estuary');
 await theoryLink.click();
 await page.locator('#numerical-estuary[open]').waitFor({state:'visible'});
 await choose(page,data.items.find(i=>i.id==='ga'));await page.locator('#cap-ga .related-capabilities a[href="#cap-runoff"]').click();await page.locator('#cap-runoff').waitFor({state:'visible'});assert.ok(page.url().endsWith('#cap-runoff'));await page.goBack();await page.locator('#cap-ga').waitFor({state:'visible'});assert.ok(page.url().endsWith('#cap-ga'));assert.ok(await page.locator('#cap-ga').isVisible());
 if(width>=680){
  await page.locator('#cap-ga .technical-details>summary').click();
  await page.locator('#feature-search').fill(lang==='ko'?'유량':'flow');
  const independent=await page.evaluate(()=>{
   const detail=document.querySelector('.model-content'),menu=document.querySelector('.workspace-menu');
   const top=menu.scrollTop;
   detail.scrollTop=200;
   const detailTop=detail.scrollTop;
   if(!detailTop || menu.scrollTop!==top)return false;
   menu.scrollTop=200;
   return menu.scrollTop>0 && detail.scrollTop===detailTop;
  });
  assert.ok(independent,'Both panes scroll independently');
  await page.locator('#feature-search').fill('');
  await page.locator('#cap-ga .technical-details>summary').click();
 }
 const language=page.locator('.language a[lang="'+(lang==='ko'?'en':'ko')+'"]');assert.ok((await language.getAttribute('href')).endsWith('#cap-ga'));await language.click();
 await page.waitForFunction(expected=>document.documentElement.lang===expected&&document.documentElement.dataset.siteReady==='true',lang==='ko'?'en':'ko');
 await page.locator('#cap-ga').waitFor({state:'visible'});
 assert.equal(await page.locator('html').getAttribute('lang'),lang==='ko'?'en':'ko');assert.ok(await page.locator('#cap-ga').isVisible());await ready(page,home(lang)+'#cap-ga');
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{window.copiedFeature=value;}}}));await page.locator('#cap-ga .feature-share').click();assert.ok((await page.evaluate(()=>window.copiedFeature)).endsWith('#cap-ga'));
 await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('Denied');}}}));await page.locator('#cap-ga .feature-share').click();assert.equal(await page.locator('#cap-ga .feature-share-status').innerText(),lang==='ko'?'주소창의 링크를 복사해 주세요.':'Copy the link from the address bar.');
 await page.locator('#cap-ga .technical-details>summary').focus();await page.keyboard.press('Enter');assert.ok(await page.locator('#cap-ga .technical-details').evaluate(e=>e.open));await page.keyboard.press('Enter');
 await zoom(page,page.locator('#cap-ga .feature-reference-image'));
 for(const id of ['programs','research','download','community','home']){await page.locator('.workspace-nav [data-page-link="'+id+'"]').click();await page.locator('[data-workspace-page="'+id+'"]').waitFor({state:'visible'});assert.equal(await page.locator('[data-workspace-page]:visible').count(),1);assert.ok(await page.locator('[data-workspace-page="'+id+'"]').isVisible());if(id==='community'){assert.ok(await page.locator('#community .community-notice').isVisible());assert.equal(await page.locator('#community form').count(),0);assert.equal(await page.locator('#community .community-forum-link').getAttribute('href'),'https://github.com/YoungTeckHUR/KDRUM-Public/discussions');assert.equal(await page.locator('#community .community-forum-link').getAttribute('rel'),'noopener noreferrer');}await bounds(page,lang+' '+width+' '+id);}

 await ready(page,home(lang)+'#programs');
 await page.locator('#programs .training-link').click();
 const training=page.locator('#download .training-note');
 const month=lang==='ko'?'2027년 1월 공개 예정':'Planned for January 2027';
 assert.ok((await page.locator('#programs .training-link').textContent()).includes(month));
 assert.ok((await training.locator('.training-label').textContent()).includes(month));
 assert.ok((await training.locator('.release-plan').textContent()).includes('K-DRUM Studio'));
 assert.ok((await training.locator('details').textContent()).includes(lang==='ko'?'한 사례씩':'one at a time'));
 await training.waitFor({state:'visible'});
 assert.ok((await training.innerText()).includes(lang==='ko'?'실자료 기반 가상 시험유역':'A synthetic basin based on real data'));
 assert.ok((await training.locator('.training-use').innerText()).includes(lang==='ko'?'공식 관측값':'official observations'));
 assert.equal(await training.locator('a[download]').count(),0);
 await training.locator('summary').focus();
 await page.keyboard.press('Enter');
 assert.equal(await training.locator('li:visible').count(),4);
 await bounds(page,'training data '+lang+' '+width);
 await page.keyboard.press('Enter');
 assert.equal(await training.locator('li:visible').count(),0);
 await ready(page,home(lang)+'#research');
 assert.ok(await page.locator('#research').isVisible());
 assert.equal(await page.locator('.practice-note').count(),47);
 assert.equal(await page.locator('#cap-parallel .method-clip video').count(),1);
 assert.equal(await page.locator('.application-case,.br,[data-result-id],script[src*="basin-results"]').count(),0);
 assert.equal(await page.locator('#research .research-list li a').count(),6);
 const timing=page.locator('#run-time');
 assert.match(await timing.innerText(),/125[.]06/);
 assert.doesNotMatch(await page.locator('main').textContent(),/남강|낙동|섬진|Seomjin|Namgang|Nakdong/i);
 await timing.locator('summary').click();
 assert.ok((await timing.innerText()).includes('OpenMP'));
 await bounds(page,'run time and publications');
 await ready(page,home(lang)+'#cap-ga');
 await zoom(page,page.locator('#cap-ga figcaption .zoom-title').first());
 await ready(page,home(lang));
 await page.locator('.hero .actions a[href="flow.html"]').click();
 await page.locator('#cell').waitFor();
 assert.equal(await page.locator('article section').count(),7);
 for(const [group,n] of [['reach',2],['flood',3],['trace',5],['start',5]]){
  for(let i=0;i<n;i++){
   const id=lang+group+i;
   await page.locator('label[for="'+id+'"]').click();
   assert.ok(await page.locator('#'+id).isChecked());
   assert.ok(await page.locator('.p'+id).isVisible());
   await page.locator('.p'+id+' button.zoom img').first().evaluate(el=>{el.loading='eager';return el.decode()});
   await bounds(page,'concept '+id);
  }
 }
 // The language switch must be usable without scrolling away from the current illustration.
 await page.locator('.jump a[href="#exchange"]').click();
 await page.locator('label[for="'+lang+'flood1"]').click();
 const peer=lang==='ko'?'en':'ko';
 for(const other of [peer,lang]){
  const toggle=page.locator('.top .lang');
  await page.waitForFunction(()=>document.querySelector('.top .lang').hash==='#exchange');
  assert.ok(await toggle.evaluate(el=>{const b=el.getBoundingClientRect();return b.top>=0&&b.bottom<=innerHeight;}),'Language link is visible above the current topic');
  await toggle.click();
  await page.waitForFunction(l=>document.documentElement.lang===l&&location.hash==='#exchange'&&document.querySelector('.jump a[aria-current]')?.hash==='#exchange',other);
  assert.ok(await page.locator('#'+other+'flood1').isChecked(),'Overflow is preserved across languages');
  assert.ok(await page.locator('#exchange h2').evaluate(el=>{const y=el.getBoundingClientRect().top;return y>=document.querySelector('.jump').getBoundingClientRect().bottom-1&&y<innerHeight;}),'The matching heading is in view below both bars');
 }
 console.log('PASS guide language round trip',lang,width);
 await ready(page,home(lang));
 for(const [hash,selector] of [['architecture','#overview'],['features','#cap-ga'],['platform','#programs'],['references','#research'],['concept-ga','#concept-ga'],['results','#results'],['cap-not-real','#home']]){await ready(page,home(lang)+'#'+hash);assert.ok(await page.locator(selector).isVisible(),hash+' resolves');await bounds(page,hash);if(hash==='platform')await diagramScale(page);}
 await ready(page,home(lang)+'#cap-river-viewer');
 await page.waitForFunction(()=>scrollY===0);
 assert.ok(await page.locator('#cap-river-viewer').evaluate(el=>el.getBoundingClientRect().top>=document.querySelector('.site-header').getBoundingClientRect().bottom),'Direct feature navigation keeps status and heading below the fixed header');
 await ready(page,home(lang)+'#overview');await page.locator('.numerical-entry').click();await page.locator('#numerical-methods').waitFor({state:'visible'});
 assert.equal(await page.locator('[data-model-view]:visible').count(),1,'Numerical guide is a selected view');
 for(const topic of await page.locator('.numerical-topic').all()){await topic.locator(':scope>summary').click();await bounds(page,'numerical topic '+lang+' '+width);await topic.locator(':scope>summary').click();}
 await ready(page,home(lang)+'#numerical-time');assert.ok(await page.locator('#numerical-time').evaluate(e=>e.open),'Deep link opens its topic');
 const numericalLanguage=page.locator('.language a[lang="'+(lang==='ko'?'en':'ko')+'"]');await numericalLanguage.click();await page.waitForFunction(expected=>document.documentElement.lang===expected&&document.documentElement.dataset.siteReady==='true',lang==='ko'?'en':'ko');assert.ok(page.url().endsWith('#numerical-time'),'Language switch preserves numerical fragment');assert.ok(await page.locator('#numerical-time').evaluate(e=>e.open),'Language switch preserves numerical topic');
 await ready(page,home(lang)+'#cap-fullswe');await page.locator('#cap-fullswe .technical-details>summary').click();await page.locator('#cap-fullswe .numerical-link').click();await page.locator('#numerical-methods').waitFor({state:'visible'});assert.ok(await page.locator('#numerical-methods').isVisible(),'Feature links reach numerical guide');
 await ready(page,home(lang));if(width===1440){await page.evaluate(()=>document.documentElement.style.zoom='2');await bounds(page,'200% zoom');await page.evaluate(()=>document.documentElement.style.zoom='');}
}
async function run(mode='navigation'){
 guidance.validate(data);require('./capability-contract.cjs').validate(data);
 const out=process.env.CAPABILITY_AUDIT_DIR||process.env.READABILITY_AUDIT_DIR||process.env.LAYOUT_AUDIT_DIR||process.env.AUDIT_DIR||('browser-artifacts/workspace-'+mode);fs.mkdirSync(out,{recursive:true});
 const results=[],browser=await chromium.launch({headless:true,...(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{})});
 const widths=mode==='details'?[1440,390]:mode==='navigation'?[1440,768,390,320]:[1920,1536,1440,1366,1024,768,390,320];
 try{
  if(mode==='details')await require('./feature-schematic-audit.cjs').run(browser,base,out);
  for(const lang of ['ko','en'])for(const width of widths){
   const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'}),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.url().startsWith(base)&&r.status()>=400)errors.push(r.status()+' '+r.url());});
   await ready(page,home(lang));
   assert.equal(await page.locator('h1:visible').count(),1);assert.equal(await page.locator('.capability').count(),47);assert.equal(await page.locator('.capability:visible').count(),0);assert.equal(await page.locator('[data-workspace-page]:visible').count(),1);assert.ok(await page.locator('#home').isVisible());
   assert.equal(await page.locator('#home .hero-image img').count(),1);assert.equal(await page.locator('.home-topics article').count(),4);
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://youngteckhur.github.io/KDRUM-Public/'+(lang==='ko'?'ko/':''));
   assert.deepEqual(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.filter((id,i)=>ids.indexOf(id)!==i);}),[]);
   assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(id=>!document.getElementById(id))),[]);
   await page.locator('.hero-image img').evaluate(i=>i.decode());await bounds(page,'home '+lang+' '+width);const colors=await contrast(page);
   if(lang==='ko')assert.ok(await page.locator('#home .hero h1 span').evaluate(e=>e.getClientRects().length===1&&e.getBoundingClientRect().right<=innerWidth),'Keep Korean hero line together');
   assert.equal(await page.locator('figcaption p .zoom-title').count(),0,'Keep long explanations outside linked titles');
   const homeHeight=await page.locator('#home').evaluate(e=>e.getBoundingClientRect().height);if(width>=1024)assert.ok(homeHeight<1100,'Short desktop homepage: '+homeHeight);
   if(process.env.AUDIT_SCREENSHOTS!=='0'&&[1440,390].includes(width))await page.screenshot({path:path.join(out,lang+'-'+width+'-home.png'),fullPage:true});
   if(mode==='navigation')await navigation(page,lang,width);
   else if(mode==='details'){
    await page.locator('.workspace-nav [data-page-link="capabilities"]').click();
    for(const item of data.items){console.log('Inspect',lang,width,item.id);await choose(page,item);await inspectFeature(page,item,lang,width);if(process.env.AUDIT_SCREENSHOTS!=='0'){const card=page.locator('#cap-'+item.id);await card.locator('.technical-details>summary').click();await card.screenshot({path:path.join(out,lang+'-'+width+'-'+item.id+'.png')});await card.locator('.technical-details>summary').click();}results.push({lang,width,id:item.id,status:'PASS'});}
   }else{
    for(const id of ['overview','cap-ga','cap-input-precheck','cap-fullswe','programs','research','download','community','grid-hydrology-concepts','results']){
     await ready(page,home(lang)+'#'+id);await decodeVisible(page,lang+' '+width+' '+id);await bounds(page,lang+' '+width+' '+id);
     if(id.startsWith('cap-')){await page.locator('#'+id+' .technical-details>summary').click();await bounds(page,id+' expanded');await page.locator('#'+id+' .technical-details>summary').click();}
    }
   }
   await ready(page,home(lang)+'#cap-ga');await contrast(page);if(process.env.AUDIT_SCREENSHOTS!=='0'&&[1440,390].includes(width))await page.screenshot({path:path.join(out,lang+'-'+width+'-detail.png'),fullPage:true});
   assert.deepEqual(errors,[]);results.push({lang,width,mode,status:'PASS',homeHeight,contrast:colors});console.log('PASS',mode,lang,width);await context.close();
  }
  if(mode==='navigation'){
   for(const lang of ['ko','en']){const c=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:900}}),p=await c.newPage();await p.goto(home(lang)+'#cap-ga');assert.equal(await p.locator('.capability:visible').count(),1);await p.locator('#cap-ga>summary').click();await p.locator('#cap-ga .technical-details>summary').click();assert.ok(await p.locator('#cap-ga .detail-overview').isVisible());assert.ok((await p.locator('#cap-ga .feature-reference-image').getAttribute('href')).match(/\.(webp|svg)$/));await bounds(p,'no-js '+lang);await c.close();}
   const p=await browser.newPage();await p.goto(base+'/seo-kdrum.html');assert.equal(await p.locator('.faq').count(),12);assert.equal(await p.locator('.faq .faq-topic').count(),12);await p.locator('.language a[lang=en]').click();await p.locator('#faq-en details.faq[open]').first().waitFor();assert.equal(await p.locator('link[hreflang]').count(),0);await bounds(p,'FAQ');await p.close();
  }
  if(mode==='details')assert.equal(results.filter(r=>r.id).length,data.items.length * widths.length * 2);
 }finally{fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));await browser.close();}
 return results;
}
module.exports={run};
if(require.main===module)run(process.argv[2]).catch(e=>{console.error(e);process.exitCode=1;});
