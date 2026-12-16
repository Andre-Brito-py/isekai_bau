import asyncio,json
from c30flow import SETUP
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    r=await pg.evaluate("""()=>{const F=G.flags;Object.assign(F,{c7Fim:true,c8Fim:true,cidade8:true,faseVila3:3,oficina6:true,tampa29:true,nomeTampa29:'Pipoca',casaBau6:true,onibus5:true,ruas31:true,com9Intro:true,lampioes5:true,bancada5:true});
      const V=vila3();V.pred=V.pred||{};for(const k of ['fogueira','palicada','torre','forja','ninho','relogio','horta','coreto','viveiro'])V.pred[k]=1;
      try{G.onibus3=G.onibus3||{};}catch(e){}
      vmConstruir(); VM.npcs=null; return {W:VMW,H:VMH,objs:VMG.objs.filter(o=>o.k!=='estaca').map(o=>[o.k,o.x,o.y,o.w,o.h])};}""")
    print(json.dumps(r))
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text[:200]) if m.type=='error' else None)
    await pg.evaluate("()=>{V.fade=0;window.SE=sede3();}")
    for i in range(40):
      await pg.wait_for_timeout(200)
      if await pg.evaluate("()=>UI.stack.length"): await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{G.hora3=11*60;VM.npcs=null;vmMontarNPCs();}")
    for k in ['ArrowRight','ArrowDown','ArrowLeft']:
      await pg.keyboard.down(k); await pg.wait_for_timeout(900); await pg.keyboard.up(k)
    await pg.wait_for_timeout(800); await pg.locator('#screen').screenshot(path='tp_vila.png')
    print(await pg.evaluate("()=>VM.npcs.filter(n=>n.k==='tampa38'||n.k==='filhote').map(n=>[n.k,Math.round(n.x),Math.round(n.y),n.sumiu])"), await pg.evaluate("()=>[VM.px,VM.py]"))
    # casa à noite
    await pg.evaluate("()=>{FL40=[];const _s=say;say=function(t,w){FL40.push((w||'')+': '+String(t).slice(0,60));return _s.apply(this,arguments)}; G.flags.c7Fim=true; G.flags.sabreFica3=true; window.KILLMS=1500; const M=vila3().mat; M.madeira=40;M.pedra=20;M.ferro=9;}")
    async def run(js, n=90, shot=None):
      await pg.evaluate("()=>{window.D40=0;("+js+")().then(()=>D40=1,e=>{FL40.push('ERR '+e);D40=1})}")
      for i in range(n):
        await pg.wait_for_timeout(200)
        if await pg.evaluate("()=>D40"): break
        u=await pg.evaluate("()=>UI.stack.map(w=>w.type).join('|')")
        if shot and i==shot: await pg.locator('#screen').screenshot(path=f'a40_{shot}_{js[-12:-2].replace("'",'')}.png')
        if 'dialog' in u or 'list' in u: await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{G.flags.ot40=2;G.hora3=22*60;}")
    await pg.evaluate("()=>{window.D40=0;luneta40().then(()=>D40=1,e=>{FL40.push('ERR '+e);D40=1})}")
    for i in range(300):
      await pg.wait_for_timeout(200)
      st=await pg.evaluate("()=>[D40,V.scene,UI.stack.map(w=>w.type+':'+(w.o&&w.o.title||'')).join('|'),AR&&AR.rodada,AR&&AR.u.filter(u=>u.lado==='e').map(u=>u.hp).join(','),G.flags.ot40]")
      if i%10==0: print(i,st); await pg.locator('#screen').screenshot(path=f'lun_{i:03d}.png')
      if st[0]: break
      if 'dialog' in st[2] or 'list' in st[2] or 'panel' in st[2]: await pg.keyboard.press('KeyZ')
    for rep in range(2):
      await pg.evaluate("()=>{window.D40=0;vmFalar({k:'sabre',x:VM.px,y:VM.py,dir:[0,1]}).then(()=>D40=1,e=>{FL40.push('ERR '+e);D40=1})}")
      for i in range(300):
        await pg.wait_for_timeout(200)
        st=await pg.evaluate("()=>[D40,V.scene,UI.stack.map(w=>w.type).join('|')]")
        if i==30 and rep==0: await pg.locator('#screen').screenshot(path='ter40.png')
        if st[0]: break
        if 'dialog' in st[2] or 'list' in st[2] or 'panel' in st[2]: await pg.keyboard.press('KeyZ')
      print('te', await pg.evaluate("()=>[G.flags.te40, eq3().inv.faca40, tecsDe3(G.grupo3.find(m=>m.id==='bau')).includes('cacadora40')]"))
    await pg.evaluate("()=>{VMG.sig=null;V.fade=0;UI.stack.length=0;window.SE=sede3()}"); await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>{const o=VMG.objs.find(o=>o.k==='tenda');VM.px=(o.x+2)*16;VM.py=(o.y+5)*16;G.hora3=21*60}"); await pg.wait_for_timeout(800)
    await pg.locator('#screen').screenshot(path='obs40.png')
    print(await pg.evaluate("()=>FL40.slice(-6)"))
    print(errs[:3])
    await b.close()
asyncio.run(main())
