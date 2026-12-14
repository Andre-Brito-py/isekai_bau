import asyncio
from playwright.async_api import async_playwright
from drag18b import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{Object.assign(G.flags,{onibus5:1,ruas31:1,dragFase18:4,casaBau6:1,coreto19:1,lore19:1,oficina6:1,lampioes5:1,avisoForm9b:1});G.flags.ofic6={feitos:{}};for(const k of ORD6)G.flags.ofic6.feitos[k]=1;V.fade=0;void vilaMapa3();}")
    await pg.wait_for_timeout(4000)
    r=await pg.evaluate("""()=>{const T=(f)=>{const a=performance.now();f();return +(performance.now()-a).toFixed(1)};
      return {construir:T(()=>vmConstruir()), npcs:T(()=>vmMontarNPCs()), construir2:T(()=>vmConstruir()), salvar:T(()=>salvar3()), saveLen: (localStorage.getItem(Object.keys(localStorage).find(k=>/t3|bau/i.test(k))||'')||'').length, keys:Object.keys(localStorage)}}""")
    print(r)
    await pg.evaluate("()=>{window.TT=[];const _t=tick;tick=function(){const a=performance.now();_t();TT.push(performance.now()-a);};}")
    await pg.wait_for_timeout(3000)
    print(await pg.evaluate("()=>{const a=TT.slice().sort((x,y)=>y-x);return [TT.length,a.slice(0,6).map(x=>+x.toFixed(1))]}"))
    await b.close()
asyncio.run(main())
