import asyncio
from c30flow import SETUP
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':844,'height':390}); pg=await ctx.new_page()
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("""()=>{const F=G.flags;Object.assign(F,{c7Fim:true,c8Almirante:true,c8Auren:true,c8Caixa:true,c8Can:true,c8Convite:true,c8Diario:true,c8Farol:true,c8Fim:true,c8Mar:true,c8Mar1:true,c8Pad:true,c8Regra:true,c8Resp:0,c8Soldados:['todos'],c8Votos:true,cidade8:true,cortina8:0,dobNome8:true,faseVila3:3,forma6:'pandora',formaPandora6:true,lei8:0,pag8:[],titulo8:'guarda',c8Pt:5,c3Init3:true,ota25Amp:1,ota25Sino:1,c2Init3:true,c2Nome3:true,tutVila3:true});}""")
    await pg.evaluate("()=>{const F=G.flags;delete F.c8Fim;delete F.c8Votos;F.c8Pt=2;F.missao35={nm:'x'};F.rota35='mar8';F.rota6_mar8=null;delete F.rota6_mar8;window.KILLMS=2000;}")
    await pg.evaluate("()=>salvar3()"); print('salvo')
    pg2=await ctx.new_page(); pg2.on('pageerror',lambda e:errs.append('P2 '+str(e)))
    await pg2.goto('file:///home/claude/rpg3/out/index.html'); await pg2.wait_for_timeout(3000)
    for i in range(48):
      await pg2.wait_for_timeout(250)
      st=await pg2.evaluate("()=>[V.fade.toFixed(2),V.scene,!!V.tw,UI.stack.map(w=>w.type+':'+(w.o&&w.o.title||'')).join('|'),CENA3.bg===vmDraw34, G.flags.rota35||'', G.flags.missao35?1:0]")
      if i%4==0: print(i,st); await pg2.locator('#screen').screenshot(path=f'boot_{i:02d}.png')
      if ('dialog' in st[3] or st[1]=='title') : await pg2.keyboard.press('KeyZ')
    print('fim',await pg2.evaluate("()=>[V.fade,V.scene,VM.px,VM.py]"), errs[:4])
    await pg2.locator('#screen').screenshot(path='boot_fim.png')
    await b.close()
asyncio.run(main())
