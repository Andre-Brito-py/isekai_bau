import asyncio, sys
from playwright.async_api import async_playwright
from drag18b import SETUP
from perf import SCEN
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP); await pg.evaluate(SCEN[sys.argv[1]]); await pg.wait_for_timeout(2500)
    cdp=await pg.context.new_cdp_session(pg); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval',{'interval':200}); await cdp.send('Profiler.start')
    await pg.wait_for_timeout(4000); prof=(await cdp.send('Profiler.stop'))['profile']
    nodes={n['id']:n for n in prof['nodes']}; par={}
    for n in prof['nodes']:
      for c in n.get('children',[]): par[c]=n['id']
    incl={}
    for s,d in zip(prof['samples'],prof['timeDeltas']):
      seen=set(); x=s
      while x is not None:
        cf=nodes[x]['callFrame']; k=(cf['functionName'] or '(anon)')+':%d'%cf['lineNumber']
        if k not in seen: incl[k]=incl.get(k,0)+d; seen.add(k)
        x=par.get(x)
    for k,v in sorted(incl.items(),key=lambda x:-x[1])[:28]: print('%-36s %5.0fms'%(k,v/1000))
    await b.close()
asyncio.run(main())
