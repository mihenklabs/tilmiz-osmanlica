# Tilmiz Osmanlıca – proje devir notu (Claude Code için)

Kullanıcıyla Türkçe konuş. Bu, Mihenk Labs'ın Arapça öğreten **Tilmiz** uygulamasının (`D:\ElifBe`, yayında mihenklabs.github.io/tilmiz) kardeşi: Türkçe konuşanlara **Osmanlı Türkçesi** (Arap harfli eski Türkçe yazı) öğreten ücretsiz, reklamsız bir PWA. Mantık ve kod yapısı Tilmiz'den uyarlandı; ama kod çok daha küçük ve bağımsız (Tilmiz'in 257 KB'lık app.js'i kopyalanmadı, aynı kurallarla yeniden yazıldı). `D:\ElifBe` içinde hiçbir dosya değiştirilmez.

## Kesinleşmiş ilkeler (Tilmiz'le aynı)
- Ücretsiz, reklamsız, abonelik yok. Veri toplanmaz, üçüncü taraf SDK yok, açılışta dış sunucuya istek yok (yazı tipleri yerelde; site testi bunu denetler).
- Hedef kitle 7+. Lisans GPL-3.0-or-later. Şifre ve anahtarlar asla dosyalara yazılmaz.
- Yayın (GitHub deposu, Pages, Play) ancak kullanıcı ayrıca onay verince. 8 Aralık 2026 itibarıyla hiçbir şey yayınlanmadı; depo yalnızca yerelde.

## Depo yapısı
- `src/index.html` (şablon), `src/style.css`, `src/app.js` (bütün uygulama; veriyi `DATA("ad")` ile okur), `src/pwa/` (manifest, `sw.js` şablonu, privacy.html, simgeler), `src/fonts/` (Amiri + Rubik, OFL; Tilmiz'den kopya).
- `data/*.json` (`data/_order.json` gömme sırası):
  - `letters.json`: 34 işaret `[harf, ad, ses, sonrakine bağlanır mı 1/0, örnekler [[osm, okunuş, anlam]], not]`.
  - `words.json`: 201 kelime `[osmanlıca, okunuş, bugünkü anlam, köken t/a/f/d, konu]`. **Kelime kimliği dizideki sıradır**: kullanıcı ilerlemesi (`S.p[id]`) buna bağlı, bu yüzden yeni kelimeler yalnızca **sona eklenir**, araya eklenmez, silinmez (silmek gerekirse yerine düzeltilmiş kayıt koy).
  - `lessons.json`: 20 ders. 7 harf dersi (`k: "alf"`, `L`: harfler; sorular koddan üretilir) + 13 kural dersi (`k: "kural"`, `q`: sorular, `c[0]` doğru cevap). Sorudaki “…” içindeki Osmanlıca ifade kartta büyük gösterilir (`splitQ`).
  - `texts.json`: 7 kısa okuma metni `[osm, okunuş, bugünkü Türkçe]`; okunuş boşluklarla kelime kelime eşleşir (test denetler).
- `app.config.json`: ad, geliştirici, repo `tilmiz-osmanlica`, paket `io.github.mihenklabs.tilmiz.osmanlica` (henüz Play'de yok; öneri), tema rengi. `{{APP_NAME}}` vb. yer tutucular derlemede doldurulur.
- `tools/build.mjs` → `dist/tilmiz-osmanlica.html` (tek dosya; testler bunu açar, yazı tipi gömülü değil) ve `dist/site/` (PWA; içerik özetli veri dosyaları, sürümlü service worker). `tools/serve.mjs` yerel sunucu (8093; `.claude/launch.json` "site"). `tools/icons.mjs` simgeleri bağımlılıksız üretir (bordo zemin, altın sekiz köşeli yıldız).
- `test/`: node:test + jsdom. `npm test` derler ve 22 testi çalıştırır (veri biçimi ve imlâ kuralları, kelime tekrarı, ders kilidi, plan/öneri, seri, yedek, pratik, Gelişim, Ayarlar, site/SW, üçüncü taraf isteği yok). Git pre-commit kancası `.githooks/pre-commit` (etkinleştirmek: `git config core.hooksPath .githooks`; bu depoda ayarlandı).
- Node bash'te PATH'te değil: `export PATH="/c/Program Files/nodejs:$PATH"`. Windows'ta Python ile dosya yazarken `newline=""`.

## Özellikler
- 4 sekme: **Çalış** (kelime kartları + tek satır “Bugünün planı” / Hızlı başla / Ne çalışayım?), **Dersler** (harf dersleri + kurallar, sıradaki ders kartı), **Pratik** (harfleri tanı, harf biçimleri, kelime oku, kelime yaz, harf dizme, 7 okuma metni), **Gelişim** (Özet | Kelimelerim | Rozetler). Üstte ⚙ Ayarlar.
- Kelime tekrarı Tilmiz kurallarıyla: kutu 1–8 (1 dk, 10 dk, 1, 3, 7, 16, 30, 60 gün), 1–4★, “Bilmiyorum”, doğru bilinen kelime o gün yeniden sorulmaz (`S.day.ok`), yanlış bilinen 3 kart sonra yeniden gelir (`RETRY_GAP`), yıldız ancak son çalışmadan farklı bir günde artar, yanlışta bir kademe düşer. Soru yönleri: Osm→Tr, Tr→Osm, okunuş.
- Dersler sırayla açılır (bir dersi geçmek: 8 sorudan 6 doğru). Kilitli derse dokununca onayla açılabilir (`S.unl`); Ayarlar → Ders kilidi → “Kilidi kapat” (`S.set.seq=false`). Geçilen ders aralıklı tekrara girer (1, 3, 7, 16, 35, 60 gün), tekrarı gelince planda ve öneride çıkar.
- XP, günlük XP hedefi, seri, 36 rozet. Yedekle/geri yükle (JSON dosyası ya da metin), sıfırla, tema (sistem/açık/koyu), ses efektleri, titreşim, otomatik geçiş.
- localStorage anahtarı `tilmiz-osmanlica-v1` (değiştirme; yedekler `app: "tilmiz-osmanlica"` taşır). Service worker yalnızca `tilmiz-osmanlica-*` önbelleklerini siler (aynı kökendeki kardeş uygulamalara dokunmaz).
- Sesli okuma yok (Osmanlıca TTS yok). İleride Latin okunuşu cihazın Türkçe sesiyle okutmak düşünülebilir.

## İçerik ve doğruluk
- Bütün içerik bu proje için yazıldı (dış kaynak metni kopyalanmadı; lisans kaydı gerekmiyor). Yazılışlar 19. yy sonu – 20. yy başı basılı imlâyı izler; Arapça ك ve ي/ى, kelime sonunda ى (test denetler), sağır kef için ڭ.
- 8 Aralık 2026: iki bağımsız alt ajan bütün veriyi gözden geçirdi; “kesin yanlış” bulunan her şey düzeltildi (ör. يلدز, اوغل, اكمك, “sağır kef” adı, kef'in y okunuşu, kalın/ince ünsüz kuralının yumuşatılması, iki doğru cevaplı sorular, fu'alâ kalıbı, ال okunuşunda “çoğunlukla”). Yine de yayından önce **bir Osmanlıca hocasının kontrolü önerilir**.
- Bilinçli bırakılan notlar: bazı yazılışlar başka kelime de okunur (او ev/o, اوت evet/ot, كوز göz/güz, عالم âlim/âlem, علم ilim/alem, شكر şeker/şükür, ترك Türk/terk); yanlış seçenekler aynı yazılışı hiç göstermez, ama ileride kelime kartına “başka okunuşu” notu eklenebilir. -yor eki iki yazılışla geçiyor (كليور / كيدييور), ikisi de dönemde var.

## Yapılabilecekler (kullanıcı kararı bekler)
1. Yayın: GitHub deposu `mihenklabs/tilmiz-osmanlica`, Pages (Tilmiz'deki `.github/workflows/pages.yml` örnek alınabilir), kök sitede tanıtım, Play (TWA; ayrı paket ve imza anahtarı, kapalı test 12 testçi × 14 gün). Hepsi kullanıcı onayıyla.
2. İçerik çoğaltma: daha çok kelime (yalnızca sona ekle), rika/nesih el yazısı örnekleri, tarih ve rakamlar (Arap rakamları ٠١٢٣), daha uzun metinler (telif süresi dolmuş eserlerden; kaynağı ve lisansı not edilerek).
3. Mağaza görselleri ve og.png (Tilmiz'deki `tools/assets` örnek).
4. Kalıcı ekran testi (320–412 px, yazı boyutu %200), gerçek telefonda deneme.
