import asyncio
from playwright.async_api import async_playwright
from c7flow import SETUP
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    s=await pg.evaluate("""()=>{G.flags.faseVila3=3;G.flags.cidade8=1;G.flags.coreto19=1;G.flags.lampioes5=1;G.flags.bancada5=1;const P=vila3().pred=vila3().pred||{};Object.assign(P,{fogueira:1,forja:1,torre:1,ninho:1,relogio:1,palicada:1});vmConstruir();
     const L=VMG.t.map(r=>r.map(k=>({grama:'.',arv:'T',terra:',',agua:'~',ponte:'=',praca:'p',horta:'h'}[k]||'?')));
     for(const o of VMG.objs){for(let y=o.y;y<o.y+o.h;y++)for(let x=o.x;x<o.x+o.w;x++) if(L[y]&&L[y][x]!==undefined) L[y][x]=o.k[0].toUpperCase();}
     return VMW+'x'+VMH+'\\n'+L.map((r,i)=>String(i).padStart(2)+' '+r.join('')).join('\\n')}""")
    print(s); await b.close()
asyncio.run(main())
