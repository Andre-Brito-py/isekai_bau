import asyncio, sys
VW,VH,PRE=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':VW,'height':VH})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:400]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Init3:1,c2Nome3:1,c2Exp3:1};G.hora3=10*60;vila3().nome='Vale do Baú';UI.stack.length=0;V.fade=0;}")
    # conectividade
    print(await pg.evaluate("""()=>{ const out={}; for(const k of ['bosque','pedreira','estrada']){ let bad=0, badSpot=0; for(let s=1;s<=300;s++){ const M=gerarExp7(k,s*7919);
        const sol=(x,y)=>solido7(M,x,y); const seen=new Set(), Q=[[1,M.py[1]]]; seen.add(1+','+M.py[1]);
        while(Q.length){const [x,y]=Q.shift(); for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy; if(nx<0||nx>=EXW7||ny<0||ny>=EXH7||sol(nx,ny)) continue; const key=nx+','+ny; if(seen.has(key)) continue; seen.add(key); Q.push([nx,ny]);}}
        if(![...seen].some(q=>+q.split(',')[0]>=EXW7-7)) bad++;
        for(const o of M.objs){ if(o.tipo==='camp') continue; const near=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[0,2],[1,1],[-1,1]].some(([dx,dy])=>seen.has((o.x+dx)+','+(o.y+dy))); if(!near) badSpot++; } }
      out[k]=[bad,badSpot]; } return JSON.stringify(out); }"""))
    # jogar: luta falsa
    await pg.evaluate("()=>{ window._lutas=[]; lutaVila3=async cfg=>{ window._lutas.push(cfg.inimigos.join('+')); return 'win'; }; void expedicao3('bosque'); }")
    await pg.wait_for_timeout(1800)
    for i in range(6): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(250)
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=PRE+'_e1.png'); print('e1', errs[:3], await pg.evaluate("()=>[!!EX7, V.scene, UI.stack.map(w=>w.type)]"))
    # andar um pouco para a direita
    await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(1500); await pg.keyboard.up('ArrowRight')
    await pg.locator('#screen').screenshot(path=PRE+'_e2.png')
    # ir até o obstáculo
    await pg.evaluate("()=>{ const o=EX7.M.objs.find(q=>q.tipo==='obst'); EX7.px=(o.x-1)*16+6; EX7.py=(o.y+1)*16+4; EX7.dir=[1,0]; for(const p of EX7.M.pats) p.ativo=false; }")
    await pg.wait_for_timeout(500); await pg.locator('#screen').screenshot(path=PRE+'_e3.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(1500); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.locator('#screen').screenshot(path=PRE+'_e4.png')
    await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(500)
    for i in range(12): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
    await pg.locator('#screen').screenshot(path=PRE+'_e5.png')
    print('obst', await pg.evaluate("()=>EX7 && [EX7.M.objs.find(q=>q.tipo==='obst').ativo, JSON.stringify(EX7.ganho)]"))
    # noite
    await pg.evaluate("()=>{ EX7.noite=true; const p=EX7.M.pats[1]; p.ativo=true; p.x=EX7.px+60; p.y=EX7.py; }")
    await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path=PRE+'_e6.png')
    await pg.wait_for_timeout(2500)
    for i in range(4): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
    print('lutas', await pg.evaluate("()=>window._lutas"))
    # acampamento
    await pg.evaluate("()=>{ EX7.noite=false; EX7.px=(EXW7-7)*16; EX7.py=7*16+4; }")
    await pg.wait_for_timeout(1500)
    for i in range(8): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400)
    await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path=PRE+'_e7.png')
    print('fim', await pg.evaluate("()=>[!!EX7, window._lutas, JSON.stringify(vila3().mat), G.hora3]"))
    print(errs[:4]); await b.close()
asyncio.run(main())
