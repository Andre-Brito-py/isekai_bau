import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    url=await pg.evaluate("""()=>{const els=['brasa','geada','faisca','luz','ambar'];const Z=3;const c=document.createElement('canvas');c.width=1500;c.height=1900;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#3a4a3a';x.fillRect(0,0,c.width,c.height);
      let y=10; for(const el of els){let xx=10; const a0=filhoteArtBase18(0,el,'',1); x.drawImage(a0,xx,y+ (110*Z/3)-a0.height*Z,a0.width*Z,a0.height*Z); xx+=a0.width*Z+20;
        for(const fz of [2,3,4]){ for (const est of ['', fz===4?'atk':'']) { if (est==='' && fz===4 && xx>1200) continue; const a=dragaoArt18(fz,0,el,est); x.drawImage(a,xx,y+ 360-a.height*Z,a.width*Z,a.height*Z); xx+=a.width*Z+20; if(fz<4) break; } }
        y+=370; }
      return c.toDataURL();}""")
    open('drag18_sheet.png','wb').write(base64.b64decode(url.split(',')[1])); print(errs[:3]); await b.close()
asyncio.run(main())
