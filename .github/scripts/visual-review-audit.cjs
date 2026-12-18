const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const base = (process.env.BASE_URL || 'http://127.0.0.1:8000/KDRUM-Public').replace(/\/$/, '');
const docs = path.resolve(__dirname, '../../docs');
const manifest = require('../../docs/visual-assets/manifest.json');
async function main() {
 assert.equal(manifest.reviewedAssets.length, 48);
 for (const a of manifest.reviewedAssets) {
  const item=manifest.inventory.find(x=>x.asset_path===a.asset_path);
  assert.ok(item && item.usedBy.length,a.asset_path);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(docs,a.asset_path))).digest('hex'),item.sha256,a.asset_path);
 }
 const browser = await chromium.launch();
 try {
  const added=require('./additional-figures-20261201.cjs');
  assert.equal(added.metadata.items.length,32);
  assert.equal(added.ids.length,17);
  for(const a of added.metadata.items){
   const bytes=fs.readFileSync(path.join(docs,a.asset_path));
   assert.equal(bytes.length,a.bytes,a.asset_path);
   assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),a.sha256,a.asset_path);
  }
  for(const lang of ['ko','en'])for(const width of [390,1440]){
   const page=await browser.newPage({viewport:{width,height:900}});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const home=base+(lang==='ko'?'/ko/':'/');
   for(const id of added.ids){
    await page.goto(home+'#cap-'+id);await page.waitForFunction(()=>document.documentElement.dataset.siteReady==='true');
    const expected=added.asset(id,lang),card=page.locator('#cap-'+id),fig=card.locator('.feature-reference'),img=fig.locator('img');
    assert.equal(await page.locator('.capability').count(),47);
    assert.equal(await page.locator('.capability:visible').count(),1);
    assert.equal(await fig.count(),1);await img.evaluate(e=>e.decode());
    assert.ok((await img.getAttribute('src')).endsWith(expected.src));
    assert.equal(await img.getAttribute('alt'),expected.alt);
    assert.equal(await fig.locator('figcaption p').innerText(),expected.caption);
    assert.deepEqual(await img.evaluate(e=>[e.naturalWidth,e.naturalHeight]),[expected.width,expected.height]);
    const size=await img.evaluate(e=>{const b=e.getBoundingClientRect();return [b.width,b.height];});
    assert.ok(Math.abs(size[0]/size[1]-expected.width/expected.height)<.02,'aspect ratio '+id);
    const link=fig.locator('.feature-reference-image');
    assert.ok((await link.getAttribute('href')).endsWith(expected.src));
    await link.click();assert.ok(await page.locator('#image-viewer').evaluate(e=>e.open));
    await page.locator('#image-viewer img').evaluate(e=>e.decode());
    await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('#image-viewer').open);
    await card.locator('.technical-details>summary').click();
    assert.ok(await card.locator('.feature-methodology').isVisible());
    if(id==='rain-qc'){
     assert.equal(await card.locator('[data-reference-target="rain-spatial"]').count(),1);
     assert.equal(await card.locator('[data-reference-target="input-precheck"]').count(),1);
    }
    if(['temperature','junction'].includes(id)){
     const target=id==='temperature'?'estuary':'river';
     const link=card.locator('.flow-entry a');
     assert.equal(await link.getAttribute('href'),'flow.html#'+target);
     assert.ok(await card.evaluate(c=>Boolean(c.querySelector('.feature-reference').compareDocumentPosition(c.querySelector('.flow-entry')) & Node.DOCUMENT_POSITION_FOLLOWING)));
    }
    if(id==='dam-scenario')assert.equal(await card.locator('[data-reference-target="dam-forecast"]').count(),1);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'page overflow '+id);
    assert.ok(await card.locator('.related-capabilities a').count()>0);
    console.log('PASS additional figure',lang,width,id);
   }
   assert.deepEqual(errors,[]);await page.close();
  }

  for (const lang of ['ko','en']) for (const width of [320,390,768,1440]) {
   const page = await browser.newPage({viewport:{width,height:900}});
   const errors=[]; page.on('pageerror',e=>errors.push(e.message));
   const home=base+(lang==='ko'?'/ko/':'/');
   await page.goto(home+'#cap-estuary');
   await page.waitForFunction(()=>document.documentElement.dataset.siteReady==='true');
   const link=page.locator('#cap-estuary .flow-entry a');
   await link.click();
   await page.waitForURL('**/flow.html#estuary');
   assert.equal(await page.locator('html').getAttribute('lang'),lang);
   const figs=page.locator('#estuary .zoom');
   assert.equal(await figs.count(),2);
   for(const topic of ['salinity','temperature']){
    const image=page.locator('#estuary .zoom img[src*="'+topic+'-"]');
    await image.click();
    await page.locator('#modal img').evaluate(i=>i.decode());
    assert.equal(await page.locator('#modal img').getAttribute('src'),await image.getAttribute('src'));
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('#modal').isHidden());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'guide overflow '+lang+' '+width);
   }
   await page.locator('a.lang').click();
   await page.waitForURL('**/flow.html#estuary');
   assert.equal(await page.locator('html').getAttribute('lang'),lang==='ko'?'en':'ko');
   assert.deepEqual(errors,[]);
   console.log('PASS estuary concepts, zoom and language',lang,width);
   await page.close();
  }
 } finally {await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
