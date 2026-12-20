/* Sonsuz Balıkçılık — oyun mantığı (ekrandan bağımsız, Node ile test edilebilir) */
(function (root) {
'use strict';
const D = root.D, C = {};
C.rnd = Math.random;
const R = () => C.rnd(), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), cl = (x, a, b) => x < a ? a : x > b ? b : x;
const sec = a => a[Math.floor(R() * a.length)];
C.cl = cl;
C.DK = 3;              // gerçek 1 saniye = 3 oyun dakikası (1 oyun günü = 8 dakika)
C.KOTA = 20;
C.OFF_MAX = 720;       // çevrimdışı üst sınır: 12 saat
C.OFF_VERIM = 0.5;
let S = null;
Object.defineProperty(C, 'S', { get: () => S, set: v => { S = v; } });
C.olay = () => {};     // arayüz bildirimleri buraya bağlanır

const hash = n => { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16; return (x >>> 0) / 4294967296; };
C.hash = hash;

C.yeni = () => {
  S = { v: 1, para: 100, xp: 0, lv: 1, bolge: 0, acik: [0], t: 6 * 60, tohum: ri(1, 1e6), itibar: 50, ap: 0, uid: 1,
    ekp: {}, sahip: {}, ust: { olta: 0, misina: 0, makara: 0, kanca: 0 }, yem: { w: 8, h: 4 }, sy: 'w',
    env: [], ans: {}, ozel: [], pop: D.BOLGE.map(() => 1), kota: { g: 0, n: {} }, tal: {}, aranan: [],
    tek: [], aktif: -1, isl: {}, filo: [], sirket: false, sube: 0, soz: null, sozT: [],
    akv: {}, haz: {}, anahtar: {}, hharita: 0, hgorev: null, sayac: {}, bas: {}, hik: 0, odul: {},
    gun: { g: -1, l: [] }, sip: [], ars: {}, rak: D.RAKIP.map(r => ({ p: Math.round(600 * r.yet), y: r.yet })), sp: 0, rekor: {}, sonB: [], haftaT: -1, iz: {},
    ayar: { ses: 1, muzik: 1, titresim: 1, kalite: 'oto', yardim: 0 }, ilk: {}, son: Date.now(), sonYedek: 0, kayitT: Date.now() };
  D.EKP_SIRA.forEach(k => { S.ekp[k] = 0; S.sahip[k] = [{ t: 0, d: D.EKP[k].s[0].day || 0 }]; });
  gunluk(); siparisYenile(); aranan(); C.sozTeklif();
  return S;
};

/* ---- zaman ---- */
C.saat = () => (S.t % 1440) / 60;
C.gunNo = () => Math.floor(S.t / 1440);
C.hafta = () => Math.floor(C.gunNo() / 7);
C.mevsim = () => C.hafta() % 4;
C.evre = (h = C.saat()) => h >= 5 && h < 11 ? 0 : h >= 11 && h < 17 ? 1 : h >= 17 && h < 21 ? 2 : 3;
C.hava = (b = S.bolge, t = S.t) => {
  const bl = Math.floor(t / 240), B = D.BOLGE[b], w = B.hava.slice(), m = Math.floor(t / 1440 / 7) % 4;
  if (m === 3) { w[6] += B.kar; w[2] *= 0.6; } if (m === 2) { w[2] *= 1.5; w[5] *= 1.5; } if (m === 1) w[0] *= 1.4;
  if (b === 0 && t < 1440) return bl % 3 === 2 ? 1 : 0;
  let r = hash(bl * 31 + b * 977 + S.tohum) * w.reduce((a, x) => a + x, 0);
  for (let i = 0; i < 7; i++) { r -= w[i]; if (r < 0) return i; } return 0;
};
C.havaAd = (b = S.bolge) => (b === 13 ? D.HAVA_UZAY : D.HAVA)[C.hava(b)];
C.saatYazi = () => { const m = Math.floor(S.t % 1440); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(Math.floor(m % 60 / 10) * 10).padStart(2, '0'); };
C.tarih = t => { const g = Math.floor(t / 1440); return (g % 7 + 1) + '. gün, ' + D.MEVSIM[Math.floor(g / 7) % 4] + ' (' + (Math.floor(g / 28) + 1) + '. yıl)'; };
C.ilerle = dk => {
  const g0 = C.gunNo(), h0 = Math.floor(S.t / 60);
  S.t += dk;
  const h1 = Math.floor(S.t / 60), dh = h1 - h0;
  if (dh > 0) {
    for (let i = 0; i < S.pop.length; i++) S.pop[i] = 1 - (1 - S.pop[i]) * Math.pow(1 - 0.008 * (1 + 0.15 * (S.ars.doga || 0)), dh);
    for (const k in S.tal) { S.tal[k] = 1 - (1 - S.tal[k]) * Math.pow(0.96, dh); if (S.tal[k] > 0.995) delete S.tal[k]; }
  }
  if (C.gunNo() !== g0) gunDegis(C.gunNo() - g0);
};
C.dinlen = () => { const h = C.saat(), hed = [5, 11, 17, 21], n = hed.find(x => x > h + 0.01); C.ilerle(((n === undefined ? 29 : n) - h) * 60 + 1); };
function gunDegis() {
  gunluk(); siparisYenile(); aranan();
  S.rak.forEach((r, i) => { r.p = r.p * 0.99 + R() * 12 * r.y; r.y = Math.min(0.95, r.y + 0.0012 * D.RAKIP[i].gel); });
  S.sp *= 0.99; C.liderlik();
}
function aranan() { const l = D.BALIK.filter(b => S.acik.includes(b.bolge) && b.rar < 4); S.aranan = [sec(l).id, sec(l).id]; }

/* ---- sayaç, başarım, görev ---- */
C.say = (k, n = 1) => { S.sayac[k] = (S.sayac[k] || 0) + n; basKontrol(k); };
C.enb = (k, n) => { if (n > (S.sayac[k] || 0)) { S.sayac[k] = n; basKontrol(k); } };
C.sy = k => S.sayac[k] || 0;
C.odulBirim = () => D.BOLGE[Math.max(...S.acik)].val;
function basKontrol(k) {
  for (const b of D.BASARIM) if (b.say === k && !S.bas[b.id] && C.sy(k) >= b.hedef) {
    S.bas[b.id] = Date.now(); const o = Math.round(b.kat * 25 * Math.pow(C.odulBirim() / 17, 0.75)); kazan(o); S.ap += Math.ceil(b.kat / 3); C.olay('basarim', b, o);
  }
}
C.hikaye = () => { const h = D.HIKAYE[S.hik]; return h ? { ad: h[0], met: h[1], var: Math.min(h[3], C.sy(h[2])), hedef: h[3], odul: h[4], bitti: C.sy(h[2]) >= h[3] } : null; };
C.hikayeAl = () => { const h = C.hikaye(); if (!h || !h.bitti) return 0; kazan(h.odul); C.xp(20 + S.hik * 15); S.hik++; return h.odul; };
const GT = [
  ['yakala', n => n + ' balık yakala', [5, 8, 10], 2.2], ['satis', n => n + ' balık sat', [5, 8], 1.5], ['rarUst', n => n + ' sıra dışı ya da üstü balık yakala', [2, 3, 4], 2.4],
  ['mukAtis', n => n + ' mükemmel atış yap', [3, 5], 1.6], ['mukCek', n => n + ' mükemmel çekiş yap', [2, 4], 1.6], ['birak', n => n + ' balığı suya bırak', [2, 3], 2.4], ['temiz', n => n + ' temiz mücadele kazan', [2, 4], 2], ['geceAv', n => 'Gece ' + n + ' balık yakala', [2, 3], 2]
];
function gunluk() {
  const l = GT.slice().sort(() => R() - 0.5).slice(0, 3);
  S.gun = { g: C.gunNo(), l: l.map(([k, , ns, c]) => { const n = sec(ns); return { k, n, bas: C.sy(k), odul: Math.round(C.odulBirim() * n * c * 0.45), al: false }; }) };
}
C.gunMet = q => GT.find(g => g[0] === q.k)[1](q.n);
C.gunVar = q => Math.min(q.n, C.sy(q.k) - q.bas);
C.gunAl = i => { const q = S.gun.l[i]; if (!q || q.al || C.gunVar(q) < q.n) return 0; q.al = true; kazan(q.odul); S.ap += 1; C.say('gunluk'); C.xp(15 * (1 + Math.max(...S.acik) * 0.4)); return q.odul; };

/* ---- para, deneyim ---- */
function kazan(n) { S.para += n; C.say('kazanc', n); }
C.kazan = kazan;
C.harca = n => { if (S.para < n) return false; S.para -= n; return true; };
C.gerekXp = l => Math.round(16 * Math.pow(l, 1.95));
C.xp = n => { S.xp += n; let y = 0; while (S.xp >= C.gerekXp(S.lv)) { S.xp -= C.gerekXp(S.lv); S.lv++; y++; } if (y) { C.olay('seviye', S.lv); } return y; };

/* ---- ekipman ---- */
C.parca = k => S.sahip[k].find(x => x.t === S.ekp[k]);
C.ek = k => D.EKP[k].s[S.ekp[k]];
C.ustLv = k => Math.min(20, Math.floor(Math.sqrt((S.ust[k] || 0) / 12)));
C.verim = k => { const p = C.parca(k), m = C.ek(k).day || 1; return (0.65 + 0.35 * Math.min(1, p.d / (m * 0.45))) * (1 + (k in S.ust ? C.ustLv(k) * 0.01 : 0)); };
C.ars = k => S.ars[k] || 0;
C.guc = () => Math.sqrt(C.ek('olta').guc * C.verim('olta') * C.ek('misina').guc * C.verim('misina'));
C.ekpAl = (k, t) => {
  const e = D.EKP[k].s[t]; if (!e || S.sahip[k].some(x => x.t === t)) return 'Zaten sende.';
  if (t > Math.max(...S.sahip[k].map(x => x.t)) + 1) return 'Önce bir önceki seviyeyi al.';
  if (!C.harca(e.fiyat)) return 'Paran yetmiyor.';
  S.sahip[k].push({ t, d: e.day || 0 }); S.ekp[k] = t; C.say('gelistir'); return '';
};
C.ekpSec = (k, t) => { if (S.sahip[k].some(x => x.t === t)) { S.ekp[k] = t; return ''; } return 'Bu parça sende yok.'; };
C.onarimBedel = k => { const p = C.parca(k), e = C.ek(k); if (!e.day || p.d >= e.day - 0.5) return 0; return Math.max(1, Math.ceil((1 - p.d / e.day) * (4 + e.fiyat * 0.07))); };
C.onar = k => { const b = C.onarimBedel(k); if (!b) return 'Onarıma gerek yok.'; if (!C.harca(b)) return 'Paran yetmiyor.'; C.parca(k).d = C.ek(k).day; return ''; };
C.yipran = (k, n) => { const p = C.parca(k); p.d = Math.max(0, p.d - n); };
C.tekneYer = () => { const t = S.tek[S.aktif]; return t ? D.TEKNE[t.i].yer + 3 * (t.up.depo || 0) : 0; };
C.yer = () => C.ek('kutu').yer + C.tekneYer();
C.yemAl = (id, n) => { const y = D.YEM.find(x => x.id === id); if (S.lv < y.acik) return y.acik + '. seviyede açılır.'; if (!C.harca(y.fiyat * n)) return 'Paran yetmiyor.'; S.yem[id] = (S.yem[id] || 0) + n; return ''; };
C.yemTopla = () => { if ((S.yem.w || 0) >= 5) return 'Solucan kutunda zaten yeterince var.'; S.yem.w = 5; return ''; };

/* ---- balık üretimi ---- */
const EV = 'soag', ME = 'iysk';
C.sans = () => 1 + (C.ek('sonar').sans + 6 * C.ars('sans') + 3 * ((S.tek[S.aktif] || { up: {} }).up.sonar || 0)) / 100;
C.agirlik = (b, ops = {}) => {
  const ev = ops.evre ?? C.evre(), mv = ops.mevsim ?? C.mevsim(), hv = ops.hava ?? C.hava(b.bolge);
  let w = D.RAR[b.rar].w;
  if (ops.yem) w *= b.yem.includes(ops.yem) ? 1 : 0.1;
  if (!b.evre.includes(EV[ev])) w *= b.rar >= 3 ? 0 : 0.1;
  if (!b.mev.includes(ME[mv])) w *= b.rar >= 2 ? 0 : 0.2;
  if (hv === 3 && b.evre === 'g') w *= 1.5; if (hv === 5 && b.rar >= 3) w *= 1.5; if (hv === 2 && b.rar >= 1) w *= 1.2;
  if (b.rar >= 2) w *= (ops.sans || 1) * (0.4 + 0.6 * S.pop[b.bolge]);
  if (b.rar >= 4 && !ops.rakip) w *= 1 + Math.min(2, (S.iz[b.bolge] || 0) / 60) + (C.bolgeTur(b.bolge) >= 5 ? 0.5 : 0);
  /* çeşitlilik: son yakalananlar geri çekilir, henüz keşfedilmemiş türler biraz öne çıkar */
  if (ops.cesit) { const k = S.sonB.lastIndexOf(b.id); if (k >= 0) w *= [0.45, 0.3, 0.2, 0.12, 0.06][Math.max(0, k - S.sonB.length + 5)]; if (!S.ans[b.id]) w *= 1.5; }
  return w;
};
C.bolgeTur = i => D.BOLGE[i].balik.filter(id => S.ans[id]).length;
C.sec = (bolge, ops) => {
  const l = D.BOLGE[bolge].balik.map(id => D.BM[id]), w = l.map(b => C.agirlik(b, ops)); let t = w.reduce((a, x) => a + x, 0);
  if (t <= 0) return l[0]; let r = R() * t; for (let i = 0; i < l.length; i++) { r -= w[i]; if (r < 0) return l[i]; } return l[0];
};
C.boyut = (bonus = 0) => cl((R() + R() + R()) / 3 * 0.9 + (R() < 0.06 ? 0.22 : 0) + bonus, 0.01, 1);
C.uret = (b, ops = {}) => {
  const x = ops.x ?? C.boyut(ops.bonus), kg = b.kg[0] * Math.pow(b.kg[1] / b.kg[0], x) * (0.95 + R() * 0.1), cm = b.cm[0] * Math.pow(b.cm[1] / b.cm[0], x) * (0.98 + R() * 0.04);
  let v = 0; if (!ops.duz && R() < 0.023) { let r = R() * 23; for (let i = 1; i < 5; i++) { r -= D.VARYANT[i].w; if (r < 0) { v = i; break; } } v = v || 1; }
  return { b: b.id, x, kg: +kg.toPrecision(3), cm: Math.round(cm * 10) / 10, v, g: 0.85 + R() * 0.35 };
};
C.hazSans = () => 0.055 * (1 + 0.1 * C.ars('hazine'));
C.isir = (yem, ops = {}) => {  // oltaya ne geldi?
  const bl = S.bolge;
  if (ops.harita) return { haz: hazineSec(true) };
  if (C.sy('yakala') > 5 && R() < C.hazSans() * (ops.atis === 2 ? 1.3 : 1)) return { haz: hazineSec() };
  const oz = D.OZEL[bl]; if (!S.ozel.includes(bl) && C.bolgeTur(bl) >= 5 && R() < 0.012) {
    const b = D.BM[oz[0]], f = C.uret(b, { x: 1, duz: 1 }); f.kg = +(f.kg * 1.35).toPrecision(3); f.cm = Math.round(f.cm * 11) / 10; f.oz = bl; f.g = 1.25; return f;
  }
  const s = C.sans() * (ops.atis === 2 ? 1.25 : 1) * (ops.suru ? 1.15 : 1);
  const b = C.sec(bl, { yem, sans: s, cesit: 1 }); S.sonB.push(b.id); if (S.sonB.length > 5) S.sonB.shift(); return C.uret(b, { bonus: (ops.atis === 2 ? 0.05 : 0) + (ops.uzak || 0) });
};
C.zorluk = f => {  // balığın gücü / ekipmanın gücü
  const b = D.BM[f.b], P = 7.6 * Math.pow(1.305, b.bolge) * D.RAR[b.rar].pow * (f.oz !== undefined ? 1.45 : 1) * (0.72 + 0.62 * f.x) * f.g;
  return P / C.guc();
};

/* ---- değer ve satış ---- */
C.taban = f => { const b = D.BM[f.b]; return b.deger * (0.5 + 1.25 * Math.pow(f.x, 1.15)) * D.VARYANT[f.v].mul * (f.oz !== undefined ? 6 : 1); };
C.taze = f => { const h = (S.t - f.t) / 60; return Math.max(0.4, 1 - h * 0.012 * (1 - C.ek('sogutma').koru / 100)); };
C.mevCarp = b => b.mev === 'iysk' ? 1 : b.mev.includes(ME[C.mevsim()]) ? 0.95 : 1.25;
C.fiyat = f => { const b = D.BM[f.b]; return Math.max(1, Math.round(C.taban(f) * (f.q || 1) * C.taze(f) * (S.tal[f.b] ?? 1) * C.mevCarp(b) * (S.aranan.includes(f.b) ? 1.4 : 1) * (1 + 0.03 * C.ars('pazar')))); };
C.sat = uids => {
  let top = 0, n = 0;
  for (const u of uids) { const i = S.env.findIndex(f => f.i === u); if (i < 0) continue; const f = S.env[i]; top += C.fiyat(f); S.tal[f.b] = Math.max(0.45, (S.tal[f.b] ?? 1) * 0.965); S.env.splice(i, 1); n++; }
  if (n) { kazan(top); C.say('satis', n); } return { top, n };
};
C.bul = u => S.env.find(f => f.i === u);
const cikar = u => { const i = S.env.findIndex(f => f.i === u); return i < 0 ? null : S.env.splice(i, 1)[0]; };
C.birak = f => {
  const b = D.BM[f.b]; S.pop[f.r ?? S.bolge] = Math.min(1, S.pop[f.r ?? S.bolge] + 0.004); S.itibar = cl(S.itibar + 0.4, 0, 100);
  C.say('birak'); C.xp(4 * D.RAR[b.rar].xp * (1 + b.bolge * 0.45)); if (b.akv === 'p') S.ap += 2 + b.rar;
};
C.birakEnv = u => { const f = cikar(u); if (f) C.birak(f); return !!f; };
/* yakalama kaydı: ansiklopedi, sayaçlar, deneyim. Saklama kararı ayrıca verilir. */
C.yakala = (f, o) => {
  const b = D.BM[f.b], yeniT = !S.ans[b.id]; f.i = S.uid++; f.t = S.t; f.r = S.bolge; f.y = o.yem; f.d = Date.now(); f.q = o.kalite;
  const a = S.ans[b.id] || (S.ans[b.id] = { n: 0, kg: 0, cm: 0, ilk: S.t, v: [], d: f.d }); const rekor = !yeniT && f.kg > a.kg;
  a.n++; a.kg = Math.max(a.kg, f.kg); a.cm = Math.max(a.cm, f.cm); if (f.v && !a.v.includes(f.v)) a.v.push(f.v);
  const R0 = D.RAR[b.rar];
  C.say('yakala'); C.say('rar' + b.rar); if (b.rar) C.say('rarUst'); if (f.v) C.say('varyant'); if (b.id === 'sonsuzluk') C.say('rar6s');
  if (f.oz !== undefined) { S.ozel.push(f.oz); C.say('ozel'); C.say('rar6'); }
  if (o.temiz) C.say('temiz'); if (o.kilpayi) C.say('kilpayi'); if (C.evre() === 3) C.say('geceAv'); const h = C.hava(); if (h === 5) C.say('firtinaAv'); if (h === 6) C.say('karAv');
  S.sayac.seri = C.sy('seri') + 1; S.sayac.kacir = 0; C.enb('enSeri', S.sayac.seri); C.enb('enKg', f.kg); C.enb('enCm', f.cm);
  S.iz[b.bolge] = b.rar >= 4 ? 0 : (S.iz[b.bolge] || 0) + 1;
  const rk = S.rekor[S.bolge] || (S.rekor[S.bolge] = { kg: 0 }); const bolgeRekor = f.kg > rk.kg; if (bolgeRekor) { S.rekor[S.bolge] = { kg: f.kg, cm: f.cm, b: f.b }; }
  for (const k in S.ust) S.ust[k] += 1 + b.rar;
  const xp = Math.round(10 * R0.xp * (1 + b.bolge * 0.45) * (0.8 + 0.4 * f.x) * (1 + C.ek('kamera').xp / 100) * (yeniT ? 2 : 1)); C.xp(xp);
  if (yeniT) { C.say('tur'); S.ap += 1 + b.rar; kazan(Math.round(b.deger * 0.5)); }
  if (S.turn && S.turn.b === S.bolge) C.turnEkle(f);
  return { yeni: yeniT, rekor, bolgeRekor, xp };
};
C.kacir = () => { S.sayac.seri = 0; S.sayac.kacir = C.sy('kacir') + 1; C.enb('kacSeri', S.sayac.kacir); C.say('kacan'); };
C.kotaKalan = (b = S.bolge) => { if (S.kota.g !== C.gunNo()) S.kota = { g: C.gunNo(), n: {} }; return C.KOTA - (S.kota.n[b] || 0); };
C.sakla = f => {
  const b = D.BM[f.b]; if (b.akv === 'p') return 'Bu tür oyunda koruma altında, yalnızca suya bırakılabilir.';
  if (S.env.length >= C.yer()) return 'Depon dolu. Önce pazarda yer aç.';
  const k = C.kotaKalan(), asim = k <= 0; S.kota.n[S.bolge] = (S.kota.n[S.bolge] || 0) + 1;
  S.pop[S.bolge] = Math.max(0.15, S.pop[S.bolge] - (asim ? 0.009 : 0.003)); if (asim) S.itibar = cl(S.itibar - 1, 0, 100);
  S.env.push(f); return '';
};

/* ---- hazineler ---- */
function hazineSec(iyi) {
  const bl = S.bolge, ih = { 8: 'harita', 9: 'harita', 10: 'muhur', 11: 'muhur', 12: 'cekirdek' }[bl];
  const gerek = ih && (S.anahtar[ih] || 0) < 3;
  if (gerek && (iyi || R() < 0.5)) return { anahtar: ih };
  let l = D.HAZINE.filter(h => h.min <= bl && h.min >= bl - 7); if (iyi) l = l.filter(h => h.mul >= Math.max(...l.map(x => x.mul)) * 0.4);
  const yok = l.filter(h => !S.haz[h.id]); return { id: (yok.length && R() < 0.45 ? sec(yok) : sec(l)).id, iyi };
}
C.hazineAl = h => {
  C.say('hazine'); const v = D.BOLGE[S.bolge].val; C.xp(25 * (1 + S.bolge * 0.45));
  if (h.anahtar) { S.anahtar[h.anahtar] = (S.anahtar[h.anahtar] || 0) + 1; return { ad: D.BOLGE.find(b => b.anahtar && b.anahtar[0] === h.anahtar).anahtar[2], tur: 'Anahtar keşif', bilgi: 'Yeni bir bölgeye giden yolun parçası. (' + S.anahtar[h.anahtar] + '/3)', deger: 0, gorsel: 'anahtar' }; }
  const x = D.HM[h.id], yeni = !S.haz[x.id]; S.haz[x.id] = (S.haz[x.id] || 0) + 1; if (yeni) { C.say('muze'); S.ap += 2; }
  const deger = Math.round(v * x.mul * 0.45 * (h.iyi ? 2.2 : 1)); kazan(deger);
  let ek = ''; if (x.tur === 'harita' || (x.tur === 'sise' && R() < 0.5)) { S.hharita++; ek = ' Bir harita parçası buldun.'; if (S.hharita >= 2 && !S.hgorev) { S.hharita -= 2; S.hgorev = { b: sec(S.acik), m: 0.35 + R() * 0.5 }; ek = ' Parçalar birleşti: ' + D.BOLGE[S.hgorev.b].ad + ' haritasında bir X işareti belirdi!'; } }
  return { ad: x.ad, tur: D.HAZTUR[x.tur], bilgi: x.bilgi + ek, deger, yeni, gorsel: x.tur };
};
C.haritaBitti = () => { S.hgorev = null; C.say('harita'); };

/* ---- bölge ve tekne ---- */
C.bolgeEngel = i => {
  const b = D.BOLGE[i], e = []; if (S.lv < b.lv) e.push('Seviye ' + b.lv);
  if (b.tekne >= 0 && !S.tek.some(t => t.i >= b.tekne)) e.push(D.TEKNE[b.tekne].ad);
  if (b.anahtar && (S.anahtar[b.anahtar[0]] || 0) < b.anahtar[1]) e.push(b.anahtar[2] + ' ' + (S.anahtar[b.anahtar[0]] || 0) + '/' + b.anahtar[1]);
  if (i > 0 && !S.acik.includes(i - 1)) e.push(D.BOLGE[i - 1].kisa + ' bölgesini aç'); return e;
};
C.bolgeAc = i => { if (S.acik.includes(i)) return 'Zaten açık.'; const e = C.bolgeEngel(i); if (e.length) return 'Eksik: ' + e.join(', '); if (!C.harca(D.BOLGE[i].ucret)) return 'Paran yetmiyor.'; S.acik.push(i); C.enb('bolge', S.acik.length); aranan(); return ''; };
C.git = i => { if (!S.acik.includes(i)) return 'Bu bölge kilitli.'; S.bolge = i; const b = D.BOLGE[i]; if (b.tekne >= 0 && (S.aktif < 0 || S.tek[S.aktif].i < b.tekne)) S.aktif = S.tek.findIndex(t => t.i >= b.tekne); return ''; };
C.tekneAl = i => { if (S.tek.some(t => t.i === i)) return 'Bu araç zaten sende.'; if (i > 0 && !S.tek.some(t => t.i === i - 1)) return 'Önce ' + D.TEKNE[i - 1].ad + ' almalısın.'; const t = D.TEKNE[i]; if (!C.harca(t.fiyat)) return 'Paran yetmiyor.'; S.tek.push({ i, d: t.day, yak: t.yakit, up: {} }); S.aktif = S.tek.length - 1; C.enb('tekne', S.tek.length); return ''; };
C.tekneSec = j => { const t = S.tek[j], g = D.BOLGE[S.bolge].tekne; if (!t) return 'Bu araç yok.'; if (g >= 0 && t.i < g) return 'Bulunduğun bölge için bu araç yetersiz.'; S.aktif = j; return ''; };
C.depoYak = t => Math.round(D.TEKNE[t.i].yakit * (1 + 0.2 * (t.up.depo2 || 0)));
C.yakitBirim = t => D.TEKNE[t.i].birim * (1 - 0.08 * (t.up.motor || 0));
C.yakitAl = j => { const t = S.tek[j], ek = C.depoYak(t) - t.yak, b = C.yakitBirim(t); if (ek < 1) return 'Depo dolu.'; const n = b ? Math.min(ek, Math.floor(S.para / b)) : ek; if (n < 1) return 'Paran yetmiyor.'; S.para -= Math.round(n * b); t.yak += n; return ''; };
C.tekneBakim = t => Math.ceil((1 - t.d / D.TEKNE[t.i].day) * D.TEKNE[t.i].fiyat * 0.035);
C.tekneOnar = j => { const t = S.tek[j], b = C.tekneBakim(t); if (b < 1) return 'Bakıma gerek yok.'; if (!C.harca(b)) return 'Paran yetmiyor.'; t.d = D.TEKNE[t.i].day; return ''; };
C.tekGelFiyat = (t, k) => Math.round(D.TEKNE[t.i].fiyat * 0.12 * Math.pow(1.7, t.up[k] || 0));
C.tekneGel = (j, k) => { const t = S.tek[j]; if ((t.up[k] || 0) >= 5) return 'En yüksek seviyede.'; if (!C.harca(C.tekGelFiyat(t, k))) return 'Paran yetmiyor.'; t.up[k] = (t.up[k] || 0) + 1; return ''; };
C.atisHazir = () => {
  if (!(S.yem[S.sy] > 0)) return 'Seçili yemin bitti.';
  const g = D.BOLGE[S.bolge].tekne; if (g >= 0) { const t = S.tek[S.aktif]; if (!t) return 'Bu bölge tekne ister.'; if (D.TEKNE[t.i].birim && t.yak < 1) return 'Yakıt bitti.'; } return '';
};
C.atis = () => { if (D.BOLGE[S.bolge].tekne >= 0) { const t = S.tek[S.aktif]; if (D.TEKNE[t.i].birim) t.yak = Math.max(0, t.yak - 1); t.d = Math.max(0, t.d - 0.5 * (1 - 0.1 * (t.up.govde || 0)) * (C.hava() === 5 ? 2 : 1)); } };
C.yemHarca = () => { if (R() * 100 < C.ek('yemkiti').tasarruf + 5 * C.ars('yem')) return false; S.yem[S.sy] = Math.max(0, (S.yem[S.sy] || 0) - 1); return true; };

/* ---- siparişler ---- */
function siparisUret(tip) {
  const ac = S.acik.slice().sort((a, b) => b - a).slice(0, 3), l = D.BALIK.filter(b => ac.includes(b.bolge) && b.akv !== 'p' && b.mev.includes(ME[C.mevsim()]));
  const uy = D.YEM.filter(y => y.acik <= S.lv).map(y => y.id), l2 = l.filter(b => [...b.yem].some(y => uy.includes(y)));
  if (tip === 'restoran') { const b = sec(l2.filter(b => b.rar <= 1)) || D.BM.sazan, n = b.rar ? ri(1, 2) : ri(2, 3); return { tip, b: b.id, n, odul: Math.round(b.deger * n * 1.75), kim: sec(['Martı Lokantası', 'Yosun Meyhanesi', 'Kaptanın Sofrası', 'Dalga Restoran', 'Deniz Feneri Bistro']) }; }
  if (tip === 'koleksiyon') { const b = sec(l2.filter(b => b.rar >= 1 && b.rar <= 3)) || D.BM.turna, x = 0.45 + R() * 0.2; return { tip, b: b.id, n: 1, cm: Math.round(b.cm[0] * Math.pow(b.cm[1] / b.cm[0], x)), odul: Math.round(b.deger * 3), kim: sec(['Koleksiyoncu Asaf Bey', 'Madam Opal', 'Profesör Midye', 'Gizemli alıcı']) }; }
  const b = sec(l2.filter(b => b.rar <= 2)) || D.BM.sazan; return { tip, b: b.id, n: 1, odul: Math.round(b.deger * 0.7), ap: 4 + b.rar * 3, kim: sec(['Deniz Araştırma Enstitüsü', 'Dr. Lale Akıntı', 'Göl Ekolojisi Birimi']) };
}
function siparisYenile() { S.sip = ['restoran', 'restoran', 'koleksiyon', 'arastirma'].map(siparisUret); }
C.sipUygun = q => S.env.filter(f => f.b === q.b && (!q.cm || f.cm >= q.cm)).sort((a, b) => C.taban(a) - C.taban(b));
C.sipVer = i => { const q = S.sip[i], u = C.sipUygun(q); if (u.length < q.n) return null; u.slice(0, q.n).forEach(f => cikar(f.i)); const o = Math.round(q.odul * (0.85 + S.itibar / 330)); kazan(o); if (q.ap) S.ap += Math.round(q.ap * (S.tek[S.aktif] && S.tek[S.aktif].i === 5 ? 1.2 : 1)); S.itibar = cl(S.itibar + 1, 0, 100); C.say('siparis'); C.xp(18 * (1 + D.BM[q.b].bolge * 0.45)); S.sip[i] = siparisUret(q.tip); return { para: o, ap: q.ap }; };

/* ---- araştırma ---- */
C.arsFiyat = k => Math.round(8 * Math.pow(1.75, C.ars(k)));
C.arsAl = k => { if (C.ars(k) >= 10) return 'En yüksek seviyede.'; const f = C.arsFiyat(k); if (S.ap < f) return 'Araştırma puanın yetmiyor.'; S.ap -= f; S.ars[k] = C.ars(k) + 1; return ''; };
/* koleksiyon ödülleri */
C.kolOdul = (i, p) => { const b = D.BOLGE[i], k = i + '_' + p, ger = p === 1 ? Math.ceil(b.balik.length / 2) : b.balik.length; return { k, ger, var: C.bolgeTur(i), odul: Math.round(b.val * (p === 1 ? 12 : 60)), ap: p === 1 ? 5 : 20, al: !!S.odul[k] }; };
C.kolAl = (i, p) => { const o = C.kolOdul(i, p); if (o.al || o.var < o.ger) return null; S.odul[o.k] = 1; kazan(o.odul); S.ap += o.ap; return o; };

/* ---- işletmeler ---- */
C.islAl = i => { const d = D.ISLET[i]; if (S.isl[d.id]) return 'Zaten senin.'; if (S.lv < d.lv) return d.lv + '. seviyede açılır.'; if (i > 0 && !S.isl[D.ISLET[i - 1].id]) return 'Önce ' + D.ISLET[i - 1].ad + ' aç.'; if (!C.harca(d.fiyat)) return 'Paran yetmiyor.'; S.isl[d.id] = { lv: 1, per: 1, stok: 0, adet: 0, top: 0 }; C.say('isletme'); return ''; };
C.islYukFiyat = d => Math.round(d.fiyat * 0.45 * Math.pow(1.5, S.isl[d.id].lv - 1));
C.islYuk = d => { const s = S.isl[d.id]; if (s.lv >= 10) return 'En yüksek seviyede.'; if (!C.harca(C.islYukFiyat(d))) return 'Paran yetmiyor.'; s.lv++; return ''; };
C.islPer = (d, n) => { const s = S.isl[d.id], y = s.per + n; if (y < 0 || y > d.personel) return 'Personel sınırı.'; s.per = y; return ''; };
C.islStokMax = d => Math.round(d.stok * (1 + 0.3 * (S.isl[d.id].lv - 1)));
C.islUygun = (d, f) => D.BM[f.b].rar >= d.rarMin;
C.islStok = (d, uids) => { const s = S.isl[d.id], mx = C.islStokMax(d); let n = 0; for (const u of uids) { const f = C.bul(u); if (!f || !C.islUygun(d, f)) continue; const v = C.taban(f) * (f.q || 1) * C.taze(f); if (s.stok + v > mx) continue; s.stok += v; s.adet++; cikar(u); n++; } return n; };
C.islHesap = d => {
  const s = S.isl[d.id], tal = d.musteri * (1 + 0.2 * (s.lv - 1)) * (0.35 + 0.65 * s.per / d.personel) * (1 + 0.04 * C.ars('isle')) * (0.8 + S.itibar / 250) * 1.7;
  const gid = d.kira * (1 + 0.1 * (s.lv - 1)) + d.maas * s.per / d.personel * (1 + 0.1 * (s.lv - 1)); return { tal, gid, bos: tal * 0.55 - gid };
};
C.islTik = (d, dk, ver = 1) => { const s = S.isl[d.id], h = C.islHesap(d), tal = h.tal * dk * ver, sat = Math.min(s.stok, tal); s.stok -= sat; if (s.stok < 1) { s.stok = 0; s.adet = 0; } const gel = sat * d.kar + (tal - sat) * 0.55, gid = h.gid * dk * ver; s.top += gel - gid; return { gel, gid }; };

/* ---- filo ---- */
C.SIRKET_FIYAT = 45000;
C.sirketKur = () => { if (S.sirket) return 'Şirketin zaten var.'; if (S.lv < 15) return '15. seviyede açılır.'; if (!C.harca(C.SIRKET_FIYAT)) return 'Paran yetmiyor.'; S.sirket = true; C.sozTeklif(); return ''; };
C.filoMax = () => 5 + Math.floor(S.sube / 2);
C.gemiAl = t => { if (!S.sirket) return 'Önce şirket kur.'; if (S.filo.length >= C.filoMax()) return 'Filo sınırına ulaştın.'; const g = D.FILO[t]; if (!C.harca(g.fiyat)) return 'Paran yetmiyor.'; const bos = D.KAPTAN.map((_, i) => i).filter(i => !S.filo.some(f => f.k === i)); S.filo.push({ t, k: sec(bos), y: +(0.75 + R() * 0.3).toFixed(2), mur: Math.ceil(g.murettebat / 2), rota: Math.max(...S.acik.filter(i => i >= 3), 3), d: 100, sefer: 0, top: 0 }); C.enb('filo', S.filo.length); return ''; };
C.gemiSat = j => { const f = S.filo[j]; if (!f) return 0; const p = Math.round(D.FILO[f.t].fiyat * 0.4 * (0.5 + f.d / 200)); S.filo.splice(j, 1); S.para += p; return p; };
C.kaptanFiyat = f => Math.round(D.FILO[f.t].fiyat * 0.06);
C.kaptanDegis = j => { const f = S.filo[j]; if (!C.harca(C.kaptanFiyat(f))) return 'Paran yetmiyor.'; const bos = D.KAPTAN.map((_, i) => i).filter(i => !S.filo.some(x => x.k === i)); f.k = sec(bos); f.y = +(0.8 + R() * 0.45).toFixed(2); return ''; };
C.gemiMur = (j, n) => { const f = S.filo[j], y = f.mur + n; if (y < 1 || y > D.FILO[f.t].murettebat) return 'Mürettebat sınırı.'; f.mur = y; return ''; };
C.gemiRota = (j, b) => { if (!S.acik.includes(b) || b < 3 || b > 9) return 'Bu rota filoya kapalı.'; S.filo[j].rota = b; return ''; };
C.gemiBakim = f => Math.ceil((1 - f.d / 100) * D.FILO[f.t].fiyat * 0.04);
C.gemiOnar = j => { const f = S.filo[j], b = C.gemiBakim(f); if (b < 1) return 'Bakıma gerek yok.'; if (!C.harca(b)) return 'Paran yetmiyor.'; f.d = 100; return ''; };
C.seferGonder = j => { const f = S.filo[j]; if (f.sefer > 0) return 'Gemi zaten seferde.'; f.sefer = 10; return ''; };
C.gemiHesap = f => {
  const g = D.FILO[f.t], rf = 0.7 + 0.3 * Math.min(2, Math.sqrt(D.BOLGE[f.rota].val / 145)), p = S.pop[f.rota];
  const gel = p < 0.3 ? 0 : g.kap * 170 * rf * f.y * (f.mur / g.murettebat) * (0.35 + 0.65 * p) * (0.5 + f.d / 200) * (1 + 0.04 * C.ars('filo') + 0.06 * S.sube);
  return { gel: f.sefer > 0 ? 0 : gel, gid: g.gider * (0.5 + 0.5 * f.mur / g.murettebat) };
};
C.filoTik = (f, dk, ver = 1) => {
  const h = C.gemiHesap(f), g = D.FILO[f.t]; let gel = h.gel * dk * ver, gid = h.gid * dk * ver, sonuc = null;
  if (f.sefer > 0) { f.sefer -= dk; if (f.sefer <= 0) { f.sefer = 0; const ap = g.kesif * 5 + ri(0, 4), para = Math.round(g.fiyat * 0.004 * g.kesif); S.ap += ap; kazan(para); sonuc = { ap, para }; } }
  else S.pop[f.rota] = Math.max(0.2, S.pop[f.rota] - 0.0003 * Math.sqrt(g.kap) * Math.min(dk, 60));
  f.d = Math.max(10, f.d - 0.12 * dk * ver); f.top += gel - gid;
  if (S.soz && gel) { S.soz.var += gel; } return { gel, gid, sonuc, balik: Math.round(gel / (D.BOLGE[f.rota].val * 0.6)) };
};
C.sozTeklif = () => { S.sozT = [0, 1, 2].map(i => { const n = Math.max(1500, S.filo.reduce((a, f) => a + C.gemiHesap(f).gel, 0) * (25 + i * 35) * (0.8 + R() * 0.5)); return { kim: sec(['Kuzey Konserve', 'Martı Lojistik', 'Ada Otelleri', 'Liman Toptan', 'Okyanus Market']) + ' · ' + (S.sube ? D.SUBE[ri(0, S.sube - 1)][0] : 'Yurt içi'), hedef: Math.round(n), odul: Math.round(n * (0.22 + i * 0.05)), var: 0 }; }); };
C.sozAl = i => { if (S.soz) return 'Devam eden sözleşmen var.'; if (!S.filo.length) return 'Önce bir gemi al.'; S.soz = S.sozT[i]; return ''; };
C.sozBirak = () => { S.soz = null; C.sozTeklif(); };
function sozKontrol() { if (S.soz && S.soz.var >= S.soz.hedef) { const s = S.soz; kazan(s.odul); S.itibar = cl(S.itibar + 2, 0, 100); C.say('sozlesme'); S.soz = null; C.sozTeklif(); return s; } return null; }
C.subeAc = () => { const s = D.SUBE[S.sube]; if (!s) return 'Bütün şubeler açık.'; if (!S.sirket) return 'Önce şirket kur.'; if (!C.harca(s[1])) return 'Paran yetmiyor.'; S.sube++; return ''; };

/* ---- akvaryum ---- */
C.akvAl = i => { const a = D.AKVARYUM[i]; if (S.akv[a.id]) return 'Zaten senin.'; if (!C.harca(a.fiyat)) return 'Paran yetmiyor.'; S.akv[a.id] = []; return ''; };
C.akvUygun = (a, f) => {
  const b = D.BM[f.b]; if (a.kabul === 'holo') return 'Bu bölüme yalnızca kayıt eklenir.';
  if (!a.kabul.includes(b.akv)) return D.AKV_AD[b.akv] + '.'; if (f.cm > a.maxcm) return 'Bu akvaryuma sığmayacak kadar büyük.';
  if (a.id === 'buyuk' && S.akv[a.id].length && D.BM[S.akv[a.id][0].b].akv !== b.akv) return 'Tatlı su ve deniz balıkları aynı suda yaşayamaz.'; return '';
};
const akvSay = () => C.enb('akv', Object.values(S.akv).reduce((n, l) => n + l.length, 0));
C.akvKoy = (i, u) => { const a = D.AKVARYUM[i], l = S.akv[a.id], f = C.bul(u); if (!l || !f) return 'Bulunamadı.'; if (l.length >= a.yer) return 'Bu bölüm dolu.'; const e = C.akvUygun(a, f); if (e) return e; l.push(cikar(u)); akvSay(); return ''; };
C.akvHolo = (i, bid) => { const a = D.AKVARYUM[i], l = S.akv[a.id]; if (!l || a.kabul !== 'holo') return 'Uygun değil.'; if (!S.ans[bid]) return 'Önce keşfetmelisin.'; if (l.length >= a.yer) return 'Bu bölüm dolu.'; if (l.some(f => f.b === bid)) return 'Bu kayıt zaten sergide.'; l.push({ b: bid, holo: 1, cm: S.ans[bid].cm, x: 0.4, v: 0 }); akvSay(); return ''; };
C.akvCikar = (i, j) => { const a = D.AKVARYUM[i], f = S.akv[a.id][j]; if (!f) return 'Bulunamadı.'; if (!f.holo) { if (S.env.length >= C.yer()) return 'Depon dolu.'; S.env.push(f); } S.akv[a.id].splice(j, 1); return ''; };
C.akvGelir = () => { let t = 0; for (const k in S.akv) for (const f of S.akv[k]) t += D.BM[f.b].deger * (f.holo ? 0.0006 : 0.0014); return t; };

/* ---- pasif gelir ve çevrimdışı ---- */
C.pasif = (dk, ver = 1) => {
  const r = { gel: 0, gid: 0, isl: 0, filo: 0, akv: 0, balik: 0, soz: [], sefer: [] };
  for (const d of D.ISLET) if (S.isl[d.id]) { const h = C.islTik(d, dk, ver); r.isl += h.gel; r.gid += h.gid; }
  for (const f of S.filo) { const h = C.filoTik(f, dk, ver); r.filo += h.gel; r.gid += h.gid; r.balik += h.balik; if (h.sonuc) r.sefer.push(h.sonuc); }
  r.akv = C.akvGelir() * dk * ver; r.gel = r.isl + r.filo + r.akv; const net = r.gel - r.gid;
  if (net > 0) kazan(net); else S.para = Math.max(0, S.para + net);
  const s = sozKontrol(); if (s) r.soz.push(s); r.net = net; return r;
};
C.cevrimdisi = (simdi = Date.now()) => {
  const gec = simdi - S.son; if (gec <= 0) { return null; }           // saat geri alınmışsa ödül yok, son işlenen an korunur
  S.son = simdi;                                                        // süre önce "harcanır", sonra ödüllendirilir
  const top = gec / 60000; if (top < 2) return null; const dk = Math.min(C.OFF_MAX, top), par = Math.max(1, Math.ceil(dk / 30));
  const varM = Object.keys(S.isl).length || S.filo.length || C.akvGelir() > 0; let r = null;
  for (let i = 0; i < par; i++) { const q = C.pasif(dk / par, C.OFF_VERIM); if (!r) r = q; else { for (const k of ['gel', 'gid', 'isl', 'filo', 'akv', 'balik', 'net']) r[k] += q[k]; r.soz.push(...q.soz); r.sefer.push(...q.sefer); } C.ilerle(60); }
  r.dk = dk; r.sinir = top > C.OFF_MAX; r.goster = !!varM; return r;
};

/* ---- turnuva ---- */
C.PUAN = [10, 18, 35, 80, 200, 500, 1500];
C.turnPuan = f => Math.round(C.PUAN[D.BM[f.b].rar] * (0.8 + 0.5 * f.x) * (f.oz !== undefined ? 5 : 1));
C.siralama = () => S.rak.map((r, i) => ({ i, ad: D.RAKIP[i].ad, p: r.p, y: r.y })).concat({ i: -1, ad: 'Sen', p: S.sp }).sort((a, b) => b.p - a.p);
C.siram = () => C.siralama().findIndex(x => x.i < 0) + 1;
C.liderlik = () => { const s = C.siram(); if (s === 1) C.enb('liderlik', 1); return s; };
C.haftaTur = () => D.TURNUVA[[0, 2, 3, 5, 1, 4, 6][C.hafta() % 7]];
C.turnUcret = () => Math.round(D.BOLGE[S.bolge].val * 2);
C.turnDeger = (T, l) => { if (T === 'agir') return Math.max(0, ...l.map(f => f.kg)); if (T === 'uzun') return Math.max(0, ...l.map(f => f.cm)); if (T === 'cok' || T === 'tur') return l.length; if (T === 'nadir') return l.length ? Math.max(...l.map(f => D.BM[f.b].rar)) * 1000 + Math.min(999, l.reduce((a, f) => a + C.turnPuan(f), 0)) : 0; return l.reduce((a, f) => a + C.turnPuan(f), 0); };
C.turnBasla = (id, hafta) => {
  const T = D.TURNUVA.find(t => t.id === id); if (S.turn) return 'Süren bir turnuvan var.'; if (S.lv < T.lv) return T.lv + '. seviyede açılır.'; if (T.sira && C.siram() > T.sira) return 'Dünya sıralamasında ilk ' + T.sira + ' gerekli.';
  if (hafta && S.haftaT === C.hafta()) return 'Bu haftanın turnuvasına katıldın.'; const u = C.turnUcret(); if (!C.harca(u)) return 'Katılım ücreti için paran yetmiyor.';
  if (hafta) S.haftaT = C.hafta();
  const ac = D.BOLGE[S.bolge].balik.map(x => D.BM[x]).filter(b => b.rar <= 1 && C.agirlik(b) > 8), hed = id === 'tur' ? (sec(ac) || D.BM[D.BOLGE[S.bolge].balik[0]]).id : null;
  const aday = S.rak.map((r, i) => ({ i, y: r.y, p: r.p })).sort((a, b) => b.p - a.p), bas = id === 'dunya' ? 0 : cl(C.siram() - 5 + ri(-2, 2), 0, aday.length - 7);
  const rak = aday.slice(bas, bas + 7).map(r => {
    const l = []; let z = 8 + R() * 10; const ort = 52 - 28 * r.y;
    while (z < T.sure) { z += ort * (0.6 + R() * 0.8); if (z >= T.sure) break; if (R() < 0.12 + 0.3 * (1 - r.y)) continue; const b = C.sec(S.bolge, { sans: 1 + r.y * 0.4, rakip: 1, yem: hed && R() < 0.8 ? D.BM[hed].yem[0] : sec(D.YEM.filter(y => D.BOLGE[S.bolge].balik.some(q => D.BM[q].yem.includes(y.id)))).id }); const f = C.uret(b, { duz: 1 }); if (hed && b.id !== hed) continue; l.push({ z, b: f.b, kg: f.kg, cm: f.cm, x: f.x }); }
    return { i: r.i, l };
  });
  S.turn = { id, b: S.bolge, hed, sure: T.sure, gec: 0, rak, l: [], ucret: u, hafta: !!hafta }; C.say('turnuva'); return '';
};
C.turnEkle = f => { if (S.turn.hed && f.b !== S.turn.hed) return; S.turn.l.push({ b: f.b, kg: f.kg, cm: f.cm, x: f.x, oz: f.oz }); };
C.turnTablo = () => { const t = S.turn; return t.rak.map(r => ({ i: r.i, ad: D.RAKIP[r.i].ad, d: C.turnDeger(t.id, r.l.filter(f => f.z <= t.gec)) })).concat({ i: -1, ad: 'Sen', d: C.turnDeger(t.id, t.l) }).sort((a, b) => b.d - a.d || a.i - b.i); };
C.turnBitir = () => {
  const t = S.turn; t.gec = t.sure; const tab = C.turnTablo(), s = tab.findIndex(x => x.i < 0) + 1, sifir = tab[s - 1].d <= 0, v = D.BOLGE[t.b].val, k = (t.hafta ? 2.5 : 1) * (t.id === 'dunya' ? 3 : t.id === 'bolge' ? 1.8 : 1) * t.sure / 150;
  const od = sifir ? 0 : Math.round(v * k * ([16, 9, 6, 3, 1.5][s - 1] || 0)), P = [25, 18, 13, 9, 6, 4, 2, 1], pk = t.id === 'dunya' ? 3 : t.hafta ? 2 : 1;
  tab.forEach((x, j) => { if (x.i < 0) { if (!sifir) S.sp += P[j] * pk * 2; } else S.rak[x.i].p += P[j] * pk * 0.5; });
  if (od) kazan(od); if (!sifir && s <= 3) C.say('derece'); if (!sifir && s === 1) C.say('birinci'); C.xp(Math.round((60 - s * 6) * (1 + t.b * 0.45))); S.turn = null; C.liderlik(); return { tab, sira: s, odul: od, id: t.id, sifir };
};

/* ---- kayıt ---- */
const K = 'sonsuzbalikcilik';
const imza = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
C.paket = () => { const s = JSON.stringify(S); return imza(s) + '|' + s; };
C.ac = p => { const i = p.indexOf('|'), s = p.slice(i + 1); if (i < 1 || imza(s) !== p.slice(0, i)) throw new Error('Kayıt bozuk'); const o = JSON.parse(s); if (!o || o.v !== 1 || !Array.isArray(o.acik)) throw new Error('Kayıt tanınmadı'); return C.tamamla(o); };
C.tamamla = o => { const es = S; C.yeni(); const d = S; S = es; const ek = (a, b) => { for (const k in b) if (a[k] === undefined) a[k] = b[k]; return a; }; ek(o, d); ek(o.ayar, d.ayar); ek(o.ekp, d.ekp); ek(o.sahip, d.sahip); ek(o.ust, d.ust); while (o.pop.length < D.BOLGE.length) o.pop.push(1); return o; };
C.depo = null;
C.kaydet = (simdi = Date.now()) => {
  if (!C.depo) return false; if (simdi > S.son) S.son = simdi; S.kayitT = simdi;
  try { if (simdi - S.sonYedek > 300000) { S.sonYedek = simdi; const a = C.depo.getItem(K), b = C.depo.getItem(K + '_y1'); if (b) C.depo.setItem(K + '_y2', b); if (a) C.depo.setItem(K + '_y1', a); } C.depo.setItem(K, C.paket()); return true; } catch (e) { return false; }
};
C.yukle = () => { if (!C.depo) return 'yok'; let var_ = false; for (const k of [K, K + '_y1', K + '_y2']) { let p = null; try { p = C.depo.getItem(k); } catch (e) { } if (!p) continue; var_ = true; try { S = C.ac(p); return k === K ? 'tamam' : 'yedek'; } catch (e) { } } return var_ ? 'bozuk' : 'yok'; };
C.yedekler = () => ['_y1', '_y2'].map(x => { try { const p = C.depo.getItem(K + x); if (!p) return null; const o = C.ac(p); return { k: x, t: o.kayitT, lv: o.lv, para: o.para }; } catch (e) { return null; } }).filter(Boolean);
C.yedekAc = x => { const o = C.ac(C.depo.getItem(K + x)); const son = Math.max(S ? S.son : 0, o.son); S = o; S.son = son; return true; };
const b64 = s => typeof btoa === 'function' ? btoa(unescape(encodeURIComponent(s))) : Buffer.from(s).toString('base64');
const u64 = s => typeof atob === 'function' ? decodeURIComponent(escape(atob(s))) : Buffer.from(s, 'base64').toString();
C.disa = () => 'SB1.' + b64(C.paket());
C.ice = k => { k = k.trim().replace(/\s+/g, ''); if (!k.startsWith('SB1.')) throw new Error('Bu bir yedek kodu değil'); const o = C.ac(u64(k.slice(4))); o.son = Math.max(o.son, S ? S.son : 0); S = o; return true; };
C.sifirla = () => { try { [K, K + '_y1', K + '_y2'].forEach(k => C.depo.removeItem(k)); } catch (e) { } C.yeni(); };

C.tl = n => { n = Math.floor(n); if (n < 1e6) return n.toLocaleString('tr-TR') + ' TL'; for (const [b, a] of [[1e12, 'Tn'], [1e9, 'Mr'], [1e6, 'Mn']]) if (n >= b) return (n / b).toLocaleString('tr-TR', { maximumFractionDigits: 2 }) + ' ' + a + ' TL'; };
C.kgY = k => k < 1 ? Math.round(k * 1000) + ' g' : k.toLocaleString('tr-TR', { maximumFractionDigits: k < 10 ? 2 : k < 100 ? 1 : 0 }) + ' kg';
C.cmY = c => c >= 100 ? (c / 100).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' m' : c.toLocaleString('tr-TR') + ' cm';
root.C = C;
})(typeof window !== 'undefined' ? window : globalThis);
