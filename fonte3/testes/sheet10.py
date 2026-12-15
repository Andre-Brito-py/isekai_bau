import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(2500)
    d=await pg.evaluate("""()=>{const L=[sonambuloArt10(0,'',0),sonambuloArt10(1,'atk',2),notaArt10(0,''),pavioArt10(0,''),pavioArt10(0,'','jorge'),pavioArt10(0,'','livre'),caixaArt10(0,''),caixaArt10(1,'atk'),chaveArt10(0,''),adaArt10(0,''),lanternaArt10(0,''),remadoraArt10(0,''),remadoraArt10(0,'atk'),memoriaArt10(0,'pastel'),memoriaArt10(0,'mae'),memoriaArt10(0,'ponto'),memoriaArt10(0,'lume')];
      const z=4,c=document.createElement('canvas');c.width=L.reduce((s,i)=>s+i.width*z+8,0);c.height=90*z;const x=c.getContext('2d');x.fillStyle='#3a4a3a';x.fillRect(0,0,c.width,c.height);x.imageSmoothingEnabled=false;let ox=4;for(const i of L){x.drawImage(i,ox,c.height-i.height*z-4,i.width*z,i.height*z);ox+=i.width*z+8;}return c.toDataURL();}""")
    open('sheet10.png','wb').write(base64.b64decode(d.split(',')[1])); await b.close()
asyncio.run(main())
