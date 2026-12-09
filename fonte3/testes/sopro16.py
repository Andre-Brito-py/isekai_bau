import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1280,'height':580})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300])); pg.on('console', lambda m: errs.append('C:'+m.text[:200]) if m.type=='error' else None)
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutCosta6:1,tutEngolir3:1};nasceFilhote3('Gaia');UI.stack.length=0;vila3(); void arena3({inimigos:['capanga','capanga','cao'],bioma:'campo',seed:3,hora:12*60});}")
    for k in range(6): await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ')
    for tec in ['soproBrasa','soproGeada','faiscaSalta','clarao']:
      await pg.evaluate("(tec)=>{UI.stack.length=0;const f=AR.u.find(x=>x.id==='filhote');const e=AR.u.filter(x=>x.lado==='e'&&x.hp>0)[0];e.hp=e.mhp=99999;f.x=e.x-2;f.y=e.y;void TEC3[tec].run(f,e);}", tec)
      await pg.wait_for_timeout(330); await pg.locator('#screen').screenshot(path=f'sp_{tec}.png'); await pg.wait_for_timeout(1500)
    print(errs[:3])
    # menu de criaturas fora da luta
    await pg.evaluate("()=>{AR=null;UI.stack.length=0;G.criaturas=[{id:'cao',lv:1},{id:'besouro',lv:2}];G.flags.viveiro7=[{id:'lobo',lv:1}];void telaVivo3();}")
    await pg.wait_for_timeout(600); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(400); await pg.locator('#screen').screenshot(path='sp_viveiro.png')
    print(errs[:3]); await b.close()
asyncio.run(main())
