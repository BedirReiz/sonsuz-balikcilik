/* Uzun süreli denge ölçümü: yapay oyuncu 100 TL ile başlar, gerçekçi sürelerle oynar. Kullanım: node test/denge.js [saat] [yetenek] [tohum] */
require('../js/balik2.js'); require('../js/data.js'); require('../js/core.js'); require('../js/fight.js');
const { D, C, Mucadele } = globalThis; let s = +(process.argv[4] || 7);
const rnd = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
C.rnd = rnd; const SAAT = +(process.argv[2] || 30), Y = +(process.argv[3] || 0.6), SESSIZ = process.argv[5] === 'q';
C.yeni(); const S = C.S; let sn = 0, kayip = { koptu: 0, kacti: 0, kanca: 0, makara: 0 }, tutulan = 0, fs = 0, ilkGel = 0, enAz = 1e9, pas = 0, akt = 0; const gun = [];
const gec = x => { sn += x; C.ilerle(x * C.DK); S._p = (S._p || 0) + x; if (S._p > 60) { const r = C.pasif(S._p / 60); pas += r.net; S._p = 0; } };
const alisveris = () => {
  const yer = C.yer(); if (S.env.length >= Math.min(yer - 1, 12)) { const once = S.para; for (let i = 0; i < 4; i++) C.sipVer(i); C.sat(S.env.map(f => f.i)); akt += S.para - once; gec(12); }
  for (let i = 0; i < 3; i++) C.gunAl(i); while (C.hikayeAl()) { }
  for (const k of ['olta', 'misina', 'makara', 'kanca']) if (C.parca(k).d < (C.ek(k).day * 0.4)) C.onar(k);
  if (S.aktif >= 0) { const t = S.tek[S.aktif]; if (t.yak < 3) C.yakitAl(S.aktif); if (t.d < D.TEKNE[t.i].day * 0.3) C.tekneOnar(S.aktif); }
  const n = Math.max(...S.acik) + 1, B = D.BOLGE[n], h = B ? B.ucret + (B.tekne >= 0 && !S.tek.some(t => t.i >= B.tekne) ? D.TEKNE.slice(S.tek.length, B.tekne + 1).reduce((a, t) => a + t.fiyat, 0) : 0) : 0;
  if (B) { while (S.tek.length <= B.tekne && S.lv >= B.lv - 2 && !C.tekneAl(S.tek.length)); if (!C.bolgeAc(n)) { C.git(n); gun.push([D.BOLGE[n].kisa, sn, S.lv, S.ekp.olta]); } }
  for (const k of ['sans', 'gergin', 'pazar', 'hazine']) if (S.ap > C.arsFiyat(k) * 2) C.arsAl(k);
  for (let d = 0; d < 11; d++) { const k = D.EKP_SIRA[d], t = S.ekp[k] + 1, e = D.EKP[k].s[t]; if (!e) continue; const ana = ['olta', 'misina', 'makara', 'kanca'].includes(k); if (S.para > e.fiyat * (ana ? 1.15 : 4) && (!h || S.lv < B.lv || e.fiyat < h * 0.5 || ana && C.guc() < 10 * Math.pow(1.275, S.bolge))) { if (!C.ekpAl(k, t) && !ilkGel) ilkGel = sn; } }
  D.ISLET.forEach((d, i) => { if (S.para > d.fiyat * 2.5) C.islAl(i); else if (S.isl[d.id] && S.isl[d.id].lv < 10 && S.para > C.islYukFiyat(d) * 6) C.islYuk(d); if (S.isl[d.id] && S.isl[d.id].per < d.personel) C.islPer(d, 1); });
  if (S.lv >= 15 && S.para > C.SIRKET_FIYAT * 3) C.sirketKur(); D.FILO.forEach((g, i) => { if (S.para > g.fiyat * 3 && (S.filo.length < 2 || i > 1)) C.gemiAl(i); }); S.filo.forEach((f, j) => { f.mur = D.FILO[f.t].murettebat; if (f.d < 50) C.gemiOnar(j); });
  const uy = D.YEM.filter(y => y.acik <= S.lv).map(y => { let p = 0; const l = D.BOLGE[S.bolge].balik.map(x => D.BM[x]), w = l.map(b => C.agirlik(b, { yem: y.id })), t = w.reduce((a, x) => a + x, 0); l.forEach((b, i) => p += w[i] / t * b.deger); return [y, p - y.fiyat]; }).sort((a, b) => b[1] - a[1]); S.sy = uy[0][0].id;
  if ((S.yem[S.sy] || 0) < 2) { if (C.yemAl(S.sy, Math.min(10, Math.floor(S.para * 0.5 / D.YEM.find(y => y.id === S.sy).fiyat)) || 1)) { S.sy = 'w'; if (!(S.yem.w > 0)) C.yemTopla(); } }
};
while (sn < SAAT * 3600) {
  alisveris(); if (C.atisHazir()) { if (D.BOLGE[S.bolge].tekne >= 0) { C.yakitAl(S.aktif); if (C.atisHazir()) C.git(2); } if (!(S.yem[S.sy] > 0)) { S.sy = 'w'; S.yem.w = S.yem.w || 5; } }
  C.atis(); const atis = rnd() < Y * 0.6 ? 2 : 1; if (atis === 2) C.say('mukAtis'); gec(9 + rnd() * 5); const f = C.isir(S.sy, { atis });
  const o = f.haz ? 0.5 : C.zorluk(f), b = f.haz ? null : D.BM[f.b];
  const m = new Mucadele({ oran: o, rar: b ? b.rar : 0, dav: b ? b.dav : 'h', mesafe: 12 + rnd() * 12, uzun: C.ek('makara').uzun, hiz: C.ek('makara').hiz, tol: C.ek('misina').tol * (1 + 0.08 * C.ars('gergin')), tut: C.ek('kanca').tut, menzil: C.ek('ag').menzil, hazine: !!f.haz, hassas: C.ek('olta').has, hava: C.hava() }, rnd);
  const bot = Mucadele.bot(m, Y, rnd); let r = null; while (!r) r = m.adim(1 / 60, bot(1 / 60)); fs += m.t; C.yemHarca(); gec(m.t + 4);
  ['olta', 'misina', 'makara', 'kanca'].forEach(k => C.yipran(k, 0.45)); C.yipran('olta', m.ustTop);
  if (r === 'yakalandi') { tutulan++; if (f.haz) C.hazineAl(f.haz); else { C.yakala(f, { yem: S.sy, kalite: 0.9 + rnd() * 0.15, temiz: m.enGer < 90 }); if (C.sakla(f)) C.birak(f); } } else { kayip[r]++; C.kacir(); if (r === 'koptu') C.yipran('misina', 5); if (r === 'kanca') C.yipran('kanca', 4); }
  enAz = Math.min(enAz, S.para);
}
const ilk = gun.map(g => `${g[0]}: ${(g[1] / 3600).toFixed(1)}s lv${g[2]} olta${g[3]}`);
const oz = { yetenek: Y, saat: SAAT, ilkGelistirmeDk: +(ilkGel / 60).toFixed(1), tutulan, kayip, ortMucadele: +(fs / (tutulan + Object.values(kayip).reduce((a, b) => a + b))).toFixed(1), seviye: S.lv, para: C.tl(S.para), toplamKazanc: C.tl(C.sy('kazanc')), tur: Object.keys(S.ans).length, bolge: S.acik.length, basarim: Object.keys(S.bas).length, enAzPara: Math.round(enAz), pasifPay: +(pas / C.sy('kazanc')).toFixed(2), filo: S.filo.length, isletme: Object.keys(S.isl).length };
if (!SESSIZ) { console.log(ilk.join('\n')); console.log(oz); } module.exports = oz;
