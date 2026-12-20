/* Sonsuz Balıkçılık — sesler. Hepsi Web Audio ile anlık üretilir; ses dosyası yoktur. */
(function (root) {
'use strict';
const V = { acik: true, muzik: true, hazir: false }; let a = null, ana, muz, gur, dal, ruz, yag, ger, gerG, kusT = 2, cikT = 0, notT = 1, adim = 0;
V.baslat = () => {
  if (a) { if (a.state !== 'running') a.resume().catch(() => { }); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try {
    a = new AC(); ana = a.createGain(); ana.gain.value = V.acik ? .8 : 0; const ko = a.createDynamicsCompressor(); ana.connect(ko); ko.connect(a.destination); muz = a.createGain(); muz.gain.value = V.muzik ? .5 : 0; muz.connect(ana);
    const n = a.sampleRate * 3, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); let s = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; s = (s + .04 * w) / 1.04; d[i] = s * 3.2 * .6 + w * .16; } gur = b;
    const kat = (tip, f, q) => { const k = a.createBufferSource(); k.buffer = b; k.loop = true; const fl = a.createBiquadFilter(); fl.type = tip; fl.frequency.value = f; fl.Q.value = q; const g = a.createGain(); g.gain.value = 0; k.connect(fl); fl.connect(g); g.connect(ana); k.start(); return { g, fl }; };
    dal = kat('lowpass', 520, .4); ruz = kat('bandpass', 480, 1.4); yag = kat('highpass', 2600, .3);
    ger = a.createOscillator(); ger.type = 'sawtooth'; ger.frequency.value = 90; const gf = a.createBiquadFilter(); gf.type = 'bandpass'; gf.frequency.value = 900; gf.Q.value = 7; gerG = a.createGain(); gerG.gain.value = 0; ger.connect(gf); gf.connect(gerG); gerG.connect(ana); ger.start(); V.hazir = true; if (a.state === 'suspended') a.resume().catch(() => { });
  } catch (e) { a = null; }
};
V.ayar = (s, m) => { V.acik = !!s; V.muzik = !!m; if (a) { ana.gain.setTargetAtTime(s ? .8 : 0, a.currentTime, .05); muz.gain.setTargetAtTime(m ? .5 : 0, a.currentTime, .1); } };
V.sus = () => { if (a && a.state === 'running') a.suspend().catch(() => { }); }; V.uyan = () => { if (a && a.state !== 'running') a.resume().catch(() => { }); };
const ton = (f, s, o = {}) => { if (!a || !V.acik) return; const t = a.currentTime + (o.g || 0), k = a.createOscillator(), g = a.createGain(); k.type = o.tip || 'sine'; k.frequency.setValueAtTime(f, t); if (o.f2) k.frequency.exponentialRampToValueAtTime(o.f2, t + s); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.v || .2, t + (o.at || .012)); g.gain.exponentialRampToValueAtTime(.0001, t + s); k.connect(g); g.connect(o.muz ? muz : ana); k.start(t); k.stop(t + s + .05); };
const his = (s, o = {}) => { if (!a || !V.acik) return; const t = a.currentTime + (o.g || 0), k = a.createBufferSource(); k.buffer = gur; const f = a.createBiquadFilter(), g = a.createGain(); f.type = o.tip || 'bandpass'; f.frequency.setValueAtTime(o.f || 1000, t); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + s); f.Q.value = o.q || .8; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(o.v || .5, t + (o.at || .01)); g.gain.exponentialRampToValueAtTime(.0001, t + s); k.connect(f); f.connect(g); g.connect(ana); k.start(t, Math.random() * 2); k.stop(t + s + .05); };
V.cal = (ad, p = 1) => {
  switch (ad) {
    case 'at': his(.5, { f: 700, f2: 3200, v: .55, q: 1.4 }); for (let i = 0; i < 9; i++) ton(1500 + i * 30, .025, { tip: 'square', v: .03, g: .12 + i * .045 }); break;
    case 'sap': his(.42, { f: 1600, f2: 300, v: .85 * p, tip: 'lowpass' }); ton(210, .22, { f2: 90, v: .3 * p }); for (let i = 0; i < 4; i++) ton(620 + Math.random() * 800, .07, { f2: 1500, v: .04, g: .08 + i * .06 }); break;
    case 'tirt': ton(520, .09, { f2: 380, v: .14 }); break;
    case 'vur': ton(300, .3, { f2: 120, v: .35 }); his(.3, { f: 900, f2: 250, v: .6, tip: 'lowpass' }); ton(1050, .16, { tip: 'triangle', v: .16, g: .02 }); break;
    case 'takildi': ton(440, .1, { tip: 'triangle', v: .2 }); ton(660, .16, { tip: 'triangle', v: .2, g: .07 }); break;
    case 'kop': his(.13, { f: 3800, v: .9, q: 2 }); ton(980, .34, { f2: 110, tip: 'sawtooth', v: .16 }); break;
    case 'kac': ton(330, .32, { f2: 190, tip: 'triangle', v: .18 }); ton(247, .4, { f2: 150, tip: 'triangle', v: .15, g: .16 }); break;
    case 'yaka': [523, 659, 784, 1047].forEach((f, i) => ton(f, .4, { tip: 'triangle', v: .17, g: i * .085 })); V.cal('sap', .7); break;
    case 'nadir': [392, 523, 659, 784, 988, 1175, 1568].forEach((f, i) => { ton(f, 1.1, { tip: 'triangle', v: .14, g: i * .1 }); ton(f * 2, .8, { v: .05, g: i * .1 + .05 }); }); ton(131, 1.8, { v: .25, at: .2 }); break;
    case 'hazine': [659, 831, 988, 1319, 1661].forEach((f, i) => ton(f, .8, { v: .13, g: i * .12 })); his(1.2, { f: 5200, v: .12, at: .4, q: 2 }); break;
    case 'para': ton(1320, .1, { tip: 'triangle', v: .13 }); ton(1760, .22, { tip: 'triangle', v: .13, g: .06 }); break;
    case 'tik': ton(680, .045, { tip: 'triangle', v: .09 }); break;
    case 'hata': ton(210, .15, { tip: 'square', v: .05 }); break;
    case 'seviye': [523, 784, 1047, 1319].forEach((f, i) => ton(f, .55, { tip: 'triangle', v: .16, g: i * .11 })); break;
    case 'gok': his(2.6, { f: 190, f2: 50, v: 1.3, tip: 'lowpass', at: .09 }); break;
    case 'motor': { if (!a || !V.acik) break; const t = a.currentTime, k = a.createOscillator(), l = a.createOscillator(), lg = a.createGain(), f = a.createBiquadFilter(), g = a.createGain(); k.type = 'sawtooth'; k.frequency.setValueAtTime(42, t); k.frequency.linearRampToValueAtTime(74, t + .9); l.frequency.value = 17; lg.gain.value = 14; l.connect(lg); lg.connect(k.frequency); f.type = 'lowpass'; f.frequency.value = 320; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.32, t + .25); g.gain.linearRampToValueAtTime(.0001, t + 1.7); k.connect(f); f.connect(g); g.connect(ana); k.start(t); l.start(t); k.stop(t + 1.8); l.stop(t + 1.8); break; }
  }
};
const AK = [[196, 247, 294, 370], [165, 220, 247, 330], [147, 185, 220, 294], [175, 220, 262, 330]], PEN = [392, 440, 494, 587, 659, 784];
V.kare = (dt, o) => { // o: {hava, saat, sar, ger, kavga, uzay, ekran}
  if (!a || !V.hazir || a.state !== 'running') return; const t = a.currentTime, h = o.hava, s = (n, v) => n.gain.setTargetAtTime(v, t, .35); const su = o.ekran ? 1 : .35;
  s(dal.g, (.13 + .06 * Math.sin(t * .7) + (h === 5 ? .2 : h === 4 ? .08 : 0)) * su); s(ruz.g, (h === 5 ? .42 : h === 4 ? .34 : h === 6 ? .16 : .03) * (.7 + .3 * Math.sin(t * .43)) * su); ruz.fl.frequency.setTargetAtTime(430 + 220 * Math.sin(t * .31), t, .3); s(yag.g, (h === 2 ? .12 : h === 5 ? .22 : 0) * su);
  gerG.gain.setTargetAtTime(o.kavga && o.ger > 66 ? (o.ger - 66) / 34 * .085 : 0, t, .05); ger.frequency.setTargetAtTime(70 + o.ger * 1.5, t, .05);
  if (o.sar) { cikT -= dt; if (cikT <= 0) { cikT = .052 + o.ger * .0004; ton(1250 + Math.random() * 160, .022, { tip: 'square', v: .032 }); } }
  kusT -= dt; if (kusT < 0) { kusT = 4 + Math.random() * 9; if (o.ekran && o.saat > 5 && o.saat < 19 && h < 2 && !o.uzay) { const f = 1900 + Math.random() * 1300, n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) ton(f, .13, { f2: f * (1.2 - Math.random() * .4), v: .035, g: i * .17 }); } else if (o.ekran && !o.uzay && (o.saat > 20 || o.saat < 5) && h < 2) for (let i = 0; i < 5; i++) ton(3900, .035, { v: .012, g: i * .07 }); }
  notT -= dt; if (notT < 0 && V.muzik) { notT = 4.6; const k = AK[Math.floor(adim / 2) % 4], ge = o.saat > 20 || o.saat < 5 ? .5 : 1; k.forEach((f, i) => ton(f * ge, 5.6, { v: .042, at: 1.7, muz: 1, g: i * .06 })); for (let i = 0; i < 3; i++) if (Math.random() < .7) ton(PEN[Math.floor(Math.random() * 6)], 1.6, { tip: 'triangle', v: .045, muz: 1, g: .4 + i * 1.25 + Math.random() * .4 }); adim++; }
};
root.V = V;
})(window);
