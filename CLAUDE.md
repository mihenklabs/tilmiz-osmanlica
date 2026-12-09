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

## Akış (8 Aralık 2026, kullanıcı kararı)
Arapça uygulamasının mantığı burada geçerli değil: hedef **okumayı çözmek**, kelime ezberlemek değil. Bu yüzden kelime kartları, yıldız/aralıklı tekrar, günlük plan ve rozetler **çıkarıldı** (1. sürümde vardı, commit af33908). Basit kalsın.
- **3 sekme:** Dersler · Antrenman · Gelişim; ⚙ Ayarlar üstte.
- **Dersler** tek yol, sırayla açılır (geçmek: 8 sorudan 6). Önce 8 harf dersi, sonra 12 kural dersi. Harfler alfabe sırasıyla değil, **okumayı en çabuk açan sırayla**: 1) ا ب ت ن ى 2) ل م و ه لا 3) د ر ز 4) ك ق س ش 5) ج چ ح خ 6) پ ژ گ ڭ 7) ص ض ط ظ 8) ع غ ف ث ذ. Harf dersi: anlatım → harf tablosu (biçimler, ses, dinle, yalnızca bilinen harflerle örnek) → alıştırma (harf soruları + bilinen harflerle kelime okuma). Kilitli derse dokununca onayla açılır; Ayarlar → Ders kilidi kapatılabilir.
- **Ana ilke:** kullanıcı bilmediği harfi görmez. Her kelime ve cümlenin düzeyi (`levelOf`) içindeki harflerin ders sırasından **otomatik** hesaplanır; antrenman yalnızca `level()` (başlanmış/geçilmiş son harf dersi) altındakileri gösterir. Test bunu 8 düzey için denetler.
- **Antrenman:** Karışık (harf + kelime + cümle; zorlanılanlar daha sık), Harf → ses, Kelime oku, Cümle oku, Sesli okuma, Okuma metinleri (harfleri öğrenilince açılır).
- **Benzer seçenekler:** harf sorularında aynı gövdeli harfler (`FAMILY`); okunuş sorularında `nearMiss` doğru okunuşu **yazılışla çelişecek** biçimde tek harf değiştirir (b/t/n/y, c/ç/h, d/z/r, s/ş, f/k/l, m/n, v/f; و ünlüsü → a/e/ı/i). k↔g, ı↔i, a↔e, o/ö/u/ü değiştirilmez: aynı Osmanlıca harf bunların hepsini gösterebildiği için seçenek doğru olabilirdi. Cümlede yalnızca bir kelime değişir.
- **Sesli okuma:** kullanıcı okur ve kaydeder (MediaRecorder, yalnızca bellekte, sıradakinde silinir), kendi sesini ve doğru okunuşu dinler, “Doğru okudum / Zorlandım” der. Doğru okunuş cihazın **Türkçe TTS**’iyle Latin okunuştan seslendirilir (`forTTS` â/î/û/ñ'yi düzler); ses dosyası yok. Gizlilik politikasında mikrofon bölümü var.
- **Basit uyarlama:** yıldız yok; `S.err[harf]` ve `S.werr[kelime]` (yanlışta +2, doğruda −1) karışık antrenmanda ağırlık olur, Gelişim’de “Zorlandığın harfler”.
- XP, günlük XP hedefi, seri, 30 gün grafiği. Yedekle/geri yükle, sıfırla, tema, ses efektleri, titreşim, TTS aç/kapa.
- localStorage anahtarı `tilmiz-osmanlica-v1` (değiştirme); kayıt `v: 2`; 1. sürüm kaydı `normalize` ile taşınır (kelime kartı/rozet alanları silinir, XP ve dersler kalır).

## Depo yapısı
- `src/index.html` (şablon), `src/style.css`, `src/app.js` (bütün uygulama; veriyi `DATA("ad")` ile okur), `src/pwa/` (manifest, `sw.js` şablonu, privacy.html, simgeler), `src/fonts/` (Amiri + Rubik, OFL; Tilmiz'den kopya).
- `data/*.json` (`data/_order.json` gömme sırası):
  - `letters.json`: 34 işaret `[harf, ad, ses, sonrakine bağlanır mı 1/0, örnekler, not]`.
  - `lessons.json`: 20 ders: 8 harf dersi (`k: "alf"`, `L`: harfler; sorular koddan üretilir; **harf sırası buradan gelir**) + 12 kural dersi (`k: "kural"`, `q`, `c[0]` doğru cevap). Sorudaki “…” içindeki Osmanlıca ifade kartta büyük gösterilir (`splitQ`).
  - `words.json`: 209 kelimelik okuma havuzu `[osmanlıca, okunuş, bugünkü anlam, köken t/a/f/d, konu]`. Artık ilerleme kelime sırasına bağlı değil (yalnızca `S.werr` dizin kullanır; yine de sona eklemek iyi olur).
  - `sentences.json`: 99 kısa cümle (her harf düzeyinde 10+; 1. düzeyde yalnızca 2, o düzeyde “Cümle oku” kapalı) `[osm, okunuş, bugünkü Türkçe]`; okuma metinlerinin cümleleri de cümle havuzuna katılır. Okunuş boşluklarla kelime kelime eşleşir (test denetler).
  - `texts.json`: 7 kısa okuma metni.
- `app.config.json`: ad, geliştirici, repo `tilmiz-osmanlica`, paket `io.github.mihenklabs.tilmiz.osmanlica` (öneri), tema rengi. `{{APP_NAME}}` vb. derlemede doldurulur.
- `tools/build.mjs` → `dist/tilmiz-osmanlica.html` (tek dosya, ~500 KB; Amiri Arapça ve Rubik yazı tipleri base64 gömülü, çift tıklayınca internetsiz açılır; testler de bunu açar) ve `dist/site/` (PWA). `tools/serve.mjs` yerel sunucu (8093; `.claude/launch.json` "site"). Not: yerelde yeni derlemeyi görmek için tarayıcıda service worker'ı ve önbelleği temizlemek gerekebilir. `tools/icons.mjs` simgeleri bağımlılıksız üretir.
- `test/`: node:test + jsdom, `npm test` (21 test). Git pre-commit kancası `.githooks/pre-commit` (bu depoda `core.hooksPath` ayarlı). Git kimliği depo düzeyinde "Mihenk Labs" (Tilmiz'deki gibi).
- Node bash'te PATH'te değil: `export PATH="/c/Program Files/nodejs:$PATH"`. Windows'ta Python ile dosya yazarken `newline=""`.

## İçerik ve doğruluk
- Bütün içerik bu proje için yazıldı (dış kaynak metni kopyalanmadı; lisans kaydı gerekmiyor). Yazılışlar 19. yy sonu – 20. yy başı basılı imlâyı izler; Arapça ك ve ي/ى, kelime sonunda ى (test denetler), sağır kef için ڭ.
- Üç ayrı alt ajan denetimi (8 Aralık 2026) yapıldı; “kesin yanlış” bulunanlar düzeltildi. Yayından önce yine **bir Osmanlıca hocasının kontrolü önerilir**.
- Bilinçli notlar: bazı yazılışlar başka kelime de okunur (او ev/o, كوز göz/güz, عالم âlim/âlem…); okuma sorusunda bu yüzden o/ö/u/ü değişimi seçenek yapılmaz. -yor eki iki yazılışla geçiyor (كليور / كيدييور), ikisi de dönemde var.

## Yapılabilecekler (kullanıcı kararı bekler)
**Önce `YAPILACAKLAR.md` (9 Aralık 2026 kullanıcı geri bildirimi, 2. büyük düzenleme): kullanıcı “başla” deyince sırayla yapılır.** Aşağıdakiler daha eski fikirler.

0. Cümle havuzu 8 Aralık'ta 99'a çıkarıldı ve alt ajanla denetlendi (“بو مال.” argo anlamı yüzünden, “بابا يا آنا؟” doğal olmadığı için çıkarıldı). İstenirse düzey başına 20'ye çıkarılabilir; 1. düzeyde bu beş harfle doğal cümle neredeyse yok.
0b. Konuşma tanıma: telefon Türkçe konuşmayı cihaz içinde tanıyabiliyorsa (SpeechRecognition, processLocally) sesli okumada otomatik kontrol; Tilmiz'deki `src/pron.js` örnek. Sunucu modu kullanılmaz.
1. Herkese açık yayın (istenirse): mağaza girişi, ekran görüntüleri, beyanlar (veri güvenliği, içerik derecelendirmesi, hedef kitle 7+ → Aileler politikası), kapalı test 12 testçi × 14 gün, üretim. Kök sitede tanıtım. Hepsi kullanıcı onayıyla.
2. İçerik çoğaltma: daha çok kelime (yalnızca sona ekle), rika/nesih el yazısı örnekleri, tarih ve rakamlar (Arap rakamları ٠١٢٣), daha uzun metinler (telif süresi dolmuş eserlerden; kaynağı ve lisansı not edilerek).
3. Mağaza görselleri ve og.png (Tilmiz'deki `tools/assets` örnek).
4. Kalıcı ekran testi (320–412 px, yazı boyutu %200), gerçek telefonda deneme.
