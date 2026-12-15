import asyncio, sys
from playwright.async_api import async_playwright
SETUP = """()=>{aplicarHer2(HER2_PADRAO);G.flags={c1Fim3:1,t3:1,tutTensao3:1,tutNoite3:1,tutQuebra3:1,tutPrep3:1,d20Primeiro3:1,tutEngolir3:1,c2Fim3:1,c3Fim3:1,c4Fim3:1,c5Fim3:1,c5Amp3:1,c6Init:1,c6Santa:1,c6Martelo:1,c6Vidro:1,c7Aviso17:1,avisoDom3:1,coreto19:1,lore19:1,nomeAmp3:'Horácio',
 c6Candida17:'recado',c6Sael17:'vale',c7Fim:1,c8Fim:1,cidade8:1,c8Marechal:1,c8Caixa:1,c8Soldados:'todos',formaPandora6:1,c7Candida:1,c7Pagina:1,c6Vesper:'cadeira',votos5:['brann','kaarvo','feito'],rota6_vidro:{no:'F',feitos:['S','b2'],fog:'S',pv:{}},c9Fim:1,nomeAda9:1,c9Volta:1,c9Resposta:0,c9Briga:0,disco9:1,olhado14:1,tutVidro17:1,tutMago17:1};
 nasceFilhote3('Gaia');entraTiago3();UI.stack.length=0;vila3();
 for (const m of G.grupo3) while ((m.lv || 1) < 54) { m.lv = (m.lv || 1) + 1; m.mhp = Math.round(m.mhp * 1.04 + 4); m.mmp = Math.round((m.mmp || 0) * 1.03 + 2); m.atkF += 2; m.atkM += 2; m.defF += 1; m.defM += 1; }
 G.flags.dragFase18=4; for(const m of G.grupo3){m.hp=m.mhp;m.mp=m.mmp;}
 window.ARLOG=[]; window.HUBN=0; { const _l=list; list=function(o){ if(o&&o.title==='Antes da lua cheia'){ HUBN++; return Promise.resolve(HUBN<=5?HUBN-1:5);} return _l.apply(this,arguments); }; }
 { const _a=arena3; arena3=function(cfg){ const p=_a.apply(this,arguments); const A=AR; ARLOG.push((cfg.inimigos||[]).join('+')+' | p:'+A.u.filter(u=>u.lado==='p').map(u=>u.id).join(' ')+' | skin:'+A.pele10+'/'+A.m10);
   const kill=()=>{ if(AR!==A||A.fimFeito) return; for(const e of A.u) if(e.lado==='e') e.hp=0; checarFim(); setTimeout(kill,900); }; setTimeout(kill, window.KILLMS||1800); return p; }; }
}"""
async def run(vw, shots):
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':vw[0],'height':vw[1]})
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:400]))
    await pg.goto('file:///home/claude/rpg3/out/index.html'); await pg.wait_for_timeout(3000)
    await pg.evaluate("()=>{capitulo1_3=()=>new Promise(()=>{});resumoHeranca3=async()=>{};}"); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(400); await pg.keyboard.press('KeyZ'); await pg.wait_for_timeout(800)
    await pg.evaluate(SETUP)
    await pg.evaluate("()=>{V.fade=1;window.DONE7=false;(async()=>{for(let i=0;i<6&&!G.flags.c10Fim;i++) await c10Final();})().then(()=>{DONE7=true}).catch(e=>{DONE7='ERR '+e.message+e.stack})}")
    n=0; last=''
    for i in range(9000):
      await pg.wait_for_timeout(120)
      st = await pg.evaluate("()=>[DONE7, V.scene, (UI.top()&&UI.top().title)||'', G.flags.c10Pt, G.flags.c10F, G.flags.c10Tiago, (typeof SAY_ATUAL!=='undefined'?'':'')]")
      if st[0]: print('DONE', st); break
      key = str(st[1:5])
      if shots and (i % 45 == 0 or (key != last and st[1] in ('arena',))):
        await pg.locator('#screen').screenshot(path=f'c10f_{vw[0]}_{n:03d}.png'); n+=1
      last = key
      await pg.keyboard.press('KeyZ')
    print(vw, await pg.evaluate("()=>[G.flags.c10Pt,G.flags.c10Fim,G.flags.c10Ada,G.flags.c10Escada,G.flags.c10Tiago,G.flags.c10Quarto,G.flags.c10Jorge,G.flags.c10Nacao,G.flags.c10Band, ARLOG.join('\\n')]"))
    print('errs', errs[:5]); await b.close()
async def main():
  sizes=[(1280,580),(844,390),(390,844)]
  sel=[sizes[int(x)] for x in sys.argv[1].split(',')] if len(sys.argv)>1 else [sizes[1]]
  for vw in sel: await run(vw, len(sys.argv)>2)
if __name__=="__main__": asyncio.run(main())
