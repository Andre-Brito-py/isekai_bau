import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,avisoDom3:1};nasceFilhote3('Tição');G.flags.filhote3=1;
      UI.stack.length=0;G.hora3=21*60;vila3().mat={ferro:3,madeira:2,couro:0,pedra:0};vila3().pred={fogueira:1,forja:1,ninho:1};V.fade=0;void sede3();}""")
    await pg.wait_for_timeout(1500)
    async def falar(k, n=6, nome='x'):
      await pg.evaluate("(k)=>{const n=VM.npcs.find(q=>q.k===k); n.sumiu=false; VM.acao={tipo:'npc',n};}", k)
      for i in range(n):
        await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path=f'm_{nome}{i}.png'); await pg.keyboard.press('KeyZ')
    await falar('osvaldo', 7, 'o')
    await falar('quirino', 3, 'q')
    await pg.wait_for_timeout(1500)
    print(errs[:3], await pg.evaluate("()=>[G.flags.lampioes5, G.flags.h5_sopros, VMG.objs.filter(o=>o.k==='lampiao').length]")); await b.close()
asyncio.run(main())
