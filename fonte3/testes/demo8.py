import asyncio
from playwright.async_api import async_playwright
SETUP = "()=>{aplicarHer2(HER2_PADRAO);G.her2.evoLume='lareira';G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutTiago3:1,tutArena3:1};UI.stack.length=0;}"
async def nova(pg, inim, seed=5, bioma='bosque'):
    await pg.evaluate("([i,s,b])=>{UI.stack.length=0; if(AR&&AR.res){AR.res('win');} AR=null; MG7.ps.length=0; MG7.fx.length=0; MG7.decal.length=0; arena3({inimigos:i,seed:s,bioma:b});}", [inim, seed, bioma])
    await pg.wait_for_timeout(900)
    await pg.evaluate("()=>{UI.stack.length=0; AR.vez=null; AR.msg.length=0;}")
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await b.new_page(viewport={'width':1280,'height':580}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate(SETUP)
    # 1) estados no corpo
    await nova(pg, ['cacador','cao','javali'])
    await pg.evaluate("""()=>{ const E=AR.u.filter(q=>q.lado==='e'), P=AR.u.filter(q=>q.lado==='p');
      const pos=[[9,3],[11,4],[9,5],[5,3],[5,5],[6,4]]; [...E,...P].forEach((u,i)=>{ if(pos[i]){u.x=pos[i][0];u.y=pos[i][1];} for(const [dx,dy] of [[0,0]]) AR.m[u.y][u.x].t='grama'; });
      E[0].st.congelado=2; E[1].st.queimando=2; E[1].st.marcado=2; E[2].st.tonto=2; E[2].st.enraizado=2;
      P[0].st.selado=1; P[0].st.grito=2; P[1].st.vela=1; P[1].st.regen=3; P[2] && (P[2].st.sono=2, P[2].st.molhado=2); }""")
    await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path='d8_estados.png')
    # 2) eletrocutado + água conduzindo
    await nova(pg, ['cacador','cao'], 7, 'bosque')
    await pg.evaluate("""()=>{ const e=AR.u.find(q=>q.lado==='e'), u=AR.u.find(q=>q.id==='bau'); u.x=4;u.y=4; e.x=9;e.y=4; e.st.molhado=2;
      for(let y=2;y<=6;y++) for(let x=8;x<=11;x++){ if(!(x===9&&y===4)) AR.m[y][x].t='agua'; } AR.m[4][9].t='grama';
      u.ap=9;u.mp=999; AR.vez=u; window._p=lancarPagina3(u,{e1:'faisca',f:'dardo',t:'m',m:null},9,4); }""")
    await pg.wait_for_timeout(1750); await pg.locator('#screen').screenshot(path='d8_eletro.png')
    await pg.wait_for_timeout(2500)
    # 3) mordida do baú + 4) quadro de impacto
    await nova(pg, ['javali','cao'], 8, 'bosque')
    await pg.evaluate("()=>{ const e=AR.u.find(q=>q.lado==='e'), u=AR.u.find(q=>q.id==='bau'); u.x=6;u.y=4; e.x=7;e.y=4; AR.m[4][7].t='grama'; AR.vez=u; window._g=golpe(u,e,1); }")
    await pg.wait_for_timeout(90); await pg.locator('#screen').screenshot(path='d8_mordida.png')
    await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{ const e=AR.u.find(q=>q.lado==='e'&&q.hp>0), u=AR.u.find(q=>q.id==='bau'); AR.vez=u; AR.crit7=true; TIPO3='fisico'; dano(e, 80, '#fff', {}); }")
    await pg.wait_for_timeout(60); await pg.locator('#screen').screenshot(path='d8_critico.png')
    await pg.wait_for_timeout(800)
    # 5) desfeito em pixels
    await pg.evaluate("()=>{ const e=AR.u.filter(q=>q.lado==='e'&&q.hp>0).pop(); TIPO3='fisico'; dano(e, 99999, '#fff', {}); }")
    await pg.wait_for_timeout(160); await pg.locator('#screen').screenshot(path='d8_pixels.png')
    await pg.wait_for_timeout(1500)
    # 6) vento espalhando o fogo
    await nova(pg, ['cacador','cao'], 9, 'bosque')
    await pg.evaluate("""()=>{ const e=AR.u.find(q=>q.lado==='e'), u=AR.u.find(q=>q.id==='bau'); u.x=3;u.y=4; e.x=10;e.y=4; e.st.queimando=2;
      for(let y=2;y<=6;y++) for(let x=8;x<=12;x++){ if(x===10&&y===4) continue; AR.m[y][x].t=(x+y)%2?'arvore':'grama'; } acender3(9,4); acender3(11,3); acender3(10,5);
      u.ap=9;u.mp=999; AR.vez=u; window._p=lancarPagina3(u,{e1:'vento',f:'dardo',t:'g',m:null},10,4); }""")
    await pg.wait_for_timeout(2300); await pg.locator('#screen').screenshot(path='d8_vento.png')
    await pg.wait_for_timeout(2500); await pg.locator('#screen').screenshot(path='d8_vento2.png')
    # 7) seiva fazendo brotar árvores em cratera
    await nova(pg, ['cacador'], 10, 'bosque')
    await pg.evaluate("""()=>{ const e=AR.u.find(q=>q.lado==='e'), u=AR.u.find(q=>q.id==='bau'); u.x=3;u.y=4; e.x=10;e.y=4;
      for(let y=2;y<=6;y++) for(let x=8;x<=12;x++){ if(x===10&&y===4) continue; AR.m[y][x].t=(x*3+y)%3?'cratera':'queimada'; }
      u.ap=9;u.mp=999; AR.vez=u; window._p=lancarPagina3(u,{e1:'seiva',f:'dardo',t:'g',m:null},10,4); }""")
    await pg.wait_for_timeout(1900); await pg.locator('#screen').screenshot(path='d8_seiva1.png')
    await pg.wait_for_timeout(3000); await pg.locator('#screen').screenshot(path='d8_seiva2.png')
    print('sons', await pg.evaluate("()=>{const r=[]; for(const n of ['circulo','disparo','boom','gelo','cipo','trovao','sombra','areia','cristal','canto','ceu','vento','vao','tronco','pedra','zap','estilhaco','vapor','fogareu','mordida','impacto','desfaz']){try{sfx7(n,100);r.push(n)}catch(e){r.push(n+':ERRO '+e.message)}} return [!!AU.ctx, r.join(' ')]}"))
    print(errs[:4]); await b.close()
asyncio.run(main())
