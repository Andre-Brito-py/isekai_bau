import asyncio, json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 960, 'height': 540})
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}")
    await pg.add_script_tag(path='/home/claude/t3test/bot.js')
    await pg.evaluate("()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,tutTiago3:1,d20Primeiro3:1,tutMare6:1};UI.stack.length=0;vila3();nasceFilhote3('T');}")
    L=json.load(open('lutas9b.json'))
    task = asyncio.ensure_future(pg.evaluate("cfg=>rodaLuta(cfg)", L[0][1]))
    last=-1
    for _ in range(900):
      if task.done(): break
      await pg.keyboard.press('KeyZ'); await asyncio.sleep(0.25)
      st = await pg.evaluate("()=>AR?[AR.rodada,AR.u.map(u=>u.id+':'+u.hp+'@'+u.x+','+u.y+(Object.keys(u.st).filter(k=>u.st[k]).join('.'))).join(' ')]:null")
      if st and st[0]!=last: last=st[0]; print(st, flush=True)
    print(task.result() if task.done() else 'TO')
    await b.close()
asyncio.run(main())
