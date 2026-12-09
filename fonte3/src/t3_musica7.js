// ================= A TRILHA SONORA DA T3 (pedido do usuário: "as lutas estão meio sem sal por falta de uma trilha sonora,
// pode adicionar mais música ao jogo?"). A T3 não tinha faixa própria: a luta ficava muda. Tudo aqui é ORIGINAL, no
// sintetizador do jogo (8 compassos em loop, acordes + baixo + melodia + arpejo + bateria).
// ONDE TOCA (sozinho, pelo lugar): título (titulo3) · vale de dia (vila3) e de noite (vilaNoite3) · LUTA comum (luta3 e
// luta3b, alternando; luta3b de noite) · CHEFE (chefe3) · expedição de dia (explora3) e de noite (exploraNoite3) ·
// travessias dos capítulos (travessia3) · Casa do Baú (casa3) · o Vão de dentro (vao3). O rádio do 31 continua tendo
// prioridade perto do ônibus. Depois da luta volta a música de antes.

Object.assign(TRACKS, {
  titulo3: { bpm: 86, bars: 8, chords: 'D A Bm G D A G A', bass: 'root5', bassVol: 0.12,
    lead: 'F#5:4 A5:4 D6:6 C#6:2 | B5:4 A5:4 E5:8 | F#5:4 D5:4 B4:4 D5:2 E5:2 | D5:8 B4:8 | A5:4 F#5:2 A5:2 D6:8 | C#6:4 B5:2 A5:2 E5:8 | G5:4 F#5:4 E5:4 D5:4 | E5:12 .:4',
    leadWave: 'triangle', leadVol: 0.1, arp: { rate: 2, vol: 0.02 }, pad: true, padVol: 0.022 },
  vila3: { bpm: 108, bars: 8, chords: 'G C D G Em C D D', bass: 'walk', bassVol: 0.12,
    lead: 'D5:2 G5:2 B5:2 G5:2 A5:4 G5:4 | E5:2 G5:2 C6:4 B5:2 A5:2 G5:4 | F#5:2 A5:2 D6:4 C6:2 B5:2 A5:4 | B5:6 A5:2 G5:8 | E5:2 G5:2 B5:4 A5:2 G5:2 E5:4 | C5:2 E5:2 G5:4 A5:2 G5:2 E5:4 | D5:4 F#5:4 A5:4 C6:4 | B5:4 A5:4 F#5:8',
    leadWave: 0.25, leadVol: 0.055, arp: { rate: 2, vol: 0.016, pat: [0, 2, 1, 2] }, drums: '..h...h...h...h.', hatVol: 0.022 },
  vilaNoite3: { bpm: 70, bars: 8, chords: 'Em C G D Em C Am B', bass: 'whole', bassVol: 0.09,
    lead: 'B4:8 E5:8 | G5:12 E5:4 | D5:8 B4:8 | A4:12 .:4 | B4:4 E5:4 G5:4 B5:4 | A5:8 G5:4 E5:4 | C5:8 E5:4 A5:4 | F#5:8 D#5:8',
    leadWave: 'triangle', leadVol: 0.06, arp: { rate: 4, vol: 0.018, wave: 'triangle', pat: [0, 1, 2, 3] }, pad: true, padVol: 0.022 },
  luta3: { bpm: 158, bars: 8, chords: 'Am F G E Am F Dm E', bass: 'oct8', bassVol: 0.16,
    lead: 'A5:2 E5:2 A5:2 C6:2 B5:3 A5:1 G5:2 E5:2 | F5:2 A5:2 C6:4 A5:2 F5:2 C5:4 | G5:2 B5:2 D6:4 B5:2 G5:2 D5:4 | G#5:4 B5:4 E6:6 .:2 | C6:2 B5:2 A5:2 G5:2 A5:4 E5:4 | F5:2 E5:2 F5:2 A5:2 C6:8 | D6:4 C6:2 A5:2 F5:4 D5:4 | E5:4 G#5:4 B5:4 E6:4',
    leadVol: 0.068, lead2: 'A3:4 E4:4 A3:4 E4:4 | F3:4 C4:4 F3:4 C4:4 | G3:4 D4:4 G3:4 D4:4 | E3:4 B3:4 G#3:4 B3:4 | A3:4 E4:4 A3:4 E4:4 | F3:4 C4:4 F3:4 C4:4 | D4:4 A4:4 D4:4 F4:4 | E4:4 G#4:4 B4:4 E4:4',
    lead2Wave: 0.125, lead2Vol: 0.024, arp: { rate: 1, vol: 0.012, pat: [0, 1, 2, 1] }, drums: 'k.h.s.hkk.h.s.h.', hatVol: 0.04 },
  luta3b: { bpm: 150, bars: 8, chords: 'F#m D E C# F#m D Bm C#', bass: 'oct8', bassVol: 0.16,
    lead: 'F#5:2 C#6:2 A5:2 F#5:2 G#5:4 A5:4 | F#5:2 A5:2 D6:4 C#6:2 B5:2 A5:4 | G#5:2 B5:2 E6:4 D6:2 C#6:2 B5:4 | F5:4 G#5:4 C#6:8 | A5:2 G#5:2 F#5:2 E5:2 F#5:4 C#5:4 | D5:2 F#5:2 A5:4 D6:4 C#6:4 | B5:4 D6:4 F#6:4 E6:2 D6:2 | C#6:6 B5:2 G#5:4 F5:4',
    leadVol: 0.066, arp: { rate: 1, vol: 0.013, pat: [0, 2, 1, 2] }, drums: 'k...s.h.k.k.s...', hatVol: 0.035 },
  chefe3: { bpm: 170, bars: 8, chords: 'Cm Ab Bb G Cm Ab Fm G', bass: 'oct8', bassVol: 0.18,
    lead: 'C5:2 .:1 C5:1 G5:4 Eb5:2 D5:2 C5:4 | C5:2 Eb5:2 Ab5:4 G5:2 F5:2 Eb5:4 | F5:3 Eb5:1 D5:2 Bb4:2 D5:4 F5:4 | B4:4 D5:4 G5:8 | G5:2 F5:2 Eb5:2 D5:2 C5:4 Eb5:4 | Ab5:4 G5:2 F5:2 Eb5:8 | F5:4 Ab5:4 C6:4 Bb5:4 | B5:6 A5:2 B5:4 D6:4',
    leadVol: 0.074, lead2: 'C4:4 Eb4:4 G4:4 Eb4:4 | Ab3:4 C4:4 Eb4:4 C4:4 | Bb3:4 D4:4 F4:4 D4:4 | G3:4 B3:4 D4:4 B3:4 | C4:4 Eb4:4 G4:4 Eb4:4 | Ab3:4 C4:4 Eb4:4 C4:4 | F3:4 Ab3:4 C4:4 Ab3:4 | G3:4 B3:4 D4:4 G4:4',
    lead2Wave: 0.125, lead2Vol: 0.03, drums: 'k.hsk.hsk.hsk.ss', hatVol: 0.045 },
  explora3: { bpm: 116, bars: 8, chords: 'D C G D D C G A', bass: 'root5', bassVol: 0.13,
    lead: 'A4:2 D5:2 F#5:2 A5:2 G5:4 F#5:4 | E5:2 G5:2 C6:4 B5:2 G5:2 E5:4 | D5:2 G5:2 B5:4 A5:2 G5:2 D5:4 | F#5:6 E5:2 D5:8 | F#5:2 A5:2 D6:4 C6:2 A5:2 F#5:4 | G5:2 E5:2 C5:4 E5:2 G5:2 C6:4 | B5:4 A5:2 G5:2 D5:4 G5:4 | A5:8 C#6:4 E6:4',
    leadWave: 0.25, leadVol: 0.058, arp: { rate: 2, vol: 0.016 }, drums: 'k...h...k.k.h...', hatVol: 0.028 },
  exploraNoite3: { bpm: 88, bars: 8, chords: 'Bm G A F# Bm G Em F#', bass: 'pulse', bassVol: 0.11,
    lead: 'F#5:6 D5:2 B4:8 | G5:6 F#5:2 D5:8 | E5:4 C#5:4 A4:8 | A#4:12 .:4 | B4:4 D5:4 F#5:4 B5:4 | G5:8 D5:8 | E5:4 G5:4 B5:4 G5:4 | F#5:8 A#4:8',
    leadWave: 'triangle', leadVol: 0.06, pad: true, padVol: 0.02, drums: 'k.......h.......', hatVol: 0.02 },
  travessia3: { bpm: 124, bars: 8, chords: 'Am C G D Am C E E', bass: 'walk', bassVol: 0.13,
    lead: 'E5:4 A5:4 C6:4 B5:4 | G5:2 E5:2 G5:4 C6:4 G5:4 | B5:4 G5:2 D5:2 G5:4 B5:4 | A5:6 F#5:2 D5:8 | C6:4 B5:2 A5:2 E5:4 A5:4 | G5:4 C6:4 E6:4 D6:4 | B5:4 G#5:4 E5:4 G#5:4 | B5:8 E6:8',
    leadVol: 0.064, arp: { rate: 2, vol: 0.015, pat: [0, 1, 2, 3] }, drums: 'k.h.k.h.k.h.k.hh', hatVol: 0.03 },
  casa3: { bpm: 78, bars: 8, chords: 'F Dm Bb C F Am Bb C', bass: 'root5', bassVol: 0.1,
    lead: 'A5:6 G5:2 F5:8 | D5:4 F5:4 A5:8 | Bb5:4 A5:4 G5:4 F5:4 | E5:12 .:4 | C5:4 F5:4 A5:4 C6:4 | E5:6 G5:2 A5:8 | D6:4 C6:4 Bb5:4 A5:4 | G5:12 .:4',
    leadWave: 'triangle', leadVol: 0.07, arp: { rate: 2, vol: 0.017, wave: 'triangle', pat: [0, 1, 2, 1] }, pad: true, padVol: 0.024 },
  vao3: { bpm: 64, bars: 8, chords: 'C D Em D C D B Em', bass: 'whole', bassVol: 0.08,
    lead: 'E5:8 G5:8 | F#5:12 A5:4 | G5:8 B5:8 | A5:12 .:4 | E6:8 C6:8 | D6:12 A5:4 | D#6:8 B5:8 | E6:12 .:4',
    leadWave: 'sine', leadVol: 0.05, arp: { rate: 2, vol: 0.02, wave: 'triangle', pat: [0, 2, 3, 2, 1, 2] }, pad: true, padVol: 0.03 }
});

