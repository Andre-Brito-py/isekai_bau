import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:200]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,c3Init3:1,tutCidade12:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1};G.hora3=11*60;UI.stack.length=0;V.fade=0;CID12.ult.auren='baixo';CID12.pos.baixo=[18*16+8,22*16+14];window._f=false;cidade12('auren',[{k:'volta',label:'v'}]);}")
    await pg.wait_for_timeout(1200)
    await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(300); await pg.keyboard.up('ArrowRight'); await pg.wait_for_timeout(200)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='ol_benz.png')
    for i in range(30): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(350)
    print('aprendeu', await pg.evaluate("()=>[G.flags.olhado14, grim3().elems.join(',')]"))
    # luta: lança páginas de olhado
    await pg.evaluate("()=>{UI.stack.length=0;CID12.ativo=false;void arena3({inimigos:['capanga','capanga','cao','javali'],bioma:'campo',seed:3,hora:12*60});}")
    for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    r=await pg.evaluate("""async()=>{UI.stack.length=0;const u=AR.u.find(x=>x.id==='bau');u.mp=999;const es=AR.u.filter(x=>x.lado==='e');const out=[];
      for(const [i,e2] of [null,'olhado','brasa','fuligem','sal','canto','vao','faisca'].entries()){const e=es[i%es.length];e.hp=e.mhp;await lancarPagina3(u,{e1:'olhado',e2:e2||undefined,f:'dardo',t:'m'},e.x,e.y,1,true);out.push((e2||'só')+':'+Object.keys(e.st).filter(k=>e.st[k]).join('/'));}
      return out.join(' | ')}""")
    print(r)
    await pg.evaluate("()=>{const u=AR.u.find(x=>x.id==='bau');const es=AR.u.filter(x=>x.lado==='e');const e=es[1]; e.mhp=e.hp=99999; AR.olhos14=[]; lancarPagina3(u,{e1:'olhado',e2:'sombra',f:'dardo',t:'g'},e.x,e.y,1,true).then(()=>{window._n=AR.olhos14.length}); window._e=[cxu(e),cyu(e), e.id, podeLancar3(u,{e1:'olhado',f:'dardo',t:'g'},e.x,e.y)];}")
    for j in range(12):
      await pg.wait_for_timeout(350); await pg.locator('#screen').screenshot(path=f'ol_olho{j}.png'); print(j, await pg.evaluate('()=>[AR&&AR.olhos14&&AR.olhos14.map(f=>f.t).join(","), window._n]')); print(await pg.evaluate('()=>window._e'))
    print(errs[:4]); await b.close()
asyncio.run(main())
