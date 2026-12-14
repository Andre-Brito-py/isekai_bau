import asyncio, json, sys
from playwright.async_api import async_playwright
from drag18b import SETUP
SCEN={
 'vale':"()=>{G.flags.onibus5=1;G.flags.ruas31=1;G.flags.dragFase18=4;G.flags.lampioes5=1;V.fade=0;void vilaMapa3();}",
 'valeNoite':"()=>{G.hora3=Math.floor(G.hora3/1440)*1440+21*60;V.fade=0;void vilaMapa3();}",
 'auren':"()=>{V.fade=0;void list({title:'Auren — Bairro Baixo',items:[{k:'volta',label:'Voltar'},{k:'loja',label:'Loja'}]});}",
 'copa':"()=>{V.fade=0;void copa17();}",
 'arena':"()=>{V.fade=0;void arena3({inimigos:['batedor17','escriba17','cantora17','vespa17','cervo17'],bioma:'clareira',seed:31,hora:11*60,vidro:true});}",
 'arenaNoite':"()=>{V.fade=0;void arena3({inimigos:['capanga','capanga','cao','cao'],bioma:'clareira',seed:3,hora:22*60});}",
}
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--disable-gpu']); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{window.TT=[];const _t=tick;tick=function(){const a=performance.now();_t();TT.push(performance.now()-a);};}")
    cdp=await pg.context.new_cdp_session(pg)
    for nm in (sys.argv[1:] or SCEN.keys()):
      await pg.evaluate("()=>{UI.stack.length=0;AR=null;CID12.ativo=false;}")
      await pg.evaluate(SCEN[nm]); await pg.wait_for_timeout(2500)
      if nm.startswith('arena'):
        for k in range(3): await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(300)
      await pg.evaluate("()=>{TT.length=0;}")
      await cdp.send('Profiler.enable'); await cdp.send('Profiler.start')
      await pg.wait_for_timeout(4000)
      prof=(await cdp.send('Profiler.stop'))['profile']
      tt=await pg.evaluate("()=>{const a=TT.slice().sort((x,y)=>x-y);return [a.length, a.reduce((s,x)=>s+x,0)/a.length, a[Math.floor(a.length*0.5)], a[Math.floor(a.length*0.95)], a[a.length-1]]}")
      # self time per function
      nodes={n['id']:n for n in prof['nodes']}; self={}
      dt=prof['timeDeltas']; samples=prof['samples']
      for s,d in zip(samples,dt):
        n=nodes[s]; cf=n['callFrame']; k=cf['functionName'] or '(anon)'; k+=':%d'%cf['lineNumber']; self[k]=self.get(k,0)+d
      top=sorted(self.items(),key=lambda x:-x[1])[:12]
      print(f"== {nm}: ticks={tt[0]} media={tt[1]:.2f}ms p50={tt[2]:.2f} p95={tt[3]:.2f} max={tt[4]:.1f}")
      for k,v in top: print('   %-40s %.0fms'%(k,v/1000))
    print(errs[:3]); await b.close()
if __name__=="__main__": asyncio.run(main())