// ---------- onde cada uma toca ----------
const LUTA_MUS7 = ['luta2', 'luta3', 'luta3b', 'chefe3'];
const musica7 = n => { if (typeof playMusic !== 'function' || !TRACKS[n]) return; if (AU.curName === 'radio31') return; if (AU.curName !== n) playMusic(n); };
// a LUTA: comum (alternando), de noite a outra, e a de CHEFE
{ let alterna = 0; const _a7m = arena3; arena3 = function (cfg) {
  const antes = AU.curName === 'radio31' ? null : AU.curName; const p = _a7m.apply(this, arguments);
  if (AR) { const chefe = AR.u.some(e => e.lado === 'e' && (e.chefe || e.mhp >= 5000)), noite = ['noite', 'madrugada'].includes(fase3());
    const n = chefe ? 'chefe3' : noite ? 'luta3b' : (alterna++ % 2 ? 'luta3b' : 'luta3'); if (AU.curName !== n) playMusic(n); }
  if (p && p.then) p.then(() => { if (LUTA_MUS7.includes(AU.curName)) playMusic(antes && !LUTA_MUS7.includes(antes) ? antes : null); });
  return p;
}; }
// o VALE (dia / noite)
{ const _vd7m = vmDesenha; vmDesenha = function () { musica7(['noite', 'madrugada'].includes(fase3()) ? 'vilaNoite3' : 'vila3'); return _vd7m.apply(this, arguments); }; }
// a EXPEDIÇÃO
{ const _de7m = desenhaExp7; desenhaExp7 = function () { if (EX7) musica7(EX7.noite ? 'exploraNoite3' : 'explora3'); return _de7m.apply(this, arguments); }; }
// as TRAVESSIAS dos capítulos
{ const _a = desenhaTrav3; desenhaTrav3 = function () { musica7('travessia3'); return _a.apply(this, arguments); }; }
{ const _b = desenhaCis5; desenhaCis5 = function () { musica7('travessia3'); return _b.apply(this, arguments); }; }
{ const _c = desenhaRota6; desenhaRota6 = function () { musica7('travessia3'); return _c.apply(this, arguments); }; }
// a CASA DO BAÚ
if (typeof bgCasaBau6 === 'function') { const _d = bgCasaBau6; bgCasaBau6 = function () { musica7('casa3'); return _d.apply(this, arguments); }; }
// o VÃO DE DENTRO (volta a música de antes ao sair)
{ const _e = vaoDentro7; vaoDentro7 = async function () { const antes = AU.curName; musica7('vao3'); try { return await _e.apply(this, arguments); } finally { if (AU.curName === 'vao3') playMusic(antes); } }; }
