import asyncio, sys
from playwright.async_api import async_playwright
from c10flow import SETUP
async def main():
  vw=[(1280,580),(844,390),(390,844)][int(sys.argv[1])]
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{c5Fim3:1,casaBau6:1,c26Dois:1,c26Emb:1,c26Ordem:1});G.hora3=23*60;UI.stack.length=0;V.fade=1;window.DN=false;(async()=>{ await bancoFundo29(); for(let i=0;i<7&&!G.flags.tampa29;i++) await descansar3(); })().then(()=>DN=true).catch(e=>DN='ERR '+e.message+e.stack)}")
    n=0; shots=len(sys.argv)>2
    for i in range(2500):
      await pg.wait_for_timeout(110)
      if await pg.evaluate("()=>DN"): break
      t=await pg.evaluate("()=>UI.top()&&UI.top().title||''")
      if t=='O 31':
        # desce até 'O banco do fundo' e escolhe; depois sai
        done=await pg.evaluate("()=>!!G.flags.passagem31T3")
        if not done:
          for _ in range(4): await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(60)
          await pg.keyboard.press('KeyZ'); continue
        else:
          await pg.keyboard.press('KeyX'); continue
      if shots and i%35==0: await pg.screenshot(path=f's29_{vw[0]}_{n:02d}.png'); n+=1
      await pg.keyboard.press('KeyZ')
    print(await pg.evaluate("()=>[DN,G.flags.passagem31T3,G.flags.fimCancao29,G.flags.tampa29,G.flags.nomeTampa29,tecsDe3(G.grupo3.find(m=>m.id==='bau')).filter(k=>/Tampa/.test(k)), tecsDe3(G.grupo3.find(m=>m.id==='lume')).includes('fimCancao29')]"))
    print(errs[:3]); await b.close()
asyncio.run(main())
