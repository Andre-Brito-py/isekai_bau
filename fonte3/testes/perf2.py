import asyncio
from playwright.async_api import async_playwright
from drag18b import SETUP
STEPS=[('vale',"()=>{G.flags.onibus5=1;G.flags.ruas31=1;G.flags.dragFase18=4;V.fade=0;void vilaMapa3();}"),
('arena',"()=>{UI.stack.length=0;V.fade=0;void arena3({inimigos:['batedor17','escriba17','cantora17','vespa17'],bioma:'clareira',seed:31,hora:11*60,vidro:true});}"),
('arena2',"()=>{UI.stack.length=0;AR=null;V.fade=0;void arena3({inimigos:['sinoSelado'],bioma:'pedreira',seed:5,hora:12*60});}"),
('copa',"()=>{UI.stack.length=0;AR=null;V.fade=0;void copa17();}"),
('auren',"()=>{UI.stack.length=0;CID12.ativo=false;V.fade=0;void list({title:'Auren — Avenida',items:[{k:'volta',label:'Voltar'},{k:'loja',label:'Loja'}]});}"),
('orla',"()=>{UI.stack.length=0;CID12.ativo=false;V.fade=0;void orla17();}")]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{window.TT=[];const _t=tick;tick=function(){const a=performance.now();_t();TT.push(performance.now()-a);};}")
    cdp=await pg.context.new_cdp_session(pg)
    for nm,js in STEPS:
      await pg.evaluate("()=>{TT.length=0;}")
      await cdp.send('Profiler.enable'); await cdp.send('Profiler.start')
      await pg.evaluate(js)
      for i in range(10): await pg.wait_for_timeout(250); await pg.keyboard.press('ArrowRight')
      prof=(await cdp.send('Profiler.stop'))['profile']
      tt=await pg.evaluate("()=>{const a=TT.slice();const s=a.slice().sort((x,y)=>y-x);return [a.length,s.slice(0,5).map(x=>+x.toFixed(1)), a.filter(x=>x>30).length]}")
      nodes={n['id']:n for n in prof['nodes']}; self={}
      for s,d in zip(prof['samples'],prof['timeDeltas']):
        cf=nodes[s]['callFrame']; k=(cf['functionName'] or '(anon)')+':%d'%cf['lineNumber']; self[k]=self.get(k,0)+d
      top=[(k,round(v/1000)) for k,v in sorted(self.items(),key=lambda x:-x[1]) if not k.startswith('(idle')][:8]
      print(nm, 'ticks',tt[0],'maiores',tt[1],'>30ms:',tt[2]); print('   ',top)
    await b.close()
asyncio.run(main())
