"""Tarayıcı testleri (Playwright). Kullanım: python3 test/tarayici.py http://localhost:PORT"""
import sys, json, time
from playwright.sync_api import sync_playwright
U = sys.argv[1]; R = []; HATA = []
def t(ad, ok, not_=''): R.append(bool(ok)); print(('GEÇTİ  ' if ok else 'KALDI  ') + ad + (f'  [{not_}]' if not_ != '' else ''), flush=True)
ZENGIN = "(()=>{const {C,D,U}=__test;C.yeni();const S=C.S;S.para=1e12;S.lv=70;S.acik=D.BOLGE.map((b,i)=>i);S.ap=9999;for(let i=0;i<9;i++)S.tek.push({i,d:20,yak:5,up:{}});S.aktif=8;S.ekp.kutu=6;S.sahip.kutu.push({t:6,d:0});D.BALIK.forEach((b,i)=>{if(b.bolge==0&&i>5)return;S.bolge=b.bolge;C.yakala(C.uret(b),{yem:'w',kalite:1})});S.bolge=0;S.anahtar={harita:3,muhur:3,cekirdek:3};U.git('balik')})()"
DOLDUR = "(()=>{const {C,D}=__test,S=C.S;S.env=[];D.BALIK.filter(b=>b.akv!='p').slice(0,30).forEach(b=>{const f=C.uret(b,{x:.1});f.i=S.uid++;f.t=S.t;f.q=1;f.r=b.bolge;f.y='w';f.d=Date.now();S.env.push(f)})})()"
def sayfa(b, w, h, dpr=2, **k):
    cx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, has_touch=True, is_mobile=True, **k); pg = cx.new_page(); pg.on('pageerror', lambda e: HATA.append(str(e.stack)[:400])); return cx, pg
