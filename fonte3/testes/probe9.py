import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,avisoDom3:1};UI.stack.length=0;G.hora3=10*60;
      G.criaturas=[{id:'javali',nome:'Javali-de-Espinho',lv:6,xp:2,humor:3},{id:'sapo',nome:'Sapo-Bálsamo',lv:4,xp:0},{id:'ponteiro',nome:'Ponteiro',lv:5,xp:1,batizado:'Tic',quedas:2},{id:'mariposa',nome:'Mariposa-do-Sono',lv:2,xp:0,ferido:true}];
      cena3(t=>bgVale3(t),[{x:90,y:180,img:t=>sapoArt(Math.floor(t/16),'')},{x:130,y:180,img:t=>mariposaArt(Math.floor(t/8),'')},{x:170,y:180,img:t=>sapoArt(1,'atk')}]);V.fade=0; void telaVivo3();}""")
    await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path='d_5.png')
    for _ in range(2): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(150)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path='d_6.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
