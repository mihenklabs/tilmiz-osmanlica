# Yapılacaklar: 2. büyük düzenleme

## 3. tur: kullanım sınırı yenilenince yapılacak (kullanıcı, 17 Aralık 2026)
1. ✅ (17 Ara) **Ders alıştırmaları:** kelime ya da cümle doğru bilinince doğru okunuş kendiliğinden çalsın (sesi varsa).
2. ✅ **Talim:** üstteki “Bildiğin harfler” satırı kalktı. ✅ **Karışık talim** kaldırıldı (17 Ara).
3. ✅ (17 Ara) **Metin listeleri:** metinlerin altında “kaç satır/cümle” yazmasın.
4. ✅ (17 Ara) **Geri dönünce kaydırma yeri korunsun:** bir menüden içeri girip geri gelince sayfanın en üstü değil, kalınan yer açılsın (Dersler, Talim, Terakkî, metin listeleri).
5. ✅ (17 Ara) **Okuma metinleri** Talim'de tek satırda toplansın; adı “Alıştırma metinleri” gibi bir şey olsun; dokununca ayrı sayfada metin listesi.
6. ✅ (17 Ara) **Seçme Metinler** de Talim'de tek satır; dokununca ayrı sayfada metin adları.
7. ✅ (17 Ara) **Seçme Metinler okuma sayfası:** Osmanlıca metin kelime kutuları olarak değil, akan düz metin olarak; bir kelimeye dokununca altında okunuşu çıksın ama kelimeler düğme gibi görünmesin. Metnin altında tek “Okunuşu göster” ve tek “Anlamı göster” düğmesi (bütün metin için).
8. ✅ (17 Ara) **Terakkî → Talim:** doğru sayısı yerine “bitirilen talim” sayısı gösterilsin (her “Bitir” bir talim sayılır); bölüm adları ve sekmeler şimdiki talim düzenine göre güncellensin (Karışık yok).
9. ✅ (17 Ara) **Dersler:** her bölüm (Harfler, Okuma, Yazım kuralları, Yazı türleri) dokununca aşağı doğru açılan bir sekme/akordeon olsun (Terakkî'deki bölümler gibi); içinde o bölümün dersleri.

## Bekleyen küçük işler (bir sonraki değişiklikle birlikte yapılacak; kullanıcı isteği)
- ✅ (17 Ara) Ayarlar'daki “Doğru okunuşu dinletme” bölümü, açıklamasız basit bir **sessize alma** ayarıyla değiştirilecek (ör. “Ses: Açık / Sessiz”; `S.set.tts`). Sesin davranışı aynen kalır: Dinle düğmesi ve yanlış cevapta kendiliğinden çalma sürer. (15 Aralık 2026)

**Durum (10 Aralık 2026):** A, B, C, D, E bölümleri yapıldı (sürüm 0.2.0, testler 28/28). F de yapıldı (10 Aralık, kullanıcı onayıyla indirildi): rika (Aref Ruqaa), talik (Noto Nastaliq Urdu), kûfî (Reem Kufi); Fontsource Arapça alt kümeleri, OFL; ڭ bu yazı tiplerinde yok, o harfli kelimeler bu bölümde sorulmaz. Sülüs ve divanî için açık lisanslı yazı tipi yok, yalnızca anlatımda geçiyor. Kalan: main'e gönderme (kullanıcı onayıyla).

Kullanıcının telefonda denedikten sonraki geri bildirimi (9 Aralık 2026). **Kullanıcı “başla” demeden yapılmaz.** Sıra, sonraki adımların öncekilere dayanmasına göre konuldu. Her adım bitince test, derleme ve commit yapılır.

## Ana ilke (değişti)
Hedef yalnızca **okumayı öğretmek**. Dil bilgisi, kelime anlamı ve duyulanı yazma yok. Yazma (hangi harfle yazılır) ayrı ve **ileri seviye** bir bölüm olacak, okumadan sonra açılacak.

## A. Çıkarılacaklar (önce sadeleştir)
1. **Sesli okuma** ekranını ve modunu kaldır.
   - Kaldırılacaklar: MediaRecorder kodu, gizlilik politikasındaki mikrofon bölümü, ilgili testler.
   - Doğru okunuşu TTS ile dinletme kalabilir.
2. **Anlam soruları** tamamen kalksın. Hiçbir alıştırma “bu ne demek” diye sormasın.
3. **Dil bilgisi derslerini** kaldır: ek1/ek2, cogul1/cogul2, izafet, terkip ve benzerleri.
   - Bu derslerin yalnızca okumaya yarayan kısmı Okuma bölümüne taşınır. Örnek: “ـلر ler/lar okunur”.
4. Okuma alıştırmalarında **yazım sorusu sorulmasın**. Örnek: “k ile mi g ile mi yazılır?”. Bu tür sorular Yazım bölümüne aittir.

## B. Alıştırma motoru
5. **Doğru cevapta otomatik olarak sonraki soruya geçilir** (şimdiki gibi). Yanlışta doğru cevap gösterilir, “Devam” ile geçilir.
6. **Önceki karta dönme** düğmesi ekle. Önceki kart cevabıyla birlikte salt okunur gösterilir.
7. **8 soru sınırı kalksın, ustalığa göre ilerlesin.**
   - Öğrenci yeterince doğru yapana kadar sorular sürer.
   - Her harf, biçim ya da kelime **art arda 2 kez** doğru cevaplanınca “öğrenildi” sayılır (kullanıcı kararı).
   - Yanlış cevaplanan soru birkaç soru sonra tekrar gelir.
   - Dersin ilerlemesi bir çubukla gösterilir.
8. **Yeni soru türleri** (hepsi okumaya dönük, çoktan seçmeli):
   - Harfin **başta / ortada / sonda / ayrı** biçimini sor. Biçim gösterilir, “hangi harf?” diye sorulur. Ya da harf ve konum verilir, “hangisi bu biçim?” diye sorulur.
   - Harf dersinde az harf bilindiği için ağırlık biçim sorularında olsun.
   - Sonraki derslerde **daha uzun kelimeler ve kelime grupları ile cümleler** okutulsun. Soru: “nasıl okunur?”, seçenekler yazılışa benzer okunuşlar (mevcut `nearMiss`).

## C. Dersler bölümünün yeni düzeni
9. Dersler sekmesi 4 bölüme ayrılsın:
   1. **Harfler:** mevcut 8 harf dersi.
   2. **Okuma:** okumaya dair kurallar.
      - Ünlülerin yazılışı (ا و ى ه).
      - Bitişme.
      - Arapça ve Farsça kelimelerin okunuşu, uzun ünlüler.
      - lâ, tenvin, şedde, -ler/-lar ekinin okunuşu.
   3. **Yazım kuralları (ileri, bu sürümde var):** hangi ses hangi harfle yazılır.
      - k/g/ñ, s/ṣ/ŝ, z/ẕ/ż/ẓ, t/ṭ, h/ḥ/ḫ seçimi.
      - Türkçe ve Arapça kelime yazımı, ekler.
      - Okuma bitmeden kilitli.
   4. **Matbu, rika ve diğer yazı türleri:** aynı harf ve kelimelerin rika, divanî, sülüs, talik/nestalik vb. görünümü, “bu nasıl okunur” alıştırması. **En son yapılır** (aşağıdaki F bölümü); Yazım bölümü ondan önce bitirilir.
      - Yazı tipi için **OFL lisanslı** bir rika yazı tipi bulunup lisansı not edilecek (aday: Aref Ruqaa).
      - Yazı tipi yerelde tutulacak, dış istek olmayacak.
10. **“Harfleri biliyorum” düğmesi** (Harfler bölümünde): onayla bütün harf derslerini geçilmiş sayar, Okuma'yı açar.
11. **Okuma metinleri** yalnızca harfler bilinince açılsın (mevcut kuralı doğrula; “harfleri biliyorum” da açsın).

## D. Arayüz
12. **Alt sekme etiketleri** (kullanıcı kararı):
    - Osmanlıcada kullanılan ama bugün herkesin anladığı kelimeler seçilir.
    - Üstte Osmanlıca yazılışı, altta **aynı kelimenin** okunuşu yazılır.
    - Öneri: درسلر Dersler · تعليم Tâlim · ترقى Terakkî. Tâlim ve Terakkî yeterince anlaşılır değilse benzer başka kelime seçilir.
13. **Osmanlıca–Türkçe sözlük:** üst çubukta küçük bir simge.
    - Arama hem Osmanlıca yazıda hem okunuşta olsun. Başlangıçta `words.json` kullanılır, eski kelimelerle genişletilir.
    - Yeni kelimeler yalnızca sona eklenir. Yazılışlar denetlenir, uydurma yok.
    - Burada anlam göstermek serbest. Sözlük alıştırma değil, başvuru aracı.
14. **Rozetler** (Tilmiz'deki gibi):
    - Rozetler: ilk ders, bölüm bitirme, seri 3/7/30 gün, XP basamakları, okuma metinleri.
    - Gelişim sekmesinde gösterilir.
    - Kayıt `v: 3`'e geçer. Eski kayıt `normalize` ile taşınır, localStorage anahtarı aynı kalır.

## E. Yazım bölümünü bitir
- Madde 9'daki 3. bölümün içeriği ve alıştırmaları (hangi harfle yazılır, çoktan seçmeli) bu sürümde tamamlanır.

## F. Yazı türleri (en son)
- Madde 9'daki 4. bölüm: rika ve diğer yazı tipleri. OFL lisanslı yazı tipleri yerelde tutulur, lisansları not edilir.

## G. Son
15. Testleri yeni akışa göre güncelle: ustalık motoru, geri düğmesi, “bilinmeyen harf görünmez” ilkesi, rika yazı tipinin yerelde olması.
16. CLAUDE.md devir notunu yeni akışa göre yeniden yaz.
17. `package.json` sürümünü artır (0.2.0), derle, main'e gönder. Site ve uygulama kendiliğinden güncellenir. Gönderme kullanıcı onayıyla yapılır.

## Kararlar (9 Aralık 2026)
- Ustalık eşiği: art arda 2 doğru.
- Yazım bölümü bu sürüme girer, rika ve diğer yazı türlerinden önce yapılır.
- Doğru cevapta otomatik geçiş kalır.
- Rika dışındaki yazı türleri de eklenir.
