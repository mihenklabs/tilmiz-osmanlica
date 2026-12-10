# Tilmiz Osmanlıca – proje devir notu (Claude Code için)

Kullanıcıyla Türkçe konuş. Bu, Mihenk Labs'ın Arapça öğreten **Tilmiz** uygulamasının (`D:\ElifBe`, yayında mihenklabs.github.io/tilmiz) kardeşi: Türkçe konuşanlara **Osmanlı Türkçesi** (Arap harfli eski Türkçe yazı) öğreten ücretsiz, reklamsız bir PWA. Mantık ve kod yapısı Tilmiz'den uyarlandı; ama kod çok daha küçük ve bağımsız (Tilmiz'in 257 KB'lık app.js'i kopyalanmadı, aynı kurallarla yeniden yazıldı). `D:\ElifBe` içinde hiçbir dosya değiştirilmez.

## Kesinleşmiş ilkeler (Tilmiz'le aynı)
- Ücretsiz, reklamsız, abonelik yok. Veri toplanmaz, üçüncü taraf SDK yok, açılışta dış sunucuya istek yok (yazı tipleri yerelde; site testi bunu denetler).
- Hedef kitle 7+. Lisans GPL-3.0-or-later. Şifre ve anahtarlar asla dosyalara yazılmaz.
- Yayın adımları kullanıcı onayıyla yapılır. 9 Aralık 2026 (kullanıcı kararı: Tilmiz'deki gibi site + TWA, Tilmiz'in yükleme anahtarı):
  - GitHub: herkese açık `mihenklabs/tilmiz-osmanlica`, `main`'e her gönderim `.github/workflows/pages.yml` ile test edip `https://mihenklabs.github.io/tilmiz-osmanlica/` adresine yayınlar. Play uygulaması bu siteyi açtığı için **siteyi güncellemek telefondaki uygulamayı da günceller**; yeni paket yalnızca Android tarafı (ad, simge, sürüm) değişince gerekir.
  - Play: uygulama “Tilmiz Osmanlıca” (Mihenk Labs hesabı 5969695293084892388, uygulama 4976171266567919786), paket `io.github.mihenklabs.tilmiz.osmanlica`. Yalnızca **dahili test** kanalı; testçi listesi “Osmanlıca dahili test” (yalnızca kullanıcı). Katılım: https://play.google.com/apps/internaltest/4701747775616696124 . Mağaza girişi, beyanlar ve üretim yok; kullanıcı “kapalı kalsın” dedi.
  - Android projesi `D:\Tilmiz\Android\osmanlica-twa` (bubblewrap, `tools/android/generate.mjs` üretir). İmzalı paket: `powershell -ExecutionPolicy Bypass -File tools\android\release.ps1` (şifreyi kullanıcı girer; Tilmiz'in yükleme anahtarı `D:\Tilmiz\tilmiz-imza\tilmiz-upload.keystore`, takma ad `tilmiz`). Yeni paketten önce `package.json` sürümünü artır, `npm run build`, projeyi yeniden üret ya da `app/build.gradle` sürümünü güncelle.
  - Play imza anahtarı SHA-256 `C6:E0:0B:E3:72:DD:CC:DF:3C:01:9A:7D:4E:5F:67:09:CE:57:62:B5:FD:2A:A1:39:03:AE:8C:CB:94:B9:84:42` (+ yükleme anahtarı 9E:45…) kök depo `mihenklabs.github.io/.well-known/assetlinks.json` dosyasına ikinci kayıt olarak eklendi (commit ae37a8d). **Dikkat:** Tilmiz (`D:\ElifBe`) kök siteyi kendi şablonundan üretip kopyalarsa bu kayıt silinir; Tilmiz'in `src/pwa/.well-known/assetlinks.json` şablonuna da eklenmeli (o oturumun işi).

## Akış (10 Aralık 2026, 2. düzenleme, kullanıcı kararı; ayrıntı ve kalanlar `YAPILACAKLAR.md`)
Hedef yalnızca **okumayı öğretmek**: anlam sorusu yok, dil bilgisi dersi yok, okuma alıştırmasında “hangi harfle yazılır” sorusu yok. Yazma ayrı ve **ileri seviye** (Yazım kuralları bölümü). Basit kalsın: kelime kartı, yıldız, aralıklı tekrar, günlük plan yok (1. sürümde vardı, af33908). Sesli okuma (mikrofon) **kaldırıldı**; doğru okunuşu TTS ile dinletme kaldı.
- **3 sekme**, üstte Osmanlıca altta aynı kelime: درسلر Dersler · تعليم Talim · ترقى Terakkî (kod içi görünüm adları hâlâ `dersler/antrenman/gelisim`). Üstte لغت sözlük ve ⚙ ayarlar.
- **Dersler** tek yol, sırayla açılır; bölümler (`lessons.json` `s` alanı): **Harfler** (8) → **Okuma** (7: bitisik, unlu1, unlu2, kalin, ekler, arapca, terkip) → **Yazım kuralları** (4: y_unlu, y_unsuz, y_ek, y_arap; soruda okunuş Latin harfle büyük gösterilir, seçenekler Osmanlıca). Son bölüm **Yazı türleri** (3: rika, talik, kûfî; `k: "yazi"`, `font`; sorular koddan: kelime ve cümle o yazı tipinde gösterilir, “nasıl okunur?”). Yazı tipleri `src/fonts/` içinde (Aref Ruqaa, Noto Nastaliq Urdu, Reem Kufi; Fontsource Arapça alt kümeleri, OFL; tek dosya sürümüne de gömülür, ~780 KB). ڭ bu yazı tiplerinde yok, o harfli kelimeler bu bölümde sorulmaz. Harf sırası: 1) ا ب ت ن ى 2) ل م و ه لا 3) د ر ز 4) ك ق س ش 5) ج چ ح خ 6) پ ژ گ ڭ 7) ص ض ط ظ 8) ع غ ف ث ذ. “Harfleri biliyorum” düğmesi bütün harf derslerini bitmiş sayar. Kilitli derse dokununca onayla açılır; Ayarlar → Ders kilidi kapatılabilir.
- **Ustalık motoru** (`startQuiz`): ders birimlerden oluşur (`lessonUnits`): harf dersinde her harf bir birim (soru türleri: ses, ses → harf, biçim → harf, harf + yer → başta/ortada/sonda biçim) + kelime okuma + (2. düzeyden) cümle okuma birimi; kural dersinde her soru bir birim. Birim **art arda 2 doğru** (`NEED`) ile öğrenilir, yanlış birim 2 soru sonra yeniden gelir; hepsi bitince ders biter (`S.les[id].ok = 1`). 8 soru sınırı yok. Doğru cevapta ~0,9 sn sonra **kendiliğinden** sonraki soruya geçilir; yanlışta doğrusu gösterilir, “Devam” beklenir. “‹ Önceki” ile cevaplanmış kartlara salt okunur dönülür. Talim aynı motorun serbest kipi (`gen`), “Bitir”e kadar sürer.
- Harf biçimleri uzatma çizgisiyle (ـ tatvil) gösterilir (`FORMS`; değişken adı tarihî olarak `ZWJ`); ZWJ bazı yazı tiplerinde bağlı görünmüyordu.
- **Ana ilke:** kullanıcı bilmediği harfi görmez. Her kelime ve cümlenin düzeyi (`levelOf`) harflerinin ders sırasından otomatik hesaplanır; talim ve harf dersleri yalnızca `level()` altındakileri gösterir. Test 8 düzey için denetler.
- **Talim:** Karışık (zorlanılanlar daha sık), Harfler ve biçimleri, Kelime oku (uzun kelimeler daha sık), Cümle oku, Yazım (Yazım bölümü açılınca; `spellQ`: Arapça/Farsça kelimeler, yanlışlar aynı sesi veren harfle yazılır, bilinen başka bir kelimenin yazılışı seçenek olmaz), Okuma metinleri (harfleri öğrenilince açılır).
- **Benzer seçenekler:** harf sorularında aynı gövdeli harfler (`FAMILY`); okunuşta `nearMiss` doğru okunuşu **yazılışla çelişecek** biçimde değiştirir (b/t/n/y, c/ç/h, d/z/r, s/ş, f/k/l, m/n, v/f; و ünlüsü → a/e/ı/i). k↔g, ı↔i, a↔e, o/ö/u/ü değiştirilmez. Cümlede yalnızca bir kelime değişir.
- **Sözlük** (`#sozluk`): `dict.json` + kelime havuzu + ders örnekleri; Osmanlıca yazıda, okunuşta (şapkasız da) ve anlamda arar. Anlam yalnızca burada ve okuma metinlerinde gösterilir.
- **Rozetler** (12, `BADGES`): durumdan hesaplanır, kazanıldığı gün `S.bd`'de; Terakkî'de gösterilir.
- `S.err[harf]`, `S.werr[kelime]` (yanlışta +2, doğruda −1) ağırlık olur; Terakkî'de “Zorlandığın harfler”. XP, günlük hedef, seri, 30 gün grafiği, yedek/geri yükle, sıfırla, tema, ses efektleri, titreşim, TTS.
- localStorage anahtarı `tilmiz-osmanlica-v1` (değiştirme); kayıt `v: 3`. `normalize`: v1/v2 kayıtları taşınır (eski `b >= 6` → `ok`, ek1 → ekler, kaldırılan dersler ve `pr.ses` silinir).

