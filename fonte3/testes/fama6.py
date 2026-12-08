import asyncio
from playwright.async_api import async_playwright
SETUP="""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,faseVila3:2,avisoDom3:1,lampioes5:1,onibus5:1,ruas31:1,c4Rachou3:1,c4Chegou3:1,c4Nasceu3:1,c5Batizar3:1,c5Lobo3:1,casaBau6:1,nomeAmp3:'Horácio',oficina6:1,ofic6:{feitos:{lente:1,roda:1,engrenagem:1,buzina:1,radio:1,bateria:1},atual:null}};
 vila3().nome='Vale do Baú'; vila3().pred={fogueira:1,palicada:1,forja:1,ninho:1,relogio:1,torre:1}; vila3().mat={madeira:9,pedra:9,ferro:9,couro:9}; UI.stack.length=0;G.hora3=8*60+30;V.fade=0;G.humano3=false;}"""
async def shot(pg,n): await pg.locator('#screen').screenshot(path=n)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' | '+(e.stack or '')[:600]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP)
    # 3 descansos: aprendizes, guilda (escolhe ensinar), coroa (nome)
    for d in range(3):
      await pg.evaluate("()=>{UI.stack.length=0; window._dd=false; descansar3().then(()=>window._dd=true);}")
      for i in range(70):
        await pg.wait_for_timeout(300)
        if await pg.evaluate("()=>window._dd"): break
        if await pg.evaluate("()=>!OV.hidden"):
          await pg.keyboard.press('Control+A'); await pg.keyboard.type('Reino da Tampa'); await pg.keyboard.press('Enter'); continue
        if d==2 and i==30: await shot(pg,'fa_coroa.png')
        await pg.keyboard.press('KeyZ')
    print('flags', await pg.evaluate("()=>[G.flags.aprendizes6,G.flags.guildaEsc6,G.flags.dominio6,G.flags.nomeDom6,JSON.stringify(G.flags.rel6)]"))
    await pg.evaluate("()=>{UI.stack.length=0;V.fade=0;void sede3();}"); await pg.wait_for_timeout(1200)
    await pg.evaluate("()=>{VM.px=36*16;VM.py=22*16;G.hora3=Math.floor(G.hora3/1440)*1440+11*60;vmMontarNPCs();}"); await pg.wait_for_timeout(2500); await shot(pg,'fa_mapa.png')
    print('npcs', await pg.evaluate("()=>VM.npcs.filter(n=>n.def&&n.def.f6).map(n=>n.k+'@'+Math.round(n.x/16)+','+Math.round(n.y/16))"))
    await pg.evaluate("()=>{VM.px=21*16;VM.py=25*16;}"); await pg.wait_for_timeout(1500); await shot(pg,'fa_portao.png')
    print('falas', await pg.evaluate("()=>[falaMorador5('f6elfo'),falaMorador5('f6caravana'),falaMorador5('quirino'),falaMorador5('afonso')]"))
    await pg.evaluate("()=>{void telaReinos6();}"); await pg.wait_for_timeout(800); await shot(pg,'fa_reinos.png')
    print(errs[:5])
    await b.close()
asyncio.run(main())
