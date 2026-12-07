import asyncio, time, sys
from playwright.async_api import async_playwright
ESC = sys.argv[1] if len(sys.argv)>1 else '0'
MODO = sys.argv[2] if len(sys.argv)>2 else 'a'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':960,'height':540})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("""([esc,modo])=>{window._modo=modo;aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:3,c2Estudo3:1,c2Ataque3:1,c2Ovo3:1,c2Fim3:1,c2FimCard3:1,sabreFica3:1,c3Ovo3:1,c3Tiago3:1,c3Fim3:1};
      G.hora3=9*60;vila3().nome='Vale do Baú';vila3().pred={fogueira:1,palicada:1,torre:1,forja:1};vila3().mat={madeira:10,pedra:5,ferro:3,couro:2};G.cobres3=300;UI.stack.length=0;
      if(!G.grupo3.find(m=>m.id==='tiago')) entraTiago3&&entraTiago3();
      ovo3().calor=80; ovo3().af.geada+=4;
      // escolhas na travessia: esc = string de índices
      window._esc=esc.split('').map(Number); const _l=list; window.list=list=function(o){ if(o&&o.title==='Para onde?'&&_esc.length){ const i=_esc.shift(); return Promise.resolve(i);} return _l.apply(this,arguments); };
      window._fase='ini';
      window._p=(async()=>{
        if(window._modo==='c5'){ Object.assign(G.flags,{c4Init3:1,c4Rachou3:1,c4Brann3:1,c4Chegou3:1,c4Calor3:1,c4Palavra3:2,c4Forca3:1,c4Nasceu3:1,c4Cinza3:1,c4Fim3:1,c4FimCard3:1,c3Aceitou3:'titulo'}); nasceFilhote3('Tição'); G.flags.filhote3=1;
          _fase='batizar'; await c5Batizar3(); _fase='auren'; await c5Auren3(); _fase='cis'; await c5Cisterna3(); if(!G.flags.c5Amp3){_fase='cis2'; await c5Cisterna3();} _fase='fim'; await fimCap5_3(); _fase='done'; return; }
        if(window._modo==='b'){ Object.assign(G.flags,{c4Init3:1,c4Rachou3:1,c4Brann3:1,c4Chegou3:1}); G.trav3={no:'F',feitos:['S'],fog:'S',pv:{}}; _fase='ninho'; await c4Ninho3(); _fase='done'; return; }
        _fase='rachou';await c4Rachou3();_fase='passo';await c4Passo3();_fase='done';
      })().catch(e=>{window._err=String(e.stack||e)});}""", [ESC,MODO])
    shots={}; t0=time.time(); n=0
    LIM=int(sys.argv[3]) if len(sys.argv)>3 else 500
    while time.time()-t0<LIM:
      fase,scene,ar,err,no=await pg.evaluate("()=>[_fase,V.scene,!!AR,window._err||'',G.cis5?G.cis5.no:(G.trav3?G.trav3.no:'-')]")
      if err: print('ERR',err); break
      if fase=='done': break
      key=fase+'_'+scene+'_'+no
      if key not in shots and scene in('cena','card3'):
        await pg.wait_for_timeout(700); await pg.locator('#screen').screenshot(path=f'c4_{ESC}{MODO}_{len(shots)}_{fase}_{no}.png'); shots[key]=1
      ttl=await pg.evaluate("()=>{const w=UI.stack[UI.stack.length-1];return w&&w.title||''}")
      if ttl=='Para onde?' and ('map'+no) not in shots:
        await pg.wait_for_timeout(600); await pg.locator('#screen').screenshot(path=f'c4_{ESC}_map_{no}.png'); shots['map'+no]=1
      if await pg.evaluate("()=>!OV.hidden && !!document.querySelector('#ti')"):
        await pg.wait_for_timeout(300); await pg.locator('#screen').screenshot(path=f'c4_{ESC}_nome.png'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(300); continue
      if ar and scene=='arena' and not await pg.evaluate('()=>!!AR.fimFeito'):
        await pg.wait_for_timeout(1500); n+=1; await pg.locator('#screen').screenshot(path=f'c4_{ESC}{MODO}_arena{n}.png')
        print('arena',n,fase,no,await pg.evaluate("()=>AR.u.map(u=>u.lado+':'+u.id+':'+u.hp)"))
        await pg.evaluate("()=>{if(!AR.fimFeito){for(const u of AR.u) if(u.lado==='e') u.hp=0; checarFim();}}")
        for _ in range(14):
          await pg.wait_for_timeout(250); await pg.keyboard.press('KeyZ')
          if not await pg.evaluate("()=>!!AR"): break
        continue
      await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(80)
    print('fim', await pg.evaluate("()=>[_fase, JSON.stringify(G.trav3), JSON.stringify(G.grupo3.map(m=>m.id+':'+m.lv+':'+(m.nome||''))), Object.keys(G.flags).filter(k=>k.startsWith('c5')||k=='nomeAmp3'||k=='faseVila3').map(k=>k+'='+G.flags[k]).join(',')]"))
    print('errs', errs[:5])
    print('stack', await pg.evaluate("()=>[V.scene, UI.stack.map(w=>w.title||w.k||Object.keys(w).join('/')).join(' | ')]"))
    await pg.locator('#screen').screenshot(path='c4_stuck.png')
    await b.close()
asyncio.run(main())
