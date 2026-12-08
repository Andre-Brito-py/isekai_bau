import asyncio, sys
VW,VH,PRE=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':VW,'height':VH})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:400])); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='alvorada';
      G.flags={t3:1,c1Montagem3:1,c1Manha3:1,c1Luta3:1,c1Otavio3:1,c1Fim3:1,c2Init3:1,c2Nome3:1,c2Exp3:2,c2Estudo3:1,c2Ataque3:1,c2Fim3:1,c3Ovo3:1,c3Tiago3:1,c3Estrada3:1,c3Fim3:1,c4Rachou3:1,tutEngolir3:1,ped5_osvaldo:1,ped5_josue:1,rede5:1,laco7:5};
      G.hora3=10*60;vila3().nome='Vale do Baú';G.criaturas=[{id:'cao',nome:'Cão de Faro',lv:3,xp:1,humor:2}];UI.stack.length=0;V.fade=0;void sede3();}""")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{window._m=telaMissoes7();}")
    await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path=PRE+'_mi1.png')
    await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path=PRE+'_mi2.png')
    await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path=PRE+'_mi3.png')
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{window._p=telaMapa7();}")
    await pg.wait_for_timeout(600); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path=PRE+'_ma1.png')
    await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(200); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path=PRE+'_ma2.png')
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{VM.acao={tipo:'menu'};}"); await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path=PRE+'_menu.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
