import asyncio, sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for W,H in [(1280,580),(844,390),(390,844)]:
      pg=await b.new_page(viewport={'width':W,'height':H}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:200]) if m.type=='error' else None)
      await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
      await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
      await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,olhado14:1};const Gm=grim3();if(!Gm.elems.includes('olhado'))Gm.elems.push('olhado');const S=selos8();for(const k of Object.keys(FUS8))S[k]=1;Gm.tinta=20;Gm.paginas[2]={e1:'olhado',e2:'canto',f:'onda',m:'eco',t:'m'};UI.stack.length=0;V.fade=0;vila3();void telaGrimorio8();}")
      await pg.wait_for_timeout(600)
      for i in range(2): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(150)
      await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path=f'lv_idx_{W}.png')
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path=f'lv_sub_{W}.png')
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(1200); await pg.locator('#screen').screenshot(path=f'lv_mesa_{W}.png')
      await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(150); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f'lv_pick_{W}.png')
      await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(150); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
      print(W, await pg.evaluate("()=>{const w=UI.top();return w&&w.type}"), errs[:3]); await pg.close()
    await b.close()
asyncio.run(main())
