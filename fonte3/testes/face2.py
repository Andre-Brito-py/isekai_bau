import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(4000)
    d=await pg.evaluate("""async()=>{ await carregarIA3(); const out=[];
      for (const f of ['','dragao','pandora']) { G.flags.formaDragao6=1;G.flags.formaPandora6=1;G.flags.forma6=f; syncForma6();
        for (const and of [true,false]) { const u={id:'bau',dir:[1,0],andando:and,st:{},lado:'p'}; const c=sprBau3(10,'',u); const esq=olhaEsq3(c,u); out.push([c,esq?true:false]); } }
      const z=2,cv=document.createElement('canvas');cv.width=out.reduce((s,[i])=>s+i.width*z+8,0);cv.height=Math.max(...out.map(([i])=>i.height))*z;const x=cv.getContext('2d');x.fillStyle='#3a4a3a';x.fillRect(0,0,cv.width,cv.height);x.imageSmoothingEnabled=false;let ox=4;
      for(const [i,flip] of out){ if(flip){x.save();x.translate(ox+i.width*z,0);x.scale(-1,1);x.drawImage(i,0,0,i.width*z,i.height*z);x.restore();} else x.drawImage(i,ox,0,i.width*z,i.height*z); ox+=i.width*z+8;}
      return cv.toDataURL();}""")
    open('face2.png','wb').write(base64.b64decode(d.split(',')[1])); await b.close()
asyncio.run(main())
