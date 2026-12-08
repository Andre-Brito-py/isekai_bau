import asyncio
from playwright.async_api import async_playwright
SETUP="""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,avisoDom3:1,lampioes5:1,onibus5:1,ruas31:1,c4Rachou3:1,c4Chegou3:1,c4Nasceu3:1,c5Batizar3:1,c5Lobo3:1,casaBau6:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,tutTiago3:1,d20Primeiro3:1};
 vila3().nome='Vale do Baú'; vila3().pred={fogueira:1,palicada:1,forja:1,ninho:1,relogio:1,torre:1}; nasceFilhote3('Tição'); UI.stack.length=0;G.hora3=8*60+30;V.fade=0;G.humano3=false;}"""
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP); await pg.wait_for_timeout(300)
    print('hist', await pg.evaluate("()=>HIST_EXTRA3.map(f=>f()).filter(Boolean).map(h=>h.nm)"))
    await pg.evaluate("()=>{lutaVila3=async()=>'v'; void evoluirDragao6();}")
    n=0
    for i in range(60):
      await pg.wait_for_timeout(450)
      if i in (8,16,30,40,46,52): await shot(pg,f'f6_ev{i}.png')
      await pg.keyboard.press('KeyZ')
    print('forma', await pg.evaluate("()=>G.flags.forma6"))
    # mapa idle
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;G.humano3=false;void sede3();}"); await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{VM.px=22*16;VM.py=15*16;VM.dir=[0,1];}"); await pg.wait_for_timeout(1500); await shot(pg,'f6_mapa.png')
    # arena
    await pg.add_script_tag(path='/home/claude/t3test/bot.js')
    await pg.evaluate("()=>{UI.stack.length=0; void arena3({inimigos:['wyrm','loboGeada'],seed:3});}"); await pg.wait_for_timeout(2500); await shot(pg,'f6_arena_d.png')
    print('tecs', await pg.evaluate("()=>{const u=AR.u.find(q=>q.id==='bau');return [u.mhp,u.atkF,tecsDe3(u).join(',')]}"))
    await pg.evaluate("()=>{G.flags.formaPandora6=1;G.flags.forma6='pandora';UI.stack.length=0; void arena3({inimigos:['wyrm','loboGeada'],seed:3});}"); await pg.wait_for_timeout(2500); await shot(pg,'f6_arena_p.png')
    print('tecs', await pg.evaluate("()=>{const u=AR.u.find(q=>q.id==='bau');return [u.mhp,u.atkF,tecsDe3(u).join(',')]}"))
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{VM.px=22*16;VM.py=15*16;VM.dir=[0,1];G.hora3=Math.floor(G.hora3/1440)*1440+21*60;}"); await pg.wait_for_timeout(2000); await shot(pg,'f6_mapa_p.png')
    await pg.evaluate("()=>{const o=VMG.objs.find(q=>q.casaBau); void vmUsar(o);}"); await pg.wait_for_timeout(2500)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await shot(pg,'f6_casa.png')
    await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(300); await shot(pg,'f6_formas.png')
    print(errs[:5])
    await b.close()
asyncio.run(main())
