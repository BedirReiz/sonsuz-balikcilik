/* Sonsuz Balıkçılık — mücadele motoru: misina gerginliği, balık davranışları, oyuncunun karşı hareketi */
(function (root) {
'use strict';
const D = root.D, cl = (x, a, b) => x < a ? a : x > b ? b : x;
const HAR = { // çekiş gücü, süre, mesafe hızı (+ uzaklaşır), derinlik hızı
  r: { f: 1.3, s: [1.3, 2.3], v: 4.2, y: 0.05 }, d: { f: 1.16, s: [1.5, 2.6], v: 1.4, y: 0.34 }, t: { f: 0.12, s: [0.9, 1.5], v: -5, y: -0.05 },
  j: { f: 0.9, s: [1.0, 1.15], v: 0.8, y: -1.4 }, h: { f: 1.06, s: [2.4, 3.8], v: 1.2, y: 0.1 }, e: { f: 0.94, s: [2.6, 4.2], v: 1.5, y: 0 }, i: { f: 1.2, s: [0.5, 0.8], v: 1, y: -0.1 },
  z: { f: 0.22, s: [1.6, 2.8], v: 0.2, y: -0.06 }
};
class Mucadele {
  /* a: {oran, rar, dav, mesafe, uzun, hiz, tol, tut, menzil, hazine, yardim, hava, mukemmel, hassas} */
  constructor(a, rnd = Math.random) {
    Object.assign(this, a); this.R = rnd; this.g = 42; this.m = this.mesafe; this.y = 0.35 + rnd() * 0.3; this.can = a.mukemmel ? 0.86 : 1; this.t = 0; this.kop = 0; this.bos = 0; this.har = 'z'; this.kalan = 1.1; this.uyari = null; this.son = null;
    this.sure = a.hazine ? 7 : D.RAR[a.rar].sure * (0.8 + 0.4 * rnd()) * Math.pow(Math.max(0.55, a.oran), 0.25); this.ustTop = 0; this.enGer = 0; this.sonHamle = 0; this.kilpayi = false; this.dogru = false; this.dalga = rnd() * 9; this.karsi = 0; this.sira = 0; this.hizli = 1; this.ceza = false; this.olaylar = [];
  }
  sonraki() {
    const R = this.R, yorgun = 1 - this.can; this.sira++;
    if (this.hazine) return 'h';
    if (this.har !== 'z' && R() < 0.5 + yorgun * 0.35 - (this.dav.includes('e') ? 0.16 : 0) - this.rar * 0.02) return 'z';
    const l = this.dav.split('').filter(x => x !== this.har || R() < 0.25); return l[Math.floor(R() * l.length)] || this.dav[0];
  }
  basla(h) {
    const R = this.R, H = HAR[h]; this.har = h; this.kalan = H.s[0] + R() * (H.s[1] - H.s[0]); this.hizli = 0.8 + R() * 0.45; this.ceza = false;
    if (h === 'j') this.olaylar.push('sicra'); if (h === 'r') this.olaylar.push('kac'); if (h === 't') this.olaylar.push('don');
  }
  /* girdi: {sar: bool, x: -1..1 (sol eksi), y: -1..1 (yukarı eksi)} */
  adim(dt, g) {
    if (this.son) return this.son; this.t += dt; this.kalan -= dt;
    if (this.uyari) { this.uyari.k -= dt; if (this.uyari.k <= 0) { this.basla(this.uyari.h); this.uyari = null; } }
    else if (this.kalan <= 0) { const n = this.sonraki(); if (n === 'z') this.basla('z'); else this.uyari = { h: n, k: 0.55 + this.hassas * 0.005 + (this.yardim ? 0.25 : 0) }; if (this.uyari) this.kalan = 9; }
    const h = this.har, H = HAR[h], yon = D.DAVRANIS[h].yon;
    const ok = yon === 'sol' ? g.x < -0.35 : yon === 'sag' ? g.x > 0.35 || g.sar : yon === 'yukari' ? g.y < -0.35 : yon === 'birak' ? !g.sar : false;
    this.dogru = ok; this.karsi += ((ok ? 1 : 0) - this.karsi) * Math.min(1, dt * 8);
    const ters = (yon === 'sol' && g.x > 0.35) || (yon === 'yukari' && g.y > 0.35);
    const yuk = this.oran * H.f * (0.42 + 0.58 * this.can) * (1 - (yon === 'birak' ? 0.1 : 0.24) * this.karsi) * (ters ? 1.18 : 1) * (this.yardim ? 0.85 : 1);
    this.dalga += dt; const fir = this.hava === 5 ? 7 : this.hava === 4 ? 3 : 0;
    let hed = g.sar ? (h === 't' ? 30 : 43 + 60 * yuk) : (h === 't' ? 0 : 3 + 44 * yuk);
    if (h === 'j') hed = g.sar ? 108 + 10 * this.oran : 34; hed += Math.sin(this.dalga * 7.3) * (2 + fir * 0.6) + Math.sin(this.dalga * 2.1) * fir;
    this.g += (hed - this.g) * Math.min(1, dt * (g.sar ? 2.1 : 2.7)); this.g = cl(this.g, 0, 100); this.enGer = Math.max(this.enGer, this.g);
    /* kopma ve boşalma sayaçları */
    if (this.g > 90) { this.kop += dt * (this.g > 98 ? 1.7 : 1); this.ustTop += dt; if (this.kop > this.tol * 0.7) this.kilpayi = true; } else this.kop = Math.max(0, this.kop - dt * 0.6);
    if (this.g < 11) this.bos += dt * (h === 't' ? 1.25 : 1); else this.bos = Math.max(0, this.bos - dt * 0.8);
    if (h === 'j' && g.sar && !this.ceza && this.kalan < 0.75) { this.ceza = true; if (this.R() < 0.16) return this.bitir('kanca'); }
    if (this.kop >= this.tol) return this.bitir('koptu'); if (this.bos >= this.tut) return this.bitir('kacti');
    /* yorulma */
    const iyi = this.g > 34 && this.g < 82; this.can = Math.max(0, this.can - dt / this.sure * (iyi ? 1 : 0.35) * (1 + 0.75 * (yon && ok ? this.karsi : 0)) * (g.sar ? 1 : 0.55));
    /* mesafe ve derinlik */
    const zor = cl(yuk, 0, 1.3); if (g.sar && h !== 'j') this.m -= dt * this.hiz * (1 - 0.55 * zor) * (this.hazine ? 1 : 1 - 0.62 * this.can) * (h === 't' ? 1.2 : 1); if (H.v > 0) this.m += dt * H.v * (0.3 + 0.7 * this.can) * Math.min(1.25, this.oran + 0.25) * (g.sar ? 0.32 : 0.8) * (1 - 0.4 * this.karsi) * this.hizli; else this.m += dt * H.v * 0.55 * this.hizli;
    if (h === 'j') { const p = 1 - this.kalan; this.y = -0.02 - 0.17 * Math.sin(cl(p, 0, 1) * Math.PI); } else { if (this.y < 0.04) this.y = 0.04; this.y = cl(this.y + dt * H.y * (g.sar ? 0.4 : 1) * (H.y > 0 ? 1 - 0.6 * this.karsi : 1) - (g.sar ? dt * 0.05 : 0), 0.05, 0.92); }
    if (this.m < 3.2 && this.can > 0.32 && this.sonHamle < 2 && !this.hazine && this.rar > 0) { this.sonHamle++; this.m = 3.4; this.uyari = { h: 'r', k: 0.35 }; this.olaylar.push('hamle'); }
    if (this.m < 1) this.m = 1; if (this.m > this.uzun) return this.bitir('makara');
    if (this.m <= this.menzil && h !== 'r' && h !== 'j') return this.bitir('yakalandi'); if (this.t > 240) return this.bitir('kacti'); return null;
  }
  bitir(s) { this.son = s; return s; }
}
/* Testler ve denge ölçümü için yapay oyuncu. yet: 0 acemi .. 1 usta */
Mucadele.bot = (m, yet, rnd = Math.random) => { let gec = 0, hg = { sar: true, x: 0, y: 0 }; return dt => { gec -= dt; if (gec > 0) return hg; gec = 0.34 - 0.24 * yet; const ust = 86 - 16 * yet * Math.min(1.2, m.oran), alt = 22 + 14 * yet; let sar = m.g < alt ? true : m.g > ust ? false : hg.sar; if (m.har === 'j') sar = rnd() > 0.35 + yet * 0.6; if (m.har === 't') sar = true; const yon = D.DAVRANIS[m.har].yon, b = rnd() < yet; hg = { sar, x: b && yon === 'sol' ? -1 : 0, y: b && yon === 'yukari' ? -1 : 0 }; return hg; }; };
root.Mucadele = Mucadele;
})(typeof window !== 'undefined' ? window : globalThis);
