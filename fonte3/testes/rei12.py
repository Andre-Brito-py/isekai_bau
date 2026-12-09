import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,c2Fim3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1,tutEngolir3:1,tutDomador3:1};G.criaturas=[];UI.stack.length=0;vila3(); void arena3({inimigos:['javali','cacador'],bioma:'campo',seed:3,hora:12*60,forca7:2,mini7:{id:'javali',nome:'Javali-Rei',hp:4.5}});}")
    for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0}"); await pg.wait_for_timeout(300)
    await pg.locator('#screen').screenshot(path='rei12_a.png')
    r=await pg.evaluate("""async()=>{const u=AR.u.find(x=>x.id==='bau'),o=AR.u.find(x=>x.mini7);o.hp=Math.round(o.mhp*0.3);await engolir(u,o);const a=G.criaturas.length;o.hp=Math.round(o.mhp*0.15);const p=engolir(u,o);for(let i=0;i<30&&!G.flags.tutRei12;i++)await new Promise(r=>setTimeout(r,100));return [o.nome,o.mhp,a,G.criaturas.length,JSON.stringify(G.criaturas)]}""")
    print(r)
    for k in range(4): await pg.wait_for_timeout(500); await pg.keyboard.press('KeyZ')
    await pg.evaluate("()=>{UI.stack.length=0;AR=null; void arena3({inimigos:['cacador'],bioma:'campo',seed:4,hora:12*60});}")
    for k in range(5): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    r=await pg.evaluate("""async()=>{UI.stack.length=0;const u=AR.u.find(x=>x.id==='bau');const p=soltar(u,u.x+1,u.y);await new Promise(r=>setTimeout(r,1500));const i=AR.u[AR.u.length-1];return [i.nome,i.mhp,i.atkF,!!i.rei12, INIM3.javali.mhp, INIM3.javali.atkF]}""")
    print(r); await pg.wait_for_timeout(500)
    await pg.locator('#screen').screenshot(path='rei12_b.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
