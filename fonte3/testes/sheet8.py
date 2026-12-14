import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(2500)
    d=await pg.evaluate("""()=>{const L=[marujoSalArt8(0,''),marujoSalArt8(1,'atk'),bruxaSalArt8(0,''),bruxaSalArt8(1,'atk'),imediatoArt8(0,''),almiranteArt8(0,''),almiranteArt8(1,'atk'),medusaArt8(0,''),medusaArt8(2,''),caranguejoArt8(0,''),caranguejoArt8(1,'atk'),gaivotaArt8(0,''),gaivotaArt8(1,''),dobradorArt8(0,''),dobradorArt8(1,'',true)];
      const z=4,c=document.createElement('canvas');c.width=L.reduce((s,i)=>s+i.width*z+8,0);c.height=60*z;const x=c.getContext('2d');x.fillStyle='#3a4a3a';x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;let ox=4;for(const i of L){x.drawImage(i,ox,c.height-i.height*z-4,i.width*z,i.height*z);ox+=i.width*z+8;}return c.toDataURL();}""")
    open('sheet8.png','wb').write(base64.b64decode(d.split(',')[1])); await b.close()
asyncio.run(main())
