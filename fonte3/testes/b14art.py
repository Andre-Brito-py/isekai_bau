import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3500)
    u=await pg.evaluate("""()=>{const L=[];for(const k of ['ourico','corvo','lagarto','morcego','raposa','besouro'])for(const s of ['','atk'])L.push(INIM3[k].spr(0,s));
      const c=mk(L.reduce((a,c)=>a+c.width+6,0),30),x=c.getContext('2d');x.fillStyle='#4a7a3a';x.fillRect(0,0,c.width,30);let X=0;for(const q of L){x.drawImage(q,X,28-q.height);X+=q.width+6;}return c.toDataURL()}""")
    open('b14art.png','wb').write(base64.b64decode(u.split(',')[1])); await b.close()
asyncio.run(main())
