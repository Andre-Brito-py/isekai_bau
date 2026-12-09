import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,c5Fim3:1,c5Amp3:1,nomeAmp3:'Horácio',t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1};UI.stack.length=0;vila3(); void arena3({inimigos:['ampulheta','kaarvo'],bioma:'campo',seed:3,hora:12*60});}")
    for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.u.find(x=>x.id==='bau'); u.tensao=100; AR.tensao=100; void TEC3.chamarAmp.run(u);}")
    for k in range(8): await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(300)
    await pg.locator('#screen').screenshot(path='ampd_bat.png')
    print(await pg.evaluate("()=>{const g=AR.u.find(x=>x.id==='ampulhetaG');const e=AR.u.find(x=>x.id==='ampulheta');const a=g.spr(0,'',g),b=e.spr(0,'',e);const v=vmSprNPC({k:'amp',dir:[0,1],anda:true},0);return [a.width,a.height,b.width,b.height,v.width,v.height]}"))
    print(errs[:3]); await b.close()
asyncio.run(main())
