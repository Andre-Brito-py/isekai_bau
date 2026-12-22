import json, re, collections
src='/home/claude/rpg3/src/'
src4='/home/claude/rpg4/src/'
head=open(src4+'head4.html').read()
font=open('/home/claude/rpg/build/font.json').read()
harte=open('/home/claude/rpg3/build/heranca_arte.json').read()
files=['core.js','audio.js','tracks2.js','art2.js','t3_base.js','t3_arte.js','t3_cenas.js','t3_arte_moca.js','t3_arte_rosto.js','t3_fala_bau.js','t3_formas.js','t3_arte_ia.js','t3_ia.js','t3_arena.js','t3_combate.js','t3_batalha2.js','t3_vao.js','t3_equip.js','t3_hora.js','t3_dados.js','t3_lume_evo.js','t3_cap1.js','t3_cap2.js','t3_ovo.js','t3_cap3.js','t3_filhote.js','t3_cap4.js','t3_cap5.js','t3_domador.js','t3_vilamapa.js','t3_moradores.js','t3_onibus.js','t3_casas.js','t3_vida.js','t3_detalhes6.js','t3_casabau6.js','t3_arte_formas6.js','t3_formas6.js','t3_oficina6.js','t3_fama6.js','t3_viagem6.js','t3_cap6.js','t3_hud6.js', 't3_moca6.js', 't3_telas7.js', 't3_diario7.js', 't3_explora7.js', 't3_d20mapas7.js', 't3_lume7.js', 't3_magia7.js', 't3_magia8.js', 't3_som7.js', 't3_expnivel7.js', 't3_musica7.js', 't3_grimorio8.js', 't3_ajustes9.js', 't3_acervo9.js', 't3_armas9.js', 't3_tecnv9.js', 't3_cap6b.js', 't3_vila9.js', 't3_chefes10.js','t3_arte_amp11.js','t3_sino11.js','t3_rei12.js','t3_cidades12_mapas.js','t3_cidades12.js','t3_andar13.js','t3_gente13.js','t3_bichos14.js','t3_sozinho14.js','t3_olhado14.js','t3_rainha14.js','t3_livro15.js','t3_tempo15.js','t3_sopro16.js','t3_cap6c.js','t3_dragao18.js','t3_dragaoVista19.js','t3_casa19.js','t3_coreto19.js','t3_guardados19.js','t3_sistema19.js','t3_fluido19.js','t3_cap7.js','t3_cap7b.js','t3_cap8.js','t3_cap8b.js','t3_comercio22.js','t3_cap9.js','t3_cap9b.js','t3_cap10.js','t3_cap10b.js','t3_guardados25.js','t3_peso26.js','t3_arco27.js','t3_arte_biblio.js','t3_biblio28.js','t3_arte_tampa.js','t3_surpresas29.js','t3_cerco30.js','t3_reacao31.js','t3_dobra32.js','t3_retoma35.js','t3_tampa38.js','t3_tampa39.js','t3_amigos40.js','t3_maq44.js','t3_arte_caixa.js','t3_caixa45.js','t3_guard46.js','t3_moca48.js']
files4=['t4_base.js','t4_arte_amigos.js','t4_reino_mapas.js','t4_reino.js','t4_folego.js','t4_cap1.js','t4_norte.js','t4_cap2.js','t4_reino2.js','t4_cap3.js','t4_arte_urna.js','t4_arte_espelho.js','t4_arte_arauto.js','t4_arte_gaia.js','t4_arte_tinteiro.js','t4_urna4.js','t4_predios.js','t4_mapa.js','t4_rua31.js','t4_itens.js','t4_guardados4.js','t4_criaturas4.js','t4_otavio4.js','t4_cap4.js','t4_cap5.js','t4_cap6.js','t4_mecanicas.js','t4_cap7.js','t4_arte_final.js','t4_formafinal.js','t4_cap8.js','t4_ajustes.js','t4_arte_gaiola.js','t4_cap9.js','t4_time.js']
js=''.join(open(src+f).read()+'\n' for f in files)+''.join(open(src4+f).read()+'\n' for f in files4)
js=js.replace("const SAVE3 = 'renasci_t3_v1';","const SAVE3 = 'renasci_t4_v1';",1)
dups=[k for k,v in collections.Counter(re.findall(r'(?m)^(?:async )?function (\w+)', js)).items() if v>1]
if dups: raise SystemExit('ERRO: funções duplicadas: '+', '.join(dups))
html=head+'\n<script>\nconst FONT='+font+';\nconst HARTE='+harte+';\n'+js+'boot4();\n</script>\n'
open('/home/claude/rpg4/out/renasci4.html','w').write(html)
full='<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">\n<style>:root{box-sizing:border-box;height:100%;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}*,*::before,*::after{box-sizing:inherit}html,body{margin:0}body{height:100%}[hidden]{display:none!important}</style>\n</head><body>\n'+html+'</body></html>\n'
open('/home/claude/rpg4/out/index.html','w').write(full)
print(len(html))
pw='/home/claude/rpg4/pwa/'
h=full.replace('</head>','<link rel="icon" href="icon-192.png"><meta name="theme-color" content="#0b0912">\n</head>',1)
h=h.replace('</body>',"<script>if('serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});</script>\n</body>",1)
open(pw+'index.html','w').write(h)
sw=open(pw+'sw.js').read(); m=re.search(r"bau4-v(\d+)",sw); sw=sw.replace(m.group(0),'bau4-v'+str(int(m.group(1))+1)); open(pw+'sw.js','w').write(sw)
