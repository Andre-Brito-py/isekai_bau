import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3500)
    u=await pg.evaluate("""()=>{const L=[];for(const k of ['tiago','rita'])for(const d of [[0,1],[1,0],[0,-1]])for(let f=0;f<4;f++)L.push((k==='tiago'?sprTiago3:sprRita3)(f*6,'',{dir:d,andando:true,st:{},lado:'p'}));
      const w=L.reduce((a,c)=>a+c.width+3,0),h=56;const c=mk(w,h),x=c.getContext('2d');x.fillStyle='#3a6a3a';x.fillRect(0,0,w,h);let X=0;for(const q of L){x.drawImage(q,X,h-q.height);X+=q.width+3;}return c.toDataURL()}""")
    open('anda13.png','wb').write(base64.b64decode(u.split(',')[1])); print(errs[:2]); await b.close()
asyncio.run(main())
