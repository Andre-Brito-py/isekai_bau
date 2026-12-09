import asyncio, base64, sys
from playwright.async_api import async_playwright
ks=sys.argv[1].split(','); OUT=sys.argv[2]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    d=await pg.evaluate("""(ks)=>{const out=mk(1400,300),x=out.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#4a6a4a';x.fillRect(0,0,1400,300);
      let cx=10; for(const k of ks){const c=INIM3[k].spr(0,''); const s=Math.min(4, 280/c.height); x.drawImage(c,cx,10,c.width*s,c.height*s); cx+=c.width*s+20;} return out.toDataURL()}""", ks)
    open(OUT,'wb').write(base64.b64decode(d.split(',')[1]))
    await b.close()
asyncio.run(main())
