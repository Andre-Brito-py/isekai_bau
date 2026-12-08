import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':480})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Fim3:1,c2FimCard3:1,c3Init3:1,c3Ovo3:1,c3Tiago3:1,c3Estrada3:1,c3Fim3:1,c4Rachou3:1,c4Chegou3:1,c4Calor3:1,c4Palavra3:2,c4Forca3:1,c4Nasceu3:1,c4Cinza3:1,c4Fim3:1,c4FimCard3:1,c5Init3:1,c5Treino3:1,c5Cadeira3:1,c5Vesper3:1,c5FimCard3:1,c5Batizar3:1,c5Lobo3:1,c5Amp3:1,c5Cisterna3:1,c5Fim3:1,faseVila3:2,nomeAmp3:'Horácio',avisoDom3:1,lampioes5:1};
      if(!G.grupo3.find(m=>m.id==='tiago')) entraTiago3(); nasceFilhote3('Tição');G.flags.filhote3=1; vila3().nome='Vale do Baú'; vila3().pred={fogueira:1,palicada:1,forja:1,ninho:1,relogio:1};
      UI.stack.length=0;G.hora3=10*60;V.fade=0;void sede3();}""")
    await pg.wait_for_timeout(2000)
    await pg.evaluate("()=>{UI.stack.length=0;G.flags.onibus5=true;G.flags.ruas31=true;VMG.sig='';VM.acao={tipo:'x'};}"); await pg.wait_for_timeout(1500)
    # noite do rádio
    await pg.evaluate("()=>{UI.stack.length=0; let d=Math.floor(G.hora3/1440); while(d%3) d++; G.hora3=d*1440+19*60+30; VM.px=46*16; VM.py=15*16; VM.npcs=null; vmMontarNPCs();}"); await pg.wait_for_timeout(9000); await pg.locator('#screen').screenshot(path='o_radio.png')
    await pg.evaluate("()=>{G.hora3=Math.floor(G.hora3/1440)*1440+1440+9*60; VM.px=48*16; VM.py=21*16+8; VM.npcs=null; vmMontarNPCs();}"); await pg.wait_for_timeout(9000); await pg.locator('#screen').screenshot(path='o_rua.png')
    print(await pg.evaluate("()=>[!!VM.acao, VM.ocup, V.scene, UI.stack.length]"))
    await pg.evaluate("()=>{VM.acao={tipo:'obj',o:VMG.objs.find(o=>o.k==='onibus')};}"); await pg.wait_for_timeout(1500); await pg.locator('#screen').screenshot(path='o_dentro.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(600); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(900); await pg.locator('#screen').screenshot(path='o_dentro2.png')
    print(errs[:4]); await b.close()
asyncio.run(main())
