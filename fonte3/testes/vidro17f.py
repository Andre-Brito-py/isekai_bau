import asyncio
from playwright.async_api import async_playwright
from vidro17 import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:400])); pg.on('console', lambda m: errs.append('C:'+m.text[:300]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{window.LUTAS=[];lutaRota6=async function(R,cfg){LUTAS.push(cfg.inimigos.join('+')+(cfg.party?' party:'+cfg.party.map(m=>m.id):'')+' pp:'+partyPadrao3().map(m=>m.id));return true;};window._done=false;window._r=(async()=>{await viagemVidro17();await orla17();await chegadaCopa17();G.flags.c6VPt17=1;await conselho17();const ok=await correRota6(VIDRO17);await finalVidro17();_done=true;})().catch(e=>{console.error('FLOW',e.message,e.stack)});}")
    shots=0
    for i in range(3000):
      await pg.wait_for_timeout(60); await pg.keyboard.press('KeyZ')
      if i%400==0:
        await pg.locator('#screen').screenshot(path=f'v17f_{shots}.png'); shots+=1
      if await pg.evaluate("()=>_done"): break
    print('done', await pg.evaluate("()=>[_done, LUTAS, G.flags.votos5, G.flags.c6Sael17, G.flags.c6Lenha17, G.flags.c6Espelho17, G.flags.c6Vidro, G.flags.lumeTampa17, rota6(VIDRO17).feitos]"))
    print(errs[:5]); await b.close()
asyncio.run(main())
