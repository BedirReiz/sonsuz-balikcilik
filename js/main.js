/* Sonsuz Balıkçılık — açılış, döngü, kayıt ve uyum */
(function (root) {
'use strict';
const { D, C, Z, V, O, U } = root, kv = document.getElementById('sahne'), c = kv.getContext('2d', { alpha: false });
try { const k = '__sb'; localStorage.setItem(k, '1'); localStorage.removeItem(k); C.depo = localStorage; } catch (e) { C.depo = null; }
const durum = C.yukle(); if (durum === 'yok' || durum === 'bozuk') C.yeni();
let dpr = 1, ort = 16, kotu = 0, son = 0, pas = 0, kay = 0, uz = 0, gizli = false;
const boyutla = U.boyutla = () => {
  const W = kv.clientWidth || window.innerWidth, H = kv.clientHeight || window.innerHeight, q = C.S.ayar.kalite, al = document.getElementById('alt').offsetHeight || 64, yatay = W > H; Z.kal = q === 'dusuk' ? .5 : q === 'yuksek' ? 1 : kotu >= 2 ? .5 : kotu ? .75 : 1;
  dpr = Math.min(window.devicePixelRatio || 1, q === 'dusuk' ? 1 : q === 'yuksek' ? 2.5 : kotu >= 2 ? 1 : kotu ? 1.5 : 2); const enb = 2600; dpr = Math.min(dpr, enb / Math.max(W, H)); kv.width = Math.round(W * dpr); kv.height = Math.round(H * dpr); O.nav = al; Z.boyut(W, H, dpr, Math.round(H * (yatay ? .36 : .29)), Math.round(H * (yatay ? .53 : .41))); O.yerles();
};
U.nav(); boyutla(); window.addEventListener('resize', boyutla); window.addEventListener('pageshow', () => setTimeout(boyutla, 300)); window.addEventListener('orientationchange', () => setTimeout(boyutla, 250)); V.ayar(C.S.ayar.ses, C.S.ayar.muzik);
/* dokunma */
let pid = null; kv.addEventListener('pointerdown', e => { if (pid !== null || U.ekran !== 'balik') return; pid = e.pointerId; try { kv.setPointerCapture(pid); } catch (x) { } O.dokun(e.clientX, e.clientY); e.preventDefault(); }); kv.addEventListener('pointermove', e => { if (e.pointerId === pid) O.surukle(e.clientX, e.clientY); });
const bit = e => { if (e.pointerId !== pid) return; pid = null; O.birak(); }; kv.addEventListener('pointerup', bit); kv.addEventListener('pointercancel', bit); kv.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());
const TUS = [' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']; window.addEventListener('keydown', e => { if (e.target.closest('input,textarea,select,button') && U.ekran !== 'balik') return; if (!document.getElementById('kat').hidden) { if (e.key === 'Escape' && document.querySelector('#kat .kap')) U.kapat(); return; } if (U.ekran === 'balik' && TUS.includes(e.key)) { e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); O.tus(e.key, true); } }); window.addEventListener('keyup', e => { if (U.ekran === 'balik' && TUS.includes(e.key)) O.tus(e.key, false); });
/* döngü */
const kare = ts => {
  requestAnimationFrame(kare); if (gizli) return; const ham = son ? ts - son : 16; son = ts; const dt = Math.min(.05, ham / 1000), S = C.S, kapali = document.getElementById('kat').hidden, olta = U.ekran === 'balik';
  if (ham < 200) { ort += (ham - ort) * .03; if (S.ayar.kalite === 'oto' && olta && ts > 6000 && ort > 23 && kotu < 2 && ts - (kare.d || 0) > 5000) { kare.d = ts; kotu++; ort = 16; boyutla(); } }
  root.__fps = 1000 / ort;
  if (kapali || !S.turn) C.ilerle(dt * C.DK * (kapali ? 1 : 0)); pas += dt; if (pas > 5) { const r = C.pasif(pas / 60); pas = 0; r.soz.forEach(s => U.tost('Sözleşme tamamlandı: ' + C.tl(s.odul), 'altin')); r.sefer.forEach(s => U.tost('Keşif gemisi döndü: ' + s.ap + ' araştırma puanı', 'altin')); if (Date.now() > S.son) S.son = Date.now(); }
  if (olta) { if (kapali) O.adim(dt); else if (O.mod === 'nisan') O.iptal(); c.setTransform(dpr, 0, 0, dpr, 0, 0); O.ciz(c, dt); if (S.turn && kapali) { S.turn.gec += dt; if (S.turn.gec >= S.turn.sure && O.mod !== 'kavga' && O.mod !== 'sonuc') { O.iptal(); const r = C.turnBitir(); V.cal(r.sira === 1 && !r.sifir ? 'nadir' : 'seviye'); U.turnSon(r); C.kaydet(); } } }
  U.kare(dt, ts / 1000); V.kare(dt, { hava: C.hava(), saat: C.saat(), sar: O.mod === 'kavga' && O.g.sar, kavga: O.mod === 'kavga', ger: O.k ? O.k.g : 0, uzay: S.bolge === 13, ekran: olta });
  uz += dt; if (uz > .16) { uz = 0; if (olta) U.ust(); } kay += dt; if (kay > 12) { kay = 0; C.kaydet(); }
};
/* arka plan ve geri dönüş */
const don = () => { const r = C.cevrimdisi(); C.kaydet(); if (r && r.goster && !S_mesgul()) U.cevrim(r); else if (r && r.goster) U.bekleyen = () => U.cevrim(r); }, S_mesgul = () => O.mod === 'kavga' || O.mod === 'sonuc';
document.addEventListener('visibilitychange', () => { if (document.hidden) { gizli = true; if (pid !== null) { pid = null; O.birak(); } C.kaydet(); V.sus(); } else { gizli = false; son = 0; V.uyan(); don(); } }); window.addEventListener('pagehide', () => C.kaydet());
root.__test = { C, D, O, U, Z };
if (durum === 'yedek') U.tost('Son kayıt bozulmuştu, otomatik yedekten devam ediyorsun.', 'altin'); if (durum === 'bozuk') U.tost('Kayıt okunamadı. Yedek kodun varsa Ayarlar ekranından yükleyebilirsin.', 'hata'); if (!C.depo) U.tost('Bu tarayıcı kayda izin vermiyor. İlerlemen kapanınca silinir.', 'hata');
if (durum === 'yok') { if (U.kurulabilir()) U.kur(() => U.nasil()); else U.nasil(); } else don(); U.ust(); C.kaydet(); requestAnimationFrame(kare); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => U.tost('Oyun güncellendi. Kapatıp açınca yeni sürüm gelir.', 'altin'));
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !root.__TEK) navigator.serviceWorker.register('sw.js').catch(() => { });
})(window);