def dokunma(cdp, tip, x=200, y=520): cdp.send('Input.dispatchTouchEvent', {'type': tip, 'touchPoints': [] if tip == 'touchEnd' else [{'x': x, 'y': y, 'id': 1}]})
def bir_balik(pg, cdp, sn=90):
    """Gerçek dokunma olaylarıyla bir tam tur oynar: nişan, bekleme, vuruş, mücadele."""
    d = lambda: pg.evaluate("(()=>{const {O,D}=__test,k=O.k;return {m:O.mod,p:O.p,s:O.suru&&O.suru.p,g:k&&k.g,h:k&&k.har,y:k&&D.DAVRANIS[k.har].yon,kat:!document.getElementById('kat').hidden}})()")
    bas = False; t0 = time.time()
    while time.time() - t0 < sn:
        q = d()
        if q['kat']:
            if bas: dokunma(cdp, 'touchEnd')
            return pg.evaluate("document.querySelector('#kat .pen').innerText")
        if q['m'] == 'bos' and not bas: dokunma(cdp, 'touchStart'); bas = True
        elif q['m'] == 'nisan' and bas and q['s'] is not None and abs(q['p'] - q['s']) < .07: dokunma(cdp, 'touchEnd'); bas = False
        elif q['m'] == 'vurus' and not bas: dokunma(cdp, 'touchStart'); bas = True
        elif q['m'] == 'kavga':
            sar = q['g'] < 66 and q['h'] != 'j' or q['h'] == 't'
            if sar and not bas: dokunma(cdp, 'touchStart'); bas = True
            elif not sar and bas: dokunma(cdp, 'touchEnd'); bas = False
            elif bas: dokunma(cdp, 'touchMove', 200 - (50 if q['y'] == 'sol' else 0), 520 - (50 if q['y'] == 'yukari' else 0))
        elif q['m'] in ('bekle', 'ucus') and bas: dokunma(cdp, 'touchEnd'); bas = False
        pg.wait_for_timeout(25)
    return None
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    cx, pg = sayfa(b, 390, 844); pg.goto(U + '/index.html'); pg.wait_for_selector('text=Anladım'); t('Açılış ve yardım ekranı', True); pg.tap('text=Anladım'); cdp = cx.new_cdp_session(pg)
    t0 = time.time(); tut = kac = 0; gel = None; metin = []
    while time.time() - t0 < 300 and tut < 5:
        m = bir_balik(pg, cdp)
        if m is None: break
        if pg.query_selector('#kat [data-a=sakla]'): tut += 1; metin.append(m); pg.tap('#kat [data-a=sakla]')
        elif pg.query_selector('#kat [data-a=birak]'): tut += 1; pg.tap('#kat [data-a=birak]')
        elif pg.query_selector('#kat [data-a=hemensat]'): tut += 1; pg.tap('#kat [data-a=hemensat]')
        else: kac += 1; pg.tap('#kat [data-a=bitir]')
        pg.wait_for_timeout(120)
        if tut >= 3 and gel is None:
            pg.tap('#hizli [data-a="git:isletme:pazar"]'); pg.tap('[data-a=sathepsi]'); pg.tap('#alt [data-a="git:ekipman"]'); pg.tap('[data-a="ekpal:misina:1"]'); gel = time.time() - t0; ok = pg.evaluate("__test.C.S.ekp.misina"); t('Gerçek dokunmayla 3 balık, satış ve ilk geliştirme 5 dakikadan kısa', ok == 1 and gel < 300, f'{gel:.0f} sn'); pg.tap('#alt [data-a="git:balik"]')
    t('Dokunmayla balık yakalama', tut >= 5, f'{tut} yakalandı, {kac} kaçtı, {time.time()-t0:.0f} sn')
    ist = ['Ağırlık', 'Uzunluk', 'konum', 'yem', 'tarihi', 'piyasa değeri']; t('Yakalama kartında istenen bilgiler', metin and all(x.lower() in metin[0].lower() for x in ist))
    # kopma: hep basılı tut, güçlü balık
    pg.evaluate("(()=>{const {O,C,D}=__test;C.S.yem.w=9;C.S.sy='w';const f=C.uret(D.BM.yayin,{x:.95,duz:1});C._e=C.isir;C.isir=()=>f;C.S.ekp.olta=0;C.S.ekp.misina=0})()"); m = None; s0 = pg.evaluate("__test.C.sy('kacan')")
    for _ in range(4):
        dokunma(cdp, 'touchStart'); pg.wait_for_timeout(300); dokunma(cdp, 'touchEnd'); pg.wait_for_function("__test.O.mod=='vurus'", timeout=30000); dokunma(cdp, 'touchStart')
        try: pg.wait_for_selector('#kat .pen', timeout=40000)
        except Exception: pass
        dokunma(cdp, 'touchEnd'); m = pg.evaluate("(document.querySelector('#kat .pen')||{}).innerText||''")
        if pg.query_selector('#kat [data-a=bitir]'): pg.tap('#kat [data-a=bitir]')
        elif pg.query_selector('#kat [data-a=birak]'): pg.tap('#kat [data-a=birak]')
        if 'koptu' in m: break
    t('Sürekli sarınca misina kopar ve açıklaması gösterilir', 'Misina koptu' in m, '' if 'Misina koptu' in m else m[:80] + str(pg.evaluate('[__test.O.mod,__test.C.S.sy,__test.C.S.yem.w]'))); pg.evaluate("__test.C.isir=__test.C._e")
    # her düğme
    pg.evaluate(ZENGIN); pg.wait_for_timeout(300); EK = {'harita': ['bolge', 'tekne', 'turnuva', 'siralama'], 'ekipman': ['parca', 'yem', 'arastirma', 'ustalik'], 'isletme': ['pazar', 'siparis', 'dukkan', 'sirket'], 'koleksiyon': ['ansik', 'gorevler', 'akvaryum', 'hazine', 'basarim', 'istatistik'], 'ayarlar': [None]}
    eksik = set(); bas_ = set(); once = len(HATA)
    for tur in range(2):
        for e, ss in EK.items():
            for s in ss:
                pg.evaluate(DOLDUR); pg.evaluate("a=>{const {O,U}=__test;document.getElementById('kat').hidden=true;U.katKapat=null;O.mod='bos';U.git(a[0],a[1])}", [e, s]); ak = pg.evaluate("[...new Set([...document.querySelectorAll('#panel [data-a]')].map(x=>x.dataset.a))]")
                for a in ak:
                    ad = a.split(':')[0]
                    if pg.evaluate("a=>typeof __test.U.EY[a]!=='function'", ad): eksik.add(a); continue
                    if a in bas_ and tur == 0: continue
                    if ad in ('sifirla',): continue
                    pg.evaluate("x=>{const {O,U,C}=__test;if(U.ekran!==x[0]||(x[1]&&U.sek[x[0]]!==x[1])){O.mod='bos';U.git(x[0],x[1])}const b=document.querySelector('#panel [data-a=\"'+x[2]+'\"]');if(b)b.click();let n=0;while(!document.getElementById('kat').hidden&&n++<3){const l=[...document.querySelectorAll('#kat [data-a]')].filter(q=>!/kapat|yedekyaz/.test(q.dataset.a));l.forEach(q=>{if(typeof U.EY[q.dataset.a.split(':')[0]]!=='function')window.__ek=(window.__ek||[]).concat(q.dataset.a)});if(l[0]&&n===1)l[0].click();else{document.getElementById('kat').hidden=true;U.katKapat=null}}if(C.S.turn){C.turnBitir()}C.S.para=1e12}", [e, s, a]); bas_.add(a)
    ek2 = pg.evaluate("window.__ek||[]"); t('Bütün panel düğmeleri çalışan bir eyleme bağlı', not eksik and not ek2, f'{len(bas_)} farklı düğme basıldı'); t('Düğmelere basarken hata oluşmadı', len(HATA) == once, '; '.join(HATA[once:once+2]))
    # hızlı düğmeler ve turnuvanın uçtan uca akışı
    pg.evaluate(ZENGIN); pg.wait_for_timeout(400); pg.tap('#hizli [data-a=dinlen]'); z = pg.evaluate("__test.C.S.t"); pg.tap('#kat [data-a=evet]'); t('Dinlen zamanı ilerletir', pg.evaluate("__test.C.S.t") > z + 30)
    pg.tap('#hizli [data-a=yemler]'); ok = pg.is_visible('text=Yem seç'); pg.tap('#kat [data-a=kapat]'); pg.tap('#hizli [data-a="git:harita:turnuva"]'); pg.locator('[data-a^="turnuva:cok"]').first.tap(); pg.wait_for_timeout(300); s1 = pg.is_visible('.tseri'); pg.evaluate("__test.C.S.turn.gec=__test.C.S.turn.sure-.5"); pg.wait_for_selector('text=Turnuva bitti', timeout=5000); t('Turnuva başlar, süre işler, sonuç tablosu gelir', ok and s1 and pg.evaluate("document.querySelectorAll('#kat tr').length") == 8); pg.tap('#kat [data-a=kapat]')
    t('Ses motoru dokunmayla açılır', pg.evaluate("V.hazir"))
    # kayıt
    pg.evaluate(ZENGIN); pg.evaluate("__test.C.islAl(0)")
    pg.evaluate("(()=>{const {O,U,C}=__test;document.getElementById('kat').hidden=true;O.mod='bos';C.S.para=12345;C.S.son=Date.now();U.git('balik');C.kaydet()})()"); pg.reload(); pg.wait_for_timeout(700); pr = pg.evaluate("__test.C.S.para"); t('Sayfa yenilenince kayıt geri gelir', 12345 <= pr < 13e3 and pg.evaluate("__test.C.S.lv") >= 70, int(pr))
    pg.evaluate("(()=>{const C=__test.C;C.S.son-=3*3600e3;const d=JSON.stringify(C.S);C.depo.setItem('sonsuzbalikcilik',C.paket());window.addEventListener('pagehide',e=>e.stopImmediatePropagation(),true);C.kaydet=()=>false})()"); pg.reload(); pg.wait_for_selector('text=Sen yokken'); x = pg.evaluate("document.querySelector('#kat .pen').innerText"); t('Geri dönüşte çevrimdışı rapor', all(q.lower() in x.lower() for q in ['yakaladığı balık', 'Satış gelirleri', 'giderleri', 'Net kazanç', 'sözleşme']) and '3 saat' in x); pg.tap('#kat [data-a=kapat]'); pg.reload(); pg.wait_for_timeout(700); t('Aynı süre ikinci açılışta ödenmez', pg.evaluate("document.getElementById('kat').hidden"))
    # internetsiz
    pg.wait_for_function("navigator.serviceWorker.controller||navigator.serviceWorker.ready.then(()=>true)"); pg.reload(); pg.wait_for_timeout(1200); cx.set_offline(True); pg.reload(); pg.wait_for_timeout(1200); t('İnternet kapalıyken açılır ve çalışır', pg.evaluate("typeof __test==='object'&&__test.C.S.lv>=70&&document.fonts.check('16px Rubik')")); cx.set_offline(False)
    man = pg.evaluate("fetch('manifest.webmanifest').then(r=>r.json())"); t('PWA bildirimi ve simgeler', man['display'] == 'standalone' and all(pg.evaluate("u=>fetch(u).then(r=>r.ok)", i['src']) for i in man['icons'])); cx.close()
    # ekran boyutları
    for ad, w, h in [('küçük telefon', 320, 568), ('iPhone', 390, 844), ('büyük Android', 412, 915), ('yatay telefon', 844, 390), ('tablet', 820, 1180), ('yatay tablet', 1180, 820)]:
        cx, pg = sayfa(b, w, h); pg.goto(U + '/index.html'); pg.wait_for_selector('text=Anladım'); pg.tap('text=Anladım'); pg.evaluate(ZENGIN); pg.evaluate(DOLDUR); k = []
        for e, ss in EK.items():
            for s in ss:
                pg.evaluate("a=>__test.U.git(a[0],a[1])", [e, s]); r = pg.evaluate("(()=>{const W=innerWidth,o=[];if(document.documentElement.scrollWidth>W)o.push('yatay');document.querySelectorAll('#panel .pic *').forEach(q=>{const r=q.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1))o.push(q.className||q.tagName)});document.querySelectorAll('#panel button,#alt button').forEach(q=>{const r=q.getBoundingClientRect();if(r.height&&r.height<32||r.width&&r.width<32)o.push('küçük düğme '+q.textContent.slice(0,20))});return o.slice(0,3)})()")
                if r: k.append(f'{e}/{s}:{r}')
        t(f'Yerleşim taşmıyor: {ad} {w}x{h}', not k, '; '.join(k[:3])); cx.close()
    # başarım
    cx, pg = sayfa(b, 390, 844, 2); pg.goto(U + '/index.html'); pg.tap('text=Anladım'); pg.evaluate(ZENGIN); o = []
    pg.wait_for_timeout(6500)
    for i in range(14):
        pg.evaluate("i=>{const {C,O}=__test;C.S.bolge=i;O.suru=null}", i); pg.wait_for_timeout(500); o.append(pg.evaluate("new Promise(r=>{let n=0,t0=performance.now();const f=t=>{n++;t-t0>1500?r(n*1000/(t-t0)):requestAnimationFrame(f)};requestAnimationFrame(f)})"))
    t('Kare hızı: ortalama en az 55, hiçbir bölgede 40 altı değil (GPU yok, yalnızca iki işlemci çekirdeği)', sum(o) / 14 >= 55 and min(o) >= 40, f'ortalama {sum(o)/14:.0f}, en düşük {min(o):.0f} FPS, görüntü kademesi ' + str(pg.evaluate('__test.Z.dpr'))); cx.close(); b.close()
t('Hiçbir JavaScript hatası yok', not HATA, '; '.join(HATA[:2])); print(f'\n{sum(R)}/{len(R)} test geçti'); sys.exit(0 if all(R) else 1)
