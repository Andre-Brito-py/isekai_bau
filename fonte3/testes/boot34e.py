import asyncio
from c30flow import SETUP
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':844,'height':390}); pg=await ctx.new_page()
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    def con(m):
      if m.type=='error': errs.append('C '+m.text[:300])
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("""()=>{const F=G.flags;Object.assign(F,{c7Fim:true,c8Almirante:true,c8Auren:true,c8Caixa:true,c8Can:true,c8Convite:true,c8Diario:true,c8Farol:true,c8Fim:true,c8Mar:true,c8Mar1:true,c8Pad:true,c8Regra:true,c8Resp:0,c8Soldados:['todos'],c8Votos:true,cidade8:true,cortina8:0,dobNome8:true,faseVila3:3,forma6:'pandora',formaPandora6:true,lei8:0,pag8:[],titulo8:'guarda',c8Pt:5,c3Init3:true,ota25Amp:1,ota25Sino:1,c2Init3:true,c2Nome3:true,tutVila3:true});}""")
    await pg.evaluate("()=>{delete G.flags.c8Fim;delete G.flags.formaPandora6;G.flags.forma6=null;G.flags.c8Pt=4;window.KILLMS=2000;c8Cadeira().then(()=>{window.D8=1})}")
    for i in range(400):
      await pg.wait_for_timeout(200)
      u=await pg.evaluate("()=>[window.D8,UI.stack.map(w=>w.type).join(',')]")
      if u[0]: break
      if 'dialog' in u[1] or 'list' in u[1]: await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>salvar3()"); print('salvo', await pg.evaluate("()=>[G.flags.c8Fim,G.flags.forma6]"))
    pg2=await ctx.new_page(); pg2.on('pageerror',lambda e:errs.append('P2 '+str(e))); pg2.on('console',con)
    await pg2.goto('file:///home/claude/rpg3/out/index.html'); await pg2.wait_for_timeout(3000)
    for i in range(60):
      await pg2.wait_for_timeout(250)
      st=await pg2.evaluate("()=>[V.fade.toFixed(2),V.scene,!!V.tw,UI.stack.map(w=>w.type+':'+(w.o&&w.o.title||'')).join('|'),CENA3.bg===vmDraw34]")
      if i%4==0: print(i,st); await pg2.locator('#screen').screenshot(path=f'boot_{i:02d}.png')
      if 'list' in st[3] or 'dialog' in st[3] or st[1]=='title': await pg2.keyboard.press('KeyZ')
    await pg2.evaluate("()=>{window._vd=vmDesenha; vmDesenha=function(){throw new Error('teste de erro')}}"); await pg2.wait_for_timeout(1500)
    await pg2.locator('#screen').screenshot(path='err34.png')
    await pg2.evaluate("()=>{vmDesenha=window._vd}"); await pg2.wait_for_timeout(3500)
    await pg2.locator('#screen').screenshot(path='err34b.png')
    await pg2.evaluate("()=>{V.fade=1}"); await pg2.wait_for_timeout(5000)
    print('pos-preto', await pg2.evaluate("()=>[V.fade,V.scene,UI.stack.length]"))
    print('fim',await pg2.evaluate("()=>[V.fade,V.scene,VM.px,VM.py]"), errs[:4])
    await pg2.locator('#screen').screenshot(path='boot_fim.png')
    await b.close()
asyncio.run(main())
