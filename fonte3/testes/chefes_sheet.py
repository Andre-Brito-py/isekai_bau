import asyncio, base64, sys
from playwright.async_api import async_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else 'chefes_antes.png'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    d=await pg.evaluate("""()=>{const ks=['sabre','bauPedagio','leiloeiro','wyrm','sarca','cinza','sentinela','kaarvo','ampulheta','faroleiro','leviata','ancora','fundidor','vesper6','lanterna6'];
      const out=mk(1400,560),x=out.getContext('2d');x.imageSmoothingEnabled=false;x.fillStyle='#4a6a4a';x.fillRect(0,0,1400,560);
      ks.forEach((k,i)=>{const e=INIM3[k]; const cx=10+(i%8)*172, cy=10+Math.floor(i/8)*270; for(const [j,est,t] of [[0,'',0],[1,'atk',40]]){let c=e.spr(t,est); if(!c) continue; const s=Math.min(2, 160/c.width, 120/c.height); x.drawImage(c,cx+(j? 0:0),cy+j*125,c.width*s,c.height*s);} x.fillStyle='#fff';x.font='11px monospace';x.fillText(k,cx,cy+262);});
      return out.toDataURL()}""")
    open(OUT,'wb').write(base64.b64decode(d.split(',')[1]))
    await b.close()
asyncio.run(main())
