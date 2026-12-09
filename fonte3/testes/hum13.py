import asyncio, base64
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':844,'height':390})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3500)
    u=await pg.evaluate("""()=>{const L=[];for(const k of ['iolanda','tico','guarda','feira','durgo','hilda'])for(const d of [[0,1],[1,0],[0,-1]]){for(let f=0;f<4;f++)L.push(sprGente12({p:k,dir:d,mov:true,passo:f*5,fase:0},0));}
      L.push(sprLume3(0,'',{dir:[0,1],andando:false,st:{},lado:'p'}));
      const w=Math.min(1200,L.reduce((a,c)=>a+c.width+3,0)),rows=Math.ceil(L.reduce((a,c)=>a+c.width+3,0)/1200)+1,h=40*rows;const c=mk(1200,h),x=c.getContext('2d');x.fillStyle='#6a6478';x.fillRect(0,0,1200,h);let X=0,Y=0;for(const q of L){if(X+q.width>1200){X=0;Y+=40;}x.drawImage(q,X,Y+38-q.height);X+=q.width+3;}return c.toDataURL()}""")
    open('hum13.png','wb').write(base64.b64decode(u.split(',')[1])); await b.close()
asyncio.run(main())
