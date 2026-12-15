import asyncio
from playwright.async_api import async_playwright
from c7flow import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate("()=>{window.KILLMS=999999;Object.assign(G.flags,{c5Fim3:1,c5Amp3:1,sinoFim11:1,nomeSino11:'Badaró',c8Fim:1,cidade8:1,c9Fim:1});UI.stack.length=0;V.fade=0;vmConstruir();vmMontarNPCs();}")
    print(await pg.evaluate("()=>Object.keys(window).filter(k=>/^vm[A-Z]/.test(k)&&typeof window[k]==='function').slice(0,40).join(' ')"))
    print(await pg.evaluate("()=>typeof VM!=='undefined'?[V.scene, VM.npcs&&VM.npcs.map(n=>n.k+(n.sumiu?'(s)':'')+'@'+Math.round(n.x/16)+','+Math.round(n.y/16)).join(' ')]:'noVM'"))
    await pg.evaluate("()=>{G.hora3=0*1440+15*60; vmConstruir(); vmMontarNPCs(); VM.px=22*16+8; VM.py=23*16; cena3(t=>{VM.tk++; for(const n of VM.npcs) vmAtualizaNPC(n); vmDesenha(t);},[]);}")
    await pg.wait_for_timeout(14000); await pg.screenshot(path='vila10.png')
    print(await pg.evaluate("()=>{const a=VM.npcs.find(n=>n.k==='amp'), s=VM.npcs.find(n=>n.k==='sino'); const ca=vmSprNPC(a,10), cs=vmSprNPC(s,10); const z0=0;const g=cs.getContext('2d').getImageData(0,0,cs.width,cs.height).data;let n=0;for(let i=3;i<g.length;i+=4)if(g[i])n++; return [a.sumiu,s.sumiu, ca&&ca.width, cs&&cs.width+'x'+cs.height, n, s.x,s.y,a.x,a.y, VM.npcs.indexOf(s), VM.npcs.length]}"))
    print(errs[:3]); await b.close()
asyncio.run(main())
