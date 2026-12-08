import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,c2Fim3:1,c3Fim3:1,c4Fim3:1};G.hora3=10*60;vila3().nome='Vale do Baú';vila3().pred.fogueira=true;vila3().pred.forja=true;UI.stack.length=0;V.fade=0;void sede3();}")
    await pg.wait_for_timeout(2500)
    print('hoje', await pg.evaluate("()=>JSON.stringify(imprevHoje7())"))
    await pg.evaluate("()=>{const k=Object.keys(imprevHoje7())[0]; const o=VMG.objs.find(q=>q.k===k); VM.px=(o.x+Math.floor(o.w/2))*16+8; VM.py=(o.y+o.h+1)*16; VM.dir=[0,-1];}")
    await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path='d20_vila.png')
    await pg.evaluate("()=>{const k=Object.keys(imprevHoje7())[0]; VM.acao={tipo:'obj',o:VMG.objs.find(q=>q.k===k)};}")
    for i in range(6): await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='d20_vila2.png')
    for i in range(14): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    print('depois', await pg.evaluate("()=>[JSON.stringify(G.flags.imprev7), G.cobres3, G.inspira3]"))
    # cisterna: mostrar o mapa com d20
    await pg.evaluate("()=>{UI.stack.length=0; G.cis5=null; void cisterna5();}")
    await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='d20_cis.png')
    # ir para b2 direto: escolher no list? simular: trecho7
    await pg.evaluate("()=>{UI.stack.length=0; window._t=trecho7('cisterna','b2');}")
    for i in range(4): await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path='d20_cis2.png')
    for i in range(14): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    print('cis', await pg.evaluate("()=>JSON.stringify([cis5().d20, cis5().areia, cis5().pv])"))
    await pg.evaluate("()=>{UI.stack.length=0; G.trav3=null; cena3(t=>desenhaTrav3(t,'a1'),[]);}"); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='d20_trav.png')
    await pg.evaluate("()=>{UI.stack.length=0; cena3(t=>desenhaRota6(COSTA6,t,'a1'),[]);}"); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='d20_costa.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
