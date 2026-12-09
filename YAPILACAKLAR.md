# Yapılacaklar: 2. büyük düzenleme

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
5. **Doğru cevaptan sonra otomatik geçiş yok.** Kullanıcı “Devam”a basınca geçer.
6. **Önceki karta dönme** düğmesi ekle. Önceki kart cevabıyla birlikte salt okunur gösterilir.
7. **8 soru sınırı kalksın, ustalığa göre ilerlesin.**
   - Öğrenci yeterince doğru yapana kadar sorular sürer.
   - Öneri: her harf ya da biçim art arda 2 kez doğru cevaplanınca “öğrenildi” sayılır.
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
   3. **Yazım kuralları (ileri):** hangi ses hangi harfle yazılır.
      - k/g/ñ, s/ṣ/ŝ, z/ẕ/ż/ẓ, t/ṭ, h/ḥ/ḫ seçimi.
      - Türkçe ve Arapça kelime yazımı, ekler.
      - Okuma bitmeden kilitli.
   4. **Matbu, rika ve diğer yazı türleri:** aynı harf ve kelimelerin rika (ve sonra divanî, sülüs) görünümü, “bu nasıl okunur” alıştırması.
      - Yazı tipi için **OFL lisanslı** bir rika yazı tipi bulunup lisansı not edilecek (aday: Aref Ruqaa).
      - Yazı tipi yerelde tutulacak, dış istek olmayacak.
10. **“Harfleri biliyorum” düğmesi** (Harfler bölümünde): onayla bütün harf derslerini geçilmiş sayar, Okuma'yı açar.
11. **Okuma metinleri** yalnızca harfler bilinince açılsın (mevcut kuralı doğrula; “harfleri biliyorum” da açsın).

## D. Arayüz
12. **Alt sekme etiketleri** Osmanlıca olsun.
    - Şu an: درسلر / تمرين / ترقى. Kullanıcı bunları Arapça buluyor.
    - Öneri: Türkçe adların Osmanlıca yazılışı, ya da dönemde kullanılan Osmanlıca karşılıklar.
    - **Hangisi olacağı başlarken kullanıcıya sorulacak.**
13. **Osmanlıca–Türkçe sözlük:** üst çubukta küçük bir simge.
    - Arama hem Osmanlıca yazıda hem okunuşta olsun. Başlangıçta `words.json` kullanılır, eski kelimelerle genişletilir.
    - Yeni kelimeler yalnızca sona eklenir. Yazılışlar denetlenir, uydurma yok.
    - Burada anlam göstermek serbest. Sözlük alıştırma değil, başvuru aracı.
14. **Rozetler** (Tilmiz'deki gibi):
    - Rozetler: ilk ders, bölüm bitirme, seri 3/7/30 gün, XP basamakları, okuma metinleri.
    - Gelişim sekmesinde gösterilir.
    - Kayıt `v: 3`'e geçer. Eski kayıt `normalize` ile taşınır, localStorage anahtarı aynı kalır.

## E. Son
15. Testleri yeni akışa göre güncelle: ustalık motoru, geri düğmesi, “bilinmeyen harf görünmez” ilkesi, rika yazı tipinin yerelde olması.
16. CLAUDE.md devir notunu yeni akışa göre yeniden yaz.
17. `package.json` sürümünü artır (0.2.0), derle, main'e gönder. Site ve uygulama kendiliğinden güncellenir. Gönderme kullanıcı onayıyla yapılır.

## Açık sorular (başlarken sor)
- Sekme etiketleri (madde 12).
- Ustalık eşiği: art arda 2 doğru mu, 3 mü?
- Yazım bölümü bu sürüme girsin mi, yoksa önce Okuma ve Rika mı yapılsın?
