import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    # luta 1: mana cheia; depois gasta e a luta 2 herda
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0; window._p1=arena3({inimigos:['cacador','cao'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(1200)
    print('luta1', await pg.evaluate("()=>[AR.ambar, AR.u.filter(u=>u.lado==='p').map(u=>u.id+':'+Math.round(u.mp)+'/'+u.mmp)]"))
    # menu da Lume mostra Âmbar e Avaliar
    await pg.evaluate("()=>{UI.stack.length=0; const l=AR.u.find(u=>u.id==='lume')||AR.u.find(u=>u.lado==='p'&&u.id!=='bau'); AR.vez=l; window._m=menuVez3b(l);}")
    await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path='m6_menu.png')
    print('itens', await pg.evaluate("()=>{const w=UI.stack[UI.stack.length-1]; return w&&w.o&&w.o.items.map(i=>i.k+':'+i.label)}"))
    # leitura: inimigo lido -> mira
    await pg.evaluate("()=>{UI.stack.length=0; const e=AR.u.find(q=>q.lado==='e'); e.st.revelado=99; AR.ambar=99; ambar3(5); falaMoca6('teste de fala da moça que é um pouco longa para quebrar em duas linhas','x',0);}")
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='m6_mira.png')
    print('mira', await pg.evaluate("()=>AR.u.filter(q=>q.lado==='e').map(e=>e.id+'->'+(e._mira&&e._mira.id))"))
    # avaliar via analisar3 direto num inimigo
    await pg.evaluate("()=>{UI.stack.length=0; const u=AR.u.find(q=>q.id==='bau'); const e=AR.u.filter(q=>q.lado==='e')[1]; u.ap=6; window._a=analisar3(u);}")
    await pg.wait_for_timeout(500)
    await pg.evaluate("()=>{const e=AR.u.filter(q=>q.lado==='e')[1]; AR.cur={x:e.x,y:e.y};}")
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path='m6_aval.png')
    print('ap', await pg.evaluate("()=>AR.u.find(q=>q.id==='bau').ap"))
    # menu ambar: rota e dado
    await pg.evaluate("()=>{UI.stack.length=0; AR.ambar=100; const u=AR.u.find(q=>q.id==='bau'); window._mb=menuAmbar3(u);}")
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path='m6_ambar.png')
    for k in ['ArrowDown']*4: await pg.keyboard.press(k); await pg.wait_for_timeout(80)
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
    print('fix', await pg.evaluate("()=>[AR.dadoFix6&&AR.dadoFix6.id, AR.ambar]"))
    await pg.evaluate("()=>{const u=AR.u.find(q=>q.id==='bau'); window._d=dadoAcao6(u).then(r=>window._dr=r&&r.d)}")
    await pg.wait_for_timeout(900); print('dado corrigido', await pg.evaluate("()=>window._dr"))
    # termina luta com mp gasto
    await pg.evaluate("()=>{UI.stack.length=0; for(const u of AR.u) if(u.lado==='p') u.mp=Math.round(u.mmp*0.3); for(const e of AR.u) if(e.lado==='e') e.hp=0; checarFim&&checarFim();}")
    await pg.wait_for_timeout(4000)
    for i in range(30):
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(150)
    print('grupo', await pg.evaluate("()=>G.grupo3.map(m=>m.id+':'+m.mp+'/'+m.mmp)"))
    await pg.evaluate("()=>{UI.stack.length=0; arena3({inimigos:['cao'],seed:4,bioma:'clareira'});}")
    await pg.wait_for_timeout(1000)
    print('luta2', await pg.evaluate("()=>AR.u.filter(u=>u.lado==='p').map(u=>u.id+':'+Math.round(u.mp)+'/'+u.mmp)"))
    print(errs[:4]); await b.close()
asyncio.run(main())
