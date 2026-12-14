import asyncio, sys
from playwright.async_api import async_playwright
from drag18b import SETUP
async def prof_step(pg,cdp,nm,js,keys=30):
  await pg.evaluate("()=>{TT.length=0;}")
  await cdp.send('Profiler.enable'); await cdp.send('Profiler.start')
  await pg.evaluate(js)
  for i in range(keys): await pg.wait_for_timeout(250); await pg.keyboard.press('KeyZ')
  prof=(await cdp.send('Profiler.stop'))['profile']
  tt=await pg.evaluate("()=>{const a=TT.slice().sort((x,y)=>y-x);return [TT.length,a.slice(0,6).map(x=>+x.toFixed(0)),TT.filter(x=>x>50).length]}")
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
  top=[(k,round(v/1000)) for k,v in sorted(incl.items(),key=lambda x:-x[1]) if not k.startswith('(')][:22]
  print('==',nm,'ticks',tt); print('  ',top)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{onibus5:1,ruas31:1,dragFase18:4,casaBau6:1,coreto19:1,lore19:1,oficina6:1,lampioes5:1,avisoForm9b:1});G.flags.ofic6={feitos:{lente:1,roda:1},atual:{k:'engrenagem',fim:0}};V.fade=0;void vilaMapa3();}")
    await pg.wait_for_timeout(3000)
    cdp=await pg.context.new_cdp_session(pg)
    await cdp.send('Emulation.setCPUThrottlingRate',{'rate':4})
    await pg.evaluate("()=>{window.TT=[];const _t=tick;tick=function(){const a=performance.now();_t();TT.push(performance.now()-a);};}")
    await prof_step(pg,cdp,'descansar+invencao',"()=>{VM.acao={tipo:'obj',o:{k:'__x'}};void (async()=>{await descansar3();})();}",40)
    await prof_step(pg,cdp,'vale depois',"()=>{}",12)
    await b.close()
if __name__=="__main__": asyncio.run(main())
