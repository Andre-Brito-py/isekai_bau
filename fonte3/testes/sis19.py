import asyncio, sys
from playwright.async_api import async_playwright
from drag18b import SETUP
async def run(vw):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:300]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{G.flags.c5Amp3=1;G.flags.nomeAmp3='Horácio';G.flags.sinoFim11=1;G.flags.nomeSino11='Badaró';G.flags.dragFase18=4;}")
    # luta com o Kaarvo: chamar a ampulheta e o sino, usar técnicas
    await pg.evaluate("()=>{V.fade=0;void arena3({inimigos:['kaarvo','capanga'],bioma:'clareira',seed:3,hora:12*60});}")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("()=>{UI.stack.length=0;const u=AR.u.find(x=>x.id==='bau');void (async()=>{await TEC3.chamarAmp.run(u);})();}")
    await pg.wait_for_timeout(5000); await pg.locator('#screen').screenshot(path=f's19_{vw[0]}_amp.png')
    r=await pg.evaluate("()=>{const g=AR.u.find(x=>x.id==='ampulhetaG');return [g&&g.dura, g&&tecsDe3(g), AR.msg.map(m=>m.s||m.txt||m.t).slice(-4)]}")
    print(vw,'amp',r)
    await pg.evaluate("()=>{const g=AR.u.find(x=>x.id==='ampulhetaG');void TEC3.g_hora19.run(g);}")
    await pg.wait_for_timeout(3000); await pg.locator('#screen').screenshot(path=f's19_{vw[0]}_hora.png')
    print(vw,'parado',await pg.evaluate("()=>AR.u.filter(x=>x.lado==='e').map(x=>x.st.parado)"))
    # avaliar
    await pg.evaluate("()=>{const e=AR.u.find(x=>x.id==='kaarvo');window._L=null;void panel(['Kaarvo, o Lobo do Inverno   PV 1/1','x'],{title:'Avaliar',x:8,y:50,w:300});}")
    await pg.evaluate("()=>{AVAL19=true;UI.stack.length=0;void panel([AR.u.find(x=>x.id==='kaarvo').nome+'   PV 1/1   ESCUDO 0/0','Passos'],{title:'Avaliar',x:8,y:50,w:300});AVAL19=false;}")
    await pg.wait_for_timeout(1200); await pg.locator('#screen').screenshot(path=f's19_{vw[0]}_aval.png')
    # cena da lore
    await pg.evaluate("()=>{UI.stack.length=0;AR=null;V.fade=0;void cenaLore19();}")
    for i in range(30): await pg.wait_for_timeout(300); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f's19_{vw[0]}_lore.png')
    for i in range(20): await pg.wait_for_timeout(200); await pg.keyboard.press('KeyZ')
    # batizar
    await pg.evaluate("()=>{UI.stack.length=0;G.criaturas=[{id:'loboGeada',nome:'Lobo de Geada',lv:3,xp:0}];G.flags.c5Batizar3=1;V.fade=0;V.scene='cena';void telaBatizar3();}")
    for i in range(3): await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=f's19_{vw[0]}_batiz.png')
    print(vw, errs[:4]); await b.close()
async def main():
  for vw in [(1280,580),(844,390),(390,844)][:int(sys.argv[1])]: await run(vw)
asyncio.run(main())