## Depo yapısı
- `src/index.html` (şablon), `src/style.css`, `src/app.js` (bütün uygulama; veriyi `DATA("ad")` ile okur), `src/pwa/` (manifest, `sw.js` şablonu, privacy.html, simgeler), `src/fonts/` (Amiri + Rubik Tilmiz'den kopya; Aref Ruqaa, Reem Kufi, Noto Nastaliq Urdu; hepsi OFL).
- `data/*.json` (`data/_order.json` gömme sırası):
  - `letters.json`: 34 işaret `[harf, ad, ses, sonrakine bağlanır mı 1/0, örnekler, not]`.
  - `lessons.json`: 22 ders, `s`: harf/okuma/yazim/yazi. Harf dersleri (`k: "alf"`, `L`: harfler; sorular koddan üretilir; **harf sırası buradan gelir**), kural dersleri (`k: "kural"`, `q`, `c[0]` doğru cevap). Sorudaki “…” içindeki Osmanlıca ifade kartta büyük gösterilir; “kız” nasıl yazılır? gibi Latin ifade ise okunuş olarak büyük gösterilir (`splitQ`).
  - `dict.json`: sözlük `[osmanlıca, okunuş, anlam]` (156; 10 Aralık'ta alt ajanla denetlendi).
  - `words.json`: 209 kelimelik okuma havuzu `[osmanlıca, okunuş, bugünkü anlam, köken t/a/f/d, konu]`. Artık ilerleme kelime sırasına bağlı değil (yalnızca `S.werr` dizin kullanır; yine de sona eklemek iyi olur).
  - `sentences.json`: 99 kısa cümle (her harf düzeyinde 10+; 1. düzeyde yalnızca 2, o düzeyde “Cümle oku” kapalı) `[osm, okunuş, bugünkü Türkçe]`; okuma metinlerinin cümleleri de cümle havuzuna katılır. Okunuş boşluklarla kelime kelime eşleşir (test denetler).
  - `texts.json`: 7 kısa okuma metni.
- `app.config.json`: ad, geliştirici, repo `tilmiz-osmanlica`, paket `io.github.mihenklabs.tilmiz.osmanlica` (öneri), tema rengi. `{{APP_NAME}}` vb. derlemede doldurulur.
- `tools/build.mjs` → `dist/tilmiz-osmanlica.html` (tek dosya, ~500 KB; Amiri Arapça ve Rubik yazı tipleri base64 gömülü, çift tıklayınca internetsiz açılır; testler de bunu açar) ve `dist/site/` (PWA). `tools/serve.mjs` yerel sunucu (8093; `.claude/launch.json` "site"). Not: yerelde yeni derlemeyi görmek için tarayıcıda service worker'ı ve önbelleği temizlemek gerekebilir. `tools/icons.mjs` simgeleri bağımlılıksız üretir.
- `test/`: node:test + jsdom, `npm test` (29 test). Git pre-commit kancası `.githooks/pre-commit` (bu depoda `core.hooksPath` ayarlı). Git kimliği depo düzeyinde "Mihenk Labs" (Tilmiz'deki gibi).
- Node bash'te PATH'te değil: `export PATH="/c/Program Files/nodejs:$PATH"`. Windows'ta Python ile dosya yazarken `newline=""`.

## İçerik ve doğruluk
- Bütün içerik bu proje için yazıldı (dış kaynak metni kopyalanmadı; lisans kaydı gerekmiyor). Yazılışlar 19. yy sonu – 20. yy başı basılı imlâyı izler; Arapça ك ve ي/ى, kelime sonunda ى (test denetler), sağır kef için ڭ.
- Üç ayrı alt ajan denetimi (8 Aralık 2026) ve yeni okuma/yazım dersleri ile sözlük için bir denetim (10 Aralık) yapıldı; “kesin yanlış” bulunanlar düzeltildi. Yayından önce yine **bir Osmanlıca hocasının kontrolü önerilir**.
- Bilinçli notlar: bazı yazılışlar başka kelime de okunur (او ev/o, كوز göz/güz, عالم âlim/âlem…); okuma sorusunda bu yüzden o/ö/u/ü değişimi seçenek yapılmaz. -yor eki iki yazılışla geçiyor (كليور / كيدييور), ikisi de dönemde var.

## Yapılabilecekler (kullanıcı kararı bekler)
**Önce `YAPILACAKLAR.md` (9 Aralık 2026 kullanıcı geri bildirimi, 2. büyük düzenleme): kullanıcı “başla” deyince sırayla yapılır.** Aşağıdakiler daha eski fikirler.

0. Cümle havuzu 8 Aralık'ta 99'a çıkarıldı ve alt ajanla denetlendi (“بو مال.” argo anlamı yüzünden, “بابا يا آنا؟” doğal olmadığı için çıkarıldı). İstenirse düzey başına 20'ye çıkarılabilir; 1. düzeyde bu beş harfle doğal cümle neredeyse yok.
1. Herkese açık yayın (istenirse): mağaza girişi, ekran görüntüleri, beyanlar (veri güvenliği, içerik derecelendirmesi, hedef kitle 7+ → Aileler politikası), kapalı test 12 testçi × 14 gün, üretim. Kök sitede tanıtım. Hepsi kullanıcı onayıyla.
2. İçerik çoğaltma: daha çok kelime (yalnızca sona ekle), rika/nesih el yazısı örnekleri, tarih ve rakamlar (Arap rakamları ٠١٢٣), daha uzun metinler (telif süresi dolmuş eserlerden; kaynağı ve lisansı not edilerek).
3. Mağaza görselleri ve og.png (Tilmiz'deki `tools/assets` örnek).
4. Kalıcı ekran testi (320–412 px, yazı boyutu %200), gerçek telefonda deneme.
