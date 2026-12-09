import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:200])); pg.on('console', lambda m: errs.append('C:'+m.text[:300]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1};entraTiago3&&entraTiago3();UI.stack.length=0;V.fade=0;window._said=[];const _s=say;say=function(t){window._said.push(String(t).slice(0,40));return _s.apply(this,arguments)};window._f=false;feiraNoturna3().then(()=>window._f=true).catch(e=>console.error('ERRO '+e.message+e.stack));}")
    log=[]
    for i in range(400):
      st=await pg.evaluate("()=>[!!AR, AR?AR.u.filter(u=>u.lado==='p').map(u=>u.id).join('+'):'', AR?AR.u.filter(u=>u.lado==='e').map(u=>u.id+':'+u.mhp).join('+'):'', window._f]")
      if st[0]:
        log.append(st[1]+' vs '+st[2])
        if len(log)==1: await pg.locator('#screen').screenshot(path='solo3_bat.png')
        await pg.evaluate("()=>{UI.stack.length=0; if(AR&&!AR.fimFeito){ for(const u of AR.u) if(u.lado==='e') u.hp=0; checarFim(); }}")
      if st[3]: break
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(150)
    await pg.locator('#screen').screenshot(path='solo3_fim.png')
    print(await pg.evaluate('()=>[V.scene, UI.stack.length, window._said.slice(-6), V.fade]'))
    print(sorted(set(log)), await pg.evaluate("()=>[window._f,G.flags.solo3,G.flags.c3Fim3]")); print(errs[:3]); await b.close()
asyncio.run(main())
