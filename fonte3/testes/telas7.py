import asyncio, sys
VW,VH,PRE=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':VW,'height':VH})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:400]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='alvorada';G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1,c3Fim3:1,tutEngolir3:1,casaBau6:1};G.hora3=10*60;vila3().nome='Vale do Baú';
      G.criaturas=[{id:'cao',nome:'Cão de Faro',lv:3,xp:1,humor:2},{id:'javali',nome:'Javali-de-Espinho',lv:5,xp:3,humor:3,batizado:'Toicinho'},{id:'loboGeada',nome:'Lobo-de-Geada',lv:2,xp:0,humor:1,ferido:true},{id:'sapo',nome:'Sapo-Bálsamo',lv:4,xp:2,humor:2},{id:'mariposa',nome:'Mariposa-do-Sono',lv:1,xp:0,humor:0},{id:'cuco',nome:'Cuco',lv:2,xp:0,humor:1}];
      UI.stack.length=0;V.fade=0;window._e=telaEquip3();}""")
    await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path=PRE+'_eq1.png')
    await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(200); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(200); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(500)
    await pg.locator('#screen').screenshot(path=PRE+'_eq2.png')
    for k in ['KeyX','KeyX']: await pg.keyboard.press(k); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{UI.stack.length=0; window._c=telaCriaturas7(true);}")
    await pg.wait_for_timeout(700); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=PRE+'_cr1.png')
    print('vagas', await pg.evaluate("()=>[G.criaturas.length, viveiro7().length, capViveiro7()]"))
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=PRE+'_cr2.png')
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(300)
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(300)
    await pg.evaluate("()=>{UI.stack.length=0; window._v=vaoDentro7();}")
    await pg.wait_for_timeout(900); await pg.locator('#screen').screenshot(path=PRE+'_vao1.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(150); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600)
    print('laco', await pg.evaluate("()=>[G.flags.laco7, G.criaturas[0].xp, G.criaturas[0].vao7]"))
    await pg.evaluate("()=>{G.flags.laco7=12;}"); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=PRE+'_vao2.png')
    await pg.keyboard.press('KeyX'); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{UI.stack.length=0; void sede3();}")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{VM.px=39*16+8; VM.py=9*16;}")
    await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path=PRE+'_mapa.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
