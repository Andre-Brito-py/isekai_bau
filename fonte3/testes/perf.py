import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(400); await pg.keyboard.press("KeyZ"); await pg.wait_for_timeout(600)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1};UI.stack.length=0; void arena3({inimigos:['cacador','cao','cao','besteiro'],seed:3,bioma:'clareira'});}")
    await pg.wait_for_timeout(2500)
    await pg.evaluate("""()=>{window.PT={}; const wrap=(n)=>{const f=window[n]; window[n]=function(){const t=performance.now(); const r=f.apply(this,arguments); PT[n]=(PT[n]||0)+performance.now()-t; return r;}}; ['drawArena3','desenhaUnidade3','fundoArena3','particulas3','tileTopo','meia','luz3','txt','poeira3'].forEach(n=>{try{wrap(n)}catch(e){}}); window.FR=0; const g=()=>{FR++; requestAnimationFrame(g)}; requestAnimationFrame(g);}""")
    await pg.wait_for_timeout(2000)
    print('idle', await pg.evaluate("()=>{const r={fr:FR}; for(const k in PT) r[k]=(PT[k]/FR).toFixed(2); for(const k in PT) PT[k]=0; FR=0; return r;}"))
    await pg.evaluate("""()=>{const u=AR.u.find(u=>u.id==='bau'); const D=alcance(u); const ks=Object.keys(D).filter(k=>D[k].c>=2); const [x,y]=ks[0].split(',').map(Number); window._w=andarAte(u, caminho(D,x,y), 0);}""")
    await pg.wait_for_timeout(600)
    print('walk', await pg.evaluate("()=>{const r={fr:FR}; for(const k in PT) r[k]=(PT[k]/FR).toFixed(2); return r;}"))
    await b.close()
asyncio.run(main())
