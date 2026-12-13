# Hoca kontrol paketi – Tilmiz Osmanlıca 0.3.0

`node tools/hoca-kontrol.mjs` üretir; elle düzenleme. Toplam 2486 satır.

- Uygulama: Tilmiz Osmanlıca 0.3.0 (Türkçe konuşanlara Osmanlı Türkçesi okumayı öğreten ücretsiz uygulama, 7 yaş üstü).
- İmlâ tercihi: 19. yüzyıl sonu – 20. yüzyıl başı basılı metinler; Arapça kef (ك) ve ye (ي, kelime sonunda ى); sağır kef için ڭ.
- Bilinçli tercihler: bazı yazılışlar birden çok okunur (او ev/o, كوز göz/güz, عالم âlim/âlem); bu yüzden okuma sorularında o/ö/u/ü değişimi yanlış seçenek yapılmaz. -yor eki iki yazılışla geçer (كليور / كيدييور).
- Nasıl işaretlenir: her satırın son sütununa ✓ (doğru), ✗ (yanlış; doğrusunu yazın) ya da kısa not. Bütün içerik bu uygulama için yazıldı; dış kaynaktan metin alınmadı.

## 1. Harfler (34)
Harfin adı, okunuşu, notu ve örnek kelimeleri. Harf dersleri bu bilgilerden kurulur; harf soruları koddan üretilir.

| Harf | Ad | Ses | Sonrakine bağlanır | Not | Örnekler | ✓ / ✗ / not |
|---|---|---|---|---|---|---|
| ا | elif | a, e | hayır | Kelime başında a ya da e sesini gösterir; başta a sesi çoğu zaman medli elif (آ) ile yazılır. Kelime başında و ya da ى ile birlikte o, ö, u, ü ya da ı, i sesini de taşır. Kelime içinde a ya da uzun â okunur. Kendinden sonraki harfe bağlanmaz. | آت at (at) · ال el (el) · بابا baba (baba) |  |
| ب | be | b | evet | Altında bir nokta vardır. | بابا baba (baba) · كتاب kitâb (kitap) |  |
| پ | pe | p | evet | Arapçada yoktur; Farsçadan gelir. Altında üç nokta vardır. | پاره para (para) · پاشا paşa (paşa) |  |
| ت | te | t | evet | Üstünde iki nokta vardır. | تاريخ târih (tarih) · تپه tepe (tepe) |  |
| ث | se | s | evet | Üstünde üç nokta vardır. Yalnızca Arapça kelimelerde görülür; Türkçede s okunur. | اثر eser (eser) |  |
| ج | cim | c | evet | Altında bir nokta vardır. | جامع câmi (cami) · جمله cümle (cümle) |  |
| چ | çim | ç | evet | Arapçada yoktur; Farsçadan gelir. Altında üç nokta vardır. | چوق çok (çok) · چوجق çocuk (çocuk) |  |
| ح | ha | h | evet | Noktasızdır. Arapça kelimelerde görülür; Türkçede h okunur. | حيات hayât (hayat) · حرف harf (harf) |  |
| خ | hı | h | evet | Üstünde bir nokta vardır. Türkçede h okunur. | خانه hâne (ev, hane) · خسته hasta (hasta) |  |
| د | dal | d | hayır | Kendinden sonraki harfe bağlanmaz. | درس ders (ders) · دون dün (dün) |  |
| ذ | zel | z | hayır | Üstünde bir nokta vardır. Arapça kelimelerde görülür. Kendinden sonraki harfe bağlanmaz. | لذيذ lezîz (lezzetli) |  |
| ر | re | r | hayır | Kendinden sonraki harfe bağlanmaz. | روح rûh (ruh) · بر bir (bir) |  |
| ز | ze | z | hayır | Üstünde bir nokta vardır. Kendinden sonraki harfe bağlanmaz. | زمان zamân (zaman) · آز az (az) |  |
| ژ | je | j | hayır | Arapçada yoktur; Farsçadan gelir. Üstünde üç nokta vardır. Kendinden sonraki harfe bağlanmaz. | مژده müjde (müjde) |  |
| س | sin | s | evet | Noktasızdır; üç küçük dişi vardır. | سن sen (sen) · سنه sene (yıl) |  |
| ش | şın | ş | evet | Dişlerinin üstünde üç nokta vardır. | شهر şehir (şehir) · بش beş (beş) |  |
| ص | sad | s | evet | Kalın s. Türkçe kelimelerde kalın ünlülerle (a, ı, o, u) kullanılır. | صو su (su) · صباح sabâh (sabah) |  |
| ض | dad | z, d | evet | Üstünde bir nokta vardır. Arapça kelimelerde görülür; Türkçede çoğunlukla z, bazı kelimelerde d okunur. | قاضى kâdı (kadı) · رضا rızâ (rıza) |  |
| ط | tı | t, d | evet | Kalın t. Türkçe kelimelerde kalın ünlülerle kullanılır; bazı kelimelerin başında d okunur. | طاش taş (taş) · طاغ dağ (dağ) |  |
| ظ | zı | z | evet | Üstünde bir nokta vardır. Arapça kelimelerde görülür. | ظالم zâlim (zalim) · نظر nazar (bakış) |  |
| ع | ayın | ʿ (boğazdan) | evet | Arapça kelimelerde görülür. Türkçede çoğu zaman ayrı bir ses olarak okunmaz; okunuşta ʿ işaretiyle gösterilebilir. | عسكر asker (asker) · علم ilim (ilim, bilim) |  |
| غ | gayın | ğ, g | evet | Üstünde bir nokta vardır. Türkçe kelimelerde kalın ünlülerle ğ ya da g okunur. | طاغ dağ (dağ) · آغاج ağaç (ağaç) |  |
| ف | fe | f | evet | Üstünde bir nokta vardır. | فكر fikir (düşünce) · دفتر defter (defter) |  |
| ق | kaf | k | evet | Kalın k. Üstünde iki nokta vardır. Türkçe kelimelerde kalın ünlülerle kullanılır. | قيز kız (kız) · قلم kalem (kalem) |  |
| ك | kef | k, g, ğ, n, y | evet | İnce k. Türkçe kelimelerde ince ünlülerle (e, i, ö, ü) kullanılır; k, g, ğ, n ve bazen y okunabilir: بك bey. | كتاب kitâb (kitap) · كوز göz (göz) |  |
| گ | gef | g | evet | Kâf-ı Fârisî. Farsçadan gelir; g sesini gösterir. Basılı metinlerde çoğu zaman yerine ك yazılır. | گلستان Gülistân (gül bahçesi) |  |
| ڭ | sağır kef | ñ (n) | evet | Kâf-ı nûnî de denir. Genizden çıkan ñ sesidir; bugün n okunur. Basılı metinlerde çoğu zaman yerine ك yazılır. | دڭز deñiz (deniz) · سڭا saña (sana) |  |
| ل | lam | l | evet | Noktasızdır. | لسان lisân (dil) · ال el (el) |  |
| م | mim | m | evet | Noktasızdır. | مكتب mekteb (okul) · آدم âdem (adam, insan) |  |
| ن | nun | n | evet | Üstünde bir nokta vardır. | نه ne (ne) · سن sen (sen) |  |
| و | vav | v, o, ö, u, ü | hayır | Hem v ünsüzünü hem o, ö, u, ü ünlülerini gösterir. Kendinden sonraki harfe bağlanmaz. | وطن vatan (vatan) · يول yol (yol) |  |
| ه | he | h; sonda e, a | evet | Kelime başında ve içinde h okunur; kelime sonunda çoğu zaman e ya da a ünlüsünü gösterir. | هوا hava (hava) · كيجه gece (gece) |  |
| لا | lamelif | la | hayır | Lam ile elifin birleşik yazılışıdır. Kendinden sonraki harfe bağlanmaz. | لازم lâzım (gerekli) |  |
| ى | ye | y, ı, i | evet | Hem y ünsüzünü hem ı, i ünlülerini gösterir. Kelime sonunda noktasız yazılır. | يول yol (yol) · ايكى iki (iki) |  |

## 2. Ders: Harfler 1 (3)
Yeni harfler: ا ب ت ن ى. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Sağdan sola | Osmanlı Türkçesi Arap harfleriyle, sağdan sola yazılır. Harflerin çoğu yanındaki harfe bağlanır; bu yüzden bir harfin kelimenin başında, ortasında ve sonunda biraz farklı biçimleri vardır. |  |  |
| Aynı gövde, farklı noktalar | ب ت ن ى harflerini noktalar ayırır: be (ب) altında bir, te (ت) üstünde iki, nun (ن) üstünde bir nokta taşır; ye (ى) kelime içinde altında iki nokta taşır, kelime sonunda noktasız yazılır. Elif (ا) dik bir çizgidir ve kendinden sonraki harfe bağlanmaz. |  |  |
| Ünlüler | Elif (ا) a ya da e, ye (ى) ı, i ya da y sesini gösterir. Kelime başındaki a sesi çoğu zaman medli elifle (آ) yazılır. Bazı ünlüler hiç yazılmaz; okurken kelimeyi tanıyarak tamamlarsın: بن ben. |  |  |

## 2. Ders: Harfler 2 (3)
Yeni harfler: ل م و ه لا. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Lam ve mim | Lam (ل) l, mim (م) m sesini gösterir. Lam ile elif yan yana gelince birleşik yazılır: لا (lamelif). |  |  |
| Vav | Vav (و) v sesinin yanında o, ö, u, ü ünlülerinden birini de gösterir; hangisi olduğunu kelimeden çıkarırsın: بو bu, يول yol. Vav kendinden sonraki harfe bağlanmaz. |  |  |
| He | He (ه) h sesidir; ama kelime sonunda çoğu zaman e ya da a ünlüsünü gösterir: نه ne. |  |  |

## 2. Ders: Harfler 3 (2)
Yeni harfler: د ر ز. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Dal, re, ze | Dal (د) d, re (ر) r, ze (ز) z sesini gösterir. Ze, re'nin üstüne bir nokta konmuş hâlidir. |  |  |
| Bağlanmayan harfler | د ر ز, tıpkı ا ve و gibi, kendinden sonraki harfe bağlanmaz. Bunlardan sonra gelen harf, kelime içinde olsa da baş biçimiyle (kelime sonundaysa tek biçimiyle) yazılır: وار var, اوده evde. |  |  |

## 2. Ders: Harfler 4 (2)
Yeni harfler: ك ق س ش. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| İki k | Kaf (ق) kalın k sesidir; a, ı, o, u ünlülü Türkçe kelimelerde kullanılır: قيز kız. Kef (ك) ince k sesidir; e, i, ö, ü ünlülü Türkçe kelimelerde kullanılır ve g, ğ, n, bazen y de okunur: كوز göz, بك bey. |  |  |
| Sin ve şın | Sin (س) üç küçük dişlidir ve s okunur; şın (ش) aynı gövdenin üstünde üç nokta taşır ve ş okunur: سن sen, بش beş. |  |  |

## 2. Ders: Harfler 5 (2)
Yeni harfler: ج چ ح خ. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Aynı gövde | ج چ ح خ harflerinin gövdesi aynıdır. Cim (ج) altında bir nokta taşır, c okunur; çim (چ) altında üç nokta taşır, ç okunur. |  |  |
| İki h | Ha (ح) noktasızdır, hı (خ) üstünde bir nokta taşır. Arapçada farklı seslerdir; Türkçede ikisi de h okunur. Hangisinin yazılacağını kelimenin aslı belirler. |  |  |

## 2. Ders: Harfler 6: Türkçeye özgü harfler (2)
Yeni harfler: پ ژ گ ڭ. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Arapçada olmayan sesler | Arap alfabesinde p, j ve ñ sesleri için harf yoktur. Bu sesler için Farsçadan alınan ya da noktalarla türetilen harfler kullanılır: pe (پ) altında üç nokta, je (ژ) üstünde üç nokta taşır. |  |  |
| Gef ve sağır kef | Gef (گ) g sesini, sağır kef (ڭ) genizden çıkan ñ sesini gösterir; bugün n okunur. Basılı metinlerin çoğunda ikisinin yerine de ك yazılır; o zaman okunuşu kelimeden çıkarırsın. |  |  |

## 2. Ders: Harfler 7: kalın harfler (2)
Yeni harfler: ص ض ط ظ. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Sad ve dad | Sad (ص) kalın s sesidir; Türkçe kelimelerde çoğu zaman kalın ünlülerle kullanılır: صو su. Dad (ض) Arapça kelimelerde görülür; çoğunlukla z, bazı kelimelerde d okunur. |  |  |
| Tı ve zı | Tı (ط) kalın t sesidir; Türkçe kelimelerin başında bazen d okunur: طاش taş, ama طاغ dağ. Zı (ظ) aynı gövdeye bir nokta ekler ve z okunur. |  |  |

## 2. Ders: Harfler 8 (2)
Yeni harfler: ع غ ف ث ذ. Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Ayın ve gayın | Ayın (ع) Arapça kelimelerde görülür; Türkçede çoğu zaman ayrı bir ses olarak okunmaz. Gayın (غ) üstünde bir nokta taşır; Türkçe kelimelerde çoğunlukla ğ, Arapça kelimelerde g ya da ğ okunur. |  |  |
| Fe, se, zel | Fe (ف) üstünde bir nokta taşır ve f okunur. Se (ث) ve zel (ذ) çoğunlukla Arapça kelimelerde görülür; Türkçede s ve z okunur. |  |  |

## 2. Ders: Bitişik yazımı okumak (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Dört biçim | Bağlanan harflerin kelimedeki yerine göre dört biçimi vardır: tek başına, başta, ortada ve sonda. Bu biçimler aynı harfin farklı görünüşleridir. | بابا baba (baba) · كتاب kitâb (kitap) |  |
| Bağlanmayan harfler | ا د ذ ر ز ژ و ve لا kendinden sonraki harfe bağlanmaz. Bu harflerden sonra gelen harf, sanki yeni bir kelime başlıyormuş gibi baş biçimiyle yazılır. | اوده evde (evde) · درس ders (ders) · وار var (var) |  |
| Kelime arası | Bağlanmayan bir harften sonra kelimenin içinde de boşluk gibi görünen bir açıklık olabilir; kelimeler arasındaki boşluk ise biraz daha geniştir. Okurken önce kelimenin sınırını bulmaya çalış. |  |  |

## Sorular: Bitişik yazımı okumak (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| Hangi harf kendinden sonraki harfe bağlanmaz? | د | ب · س · ك |  |
| Hangi harf kendinden sonraki harfe bağlanmaz? | و | م · ن · ل |  |
| Hangi harf kendinden sonraki harfe bağlanmaz? | ر | ق · ف · ع |  |
| Hangi harf kendinden sonraki harfe bağlanır? | ش | ا · ز · ذ |  |
| “وار” nasıl okunur? | var | rav · yar · vay |  |
| “درس” nasıl okunur? | ders | sırd · dens · zers |  |
| “كتاب” kelimesinin son harfi hangisi? | ب | ت · ن · ى |  |
| “اوده” kelimesinin ilk harfi hangisi? | ا | ل · و · د |  |
| “لا” nasıl okunur? | la | al · lal · ala |  |

## 2. Ders: Ünlüleri okumak 1: ا ve ه (4)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Ünlüler her zaman yazılmaz | Osmanlı Türkçesinde ünlülerin bir kısmı yazılır, bir kısmı yazılmaz. Okurken kelimeyi tanıyarak eksik ünlüleri kendin tamamlarsın. | بش beş (beş) · سن sen (sen) |  |
| Kelime başında a ve e | Türkçe kelimelerin başındaki a sesi çoğunlukla medli elifle (آ), e sesi düz elifle (ا) yazılır. | آت at (at) · آلتى altı (altı) · ال el (el) · اسكى eski (eski) |  |
| Kelime içinde a | Türkçe kelimelerin içindeki a sesi çoğu zaman elifle yazılır; e sesi ise çoğunlukla yazılmaz. باش baş, بش beş okunur. | باش baş (baş) · طاش taş (taş) · كل gel (gel) |  |
| Kelime sonunda e ve a | Kelime sonundaki e ve a sesleri çoğunlukla he (ه) ile yazılır. | كيجه gece (gece) · اوطه oda (oda) · قره kara (kara) · نه ne (ne) |  |

## Sorular: Ünlüleri okumak 1: ا ve ه (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “آت” nasıl okunur? | at | et · ot · it |  |
| “ال” nasıl okunur? | el | ol · ul · il |  |
| “باش” nasıl okunur? | baş | beş · boş · bış |  |
| “بش” nasıl okunur? | beş | baş · boş · bış |  |
| “كيجه” nasıl okunur? | gece | gaca · güce · gücü |  |
| “قره” nasıl okunur? | kara | kere · kura · kiri |  |
| “اوطه” nasıl okunur? | oda | ada · ide · ede |  |
| “آلتى” nasıl okunur? | altı | alta · aldı · alnı |  |
| “نه” nasıl okunur? | ne | be · te · ye |  |

## 2. Ders: Ünlüleri okumak 2: و ve ى (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Vav: o, ö, u, ü | Vav (و) Türkçe kelimelerde o, ö, u, ü ünlülerinden birini gösterir. Hangisi olduğunu kelimeyi tanıyarak bulursun. | يول yol (yol) · كوز göz (göz) · قوش kuş (kuş) · يوز yüz (yüz) |  |
| Ye: ı, i | Ye (ى) Türkçe kelimelerde ı ya da i ünlüsünü gösterir; bazen bu ünlüler hiç yazılmaz: بر bir, بز biz. Bazı kelimelerde e sesini de gösterir: كيجه gece, ويرمك vermek. | قيز kız (kız) · ييل yıl (yıl) · بر bir (bir) |  |
| Kelime başında | Kelime başındaki o, ö, u, ü sesleri او ile; ı, i sesleri اي ile yazılır. Elif burada yalnızca başlangıcı taşır. | اون on (on) · اوچ üç (üç) · ايكى iki (iki) · ايچون içün (için) |  |

## Sorular: Ünlüleri okumak 2: و ve ى (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “يول” nasıl okunur? | yol | yel · yal · yıl |  |
| “ييل” nasıl okunur? | yıl | yol · yel · yal |  |
| “قيز” nasıl okunur? | kız | kaz · koz · kez |  |
| “اوچ” nasıl okunur? | üç | iç · aç · eç |  |
| “ايكى” nasıl okunur? | iki | eke · aka · ökü |  |
| “بر” nasıl okunur? | bir | bur · bor · bür |  |
| Türkçe kelimede و hangi sesleri gösterir? | o, ö, u, ü | ı, i · a, e · yalnızca v |  |
| Türkçe kelimede ى hangi sesleri gösterir? | ı, i | o, ö, u, ü · a, o · yalnızca y |  |
| Kelime başındaki “اي” hangi sesi gösterir? | ı ya da i | o ya da u · a · ö ya da ü |  |

## 2. Ders: Kalın ve ince harflerle okumak (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Harf, ünlüyü haber verir | Türkçe kelimelerde ق, غ, ط ve ص harfleri kelimenin kalın okunacağını gösterir: ünlüleri a, ı, o, u olur. ك ise ince okunacağını gösterir: ünlüleri e, i, ö, ü olur. Ünlüsü yazılmamış bir kelimeyi okurken bu ipucunu kullan. | قيز kız (kız) · طاش taş (taş) · صو su (su) · طاغ dağ (dağ) |  |
| İnce kelimeler | ك, ت ve س ile yazılan Türkçe kelimeler çoğunlukla incedir: كوز göz, تپه tepe, سن sen. (Kalın kelimede de ت ve س görülebilir: آلتى altı.) | كوز göz (göz) · كيجه gece (gece) · تپه tepe (tepe) · سن sen (sen) |  |
| Arapça ve Farsça kelimeler | Bu kural Türkçe kelimeler içindir. Arapça ve Farsça kelimeler kendi asıllarındaki harflerle yazılır: سلطان sultân kalın okunduğu halde س ile, كتاب kitâb ك ile yazılır. | سلطان sultân (sultan) · كتاب kitâb (kitap) |  |

## Sorular: Kalın ve ince harflerle okumak (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “قيز” nasıl okunur? | kız | kiz · giz · kaz |  |
| “قيش” nasıl okunur? | kış | kiş · giş · kuş |  |
| “صو” nasıl okunur? | su | sü · şu · zu |  |
| “كوز” nasıl okunur? | göz | goz · guz · kaz |  |
| “تپه” nasıl okunur? | tepe | tapa · dibe · tepi |  |
| “طاغ” nasıl okunur? | dağ | değ · dük · dik |  |
| Türkçe kelimede ق görünce ünlüler nasıl okunur? | kalın: a, ı, o, u | ince: e, i, ö, ü · hiç ünlü okunmaz · yalnızca a |  |
| Türkçe kelimede ك görünce ünlüler çoğunlukla nasıl okunur? | ince: e, i, ö, ü | kalın: a, ı, o, u · hiç ünlü okunmaz · yalnızca u |  |
| “سلطان” nasıl okunur? | sultân | seltân · silten · şultân |  |

## 2. Ders: Ekleri okumak (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Ekler değişmez yazılır | Türkçede ekler ünlü uyumuyla değişir (-lar/-ler). Osmanlıcada ise çoğu ek her zaman aynı harflerle yazılır; okurken uyumu sen yaparsın. | كتابلر kitâblar (kitaplar) · اولر evler (evler) · قيزلر kızlar (kızlar) |  |
| -de, -den, -e, -i, -dir | -da/-de eki ده, -dan/-den eki دن ile yazılır. Ünsüzden sonra -a/-e ه, -ı/-i ى ile yazılır. -dır/-dir در ile yazılır. Hangisinin kalın hangisinin ince okunacağını kelimenin kendisi söyler. | اوده evde (evde) · شهردن şehirden (şehirden) · مكتبه mektebe (okula) · كتابى kitâbı (kitabı) · كتابدر kitâbdır (kitaptır) |  |
| Fiil ekleri | -mak مق, -mek مك ile; -yor يور ile; -dı/-di دى ile yazılır. Ekin harfleri de kalın ya da ince okunuşu haber verir: يازمق yazmak, كلمك gelmek. | يازمق yazmak (yazmak) · كلمك gelmek (gelmek) · كليور geliyor (geliyor) · كلدى geldi (geldi) |  |

## Sorular: Ekleri okumak (11)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “كتابلر” nasıl okunur? | kitâblar | kitâblı · kitâbe · kitâbcı |  |
| “اوده” nasıl okunur? | evde | evden · eve · evi |  |
| “اودن” nasıl okunur? | evden | evde · eve · evler |  |
| “مكتبه” nasıl okunur? | mektebe | mektebi · mektebde · mektebler |  |
| “شهردن” nasıl okunur? | şehirden | şehirde · şehre · şehri |  |
| “كتابدر” nasıl okunur? | kitâbdır | kitâbda · kitâbdan · kitâbı |  |
| “يازمق” nasıl okunur? | yazmak | yazık · yazdı · yazar |  |
| “كلمك” nasıl okunur? | gelmek | gelmiş · gelmez · geldik |  |
| “كليور” nasıl okunur? | geliyor | gelir · geldi · gelmez |  |
| “يازدى” nasıl okunur? | yazdı | yazar · yazıyor · yazmak |  |
| “اوقويور” nasıl okunur? | okuyor | okudu · okumak · okur |  |

## 2. Ders: Arapça ve Farsça kelimeleri okumak (5)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Aslı gibi yazılır | Arapça kelimeler Arapçadaki yazılışlarıyla kullanılır. Kısa ünlüler yazılmaz, uzun ünlüler yazılır: â için ا, î için ى, û için و. | كتاب kitâb (kitap) · قلم kalem (kalem) · تاريخ târih (tarih) · قانون kânûn (kanun) |  |
| Sonu -e ya da -et | Arapçadaki kelime sonu (te-i merbûta) Osmanlıcada iki türlü yazılır: e okunanlar ه, et/at okunanlar ت ile. | مدرسه medrese (medrese) · كلمه kelime (kelime) · دولت devlet (devlet) · حكومت hükûmet (hükûmet) |  |
| -iyet ve -î | Soyut isim yapan -iyet eki يت, aitlik bildiren -î eki ى ile yazılır. | حريت hürriyet (özgürlük) · مدنيت medeniyet (medeniyet) · ملى millî (millî) · تاريخى târihî (tarihî) |  |
| Hemze | Hemze (ء) kısa bir kesintiyi gösterir; çoğu zaman bir harfin üstüne ya da altına yazılır: ئ ؤ أ. | مسئله mes'ele (mesele) · مؤلف müellif (yazar) · تأثير te'sîr (etki) |  |
| Çoğul ekleri | Arapça kelimelerin sonundaki ات -ât, ين -în ve Farsça ان -ân okunur. (ين bazen ikilik eki -eyn olarak da okunur: والدين vâlideyn.) Bunları gördüğünde kelimenin sonunu uzun okursun. | حيوانات hayvânât (hayvanlar) · معلومات ma'lûmât (bilgiler) · مأمورين me'mûrîn (memurlar) · ياران yârân (dostlar) |  |

## Sorular: Arapça ve Farsça kelimeleri okumak (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “مدرسه” nasıl okunur? | medrese | müderris · medâris · dersler |  |
| “ملى” nasıl okunur? | millî | millet · milel · mülk |  |
| “قانون” nasıl okunur? | kânûn | kalem · kâtib · kanat |  |
| “تاريخى” nasıl okunur? | târihî | târih · tevârih · müverrih |  |
| “حريت” nasıl okunur? | hürriyet | hürmet · hayret · harbiye |  |
| “دولت” nasıl okunur? | devlet | devir · delîl · dolu |  |
| “حيوانات” nasıl okunur? | hayvânât | hayvân · hayât · hayvânlar |  |
| “ادبيات” nasıl okunur? | edebiyât | edîb · üdebâ · edeb |  |
| Arapça kelimede kelime içindeki و çoğunlukla nasıl okunur? | uzun û ya da v | kısa a · kısa e · hiç okunmaz |  |

## 2. Ders: Tamlamaları okumak (4)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Yazılmayan -ı/-i | Farsça tamlamalarda iki kelime arasında -ı/-i okunur ama ünsüzden sonra yazılmaz. Kelimeleri art arda görüp araya -ı/-i katarak okursun. | آب حيات âb-ı hayât (hayat suyu) · شهر استانبول şehr-i İstanbul (İstanbul şehri) · قانون اساسى Kânûn-ı Esâsî (anayasa) |  |
| Ünlüden sonra | Tamlanan ا ya da و ile bitiyorsa araya ى yazılır ve -yı/-yi okunur. ه ile bitiyorsa he'nin üstüne küçük bir hemze konur ve -i okunur; basılı metinlerde bu hemze çoğu zaman yazılmaz. | روى زمين rû-yı zemîn (yeryüzü) |  |
| Arapça “el” | İki kelime arasındaki ال okunurken çoğunlukla -ül olur ve öndeki kelimeye bağlanır: دار الفنون Dârülfünûn. | شيخ الاسلام şeyhülislâm (şeyhülislam) · دار الفنون Dârülfünûn (üniversite) · بيت المال beytülmâl (devlet hazinesi) |  |
| Güneş harfleri | ال'den sonraki harf ت ث د ذ ر ز س ش ص ض ط ظ ل ن harflerinden biriyse l okunmaz, o harf ikizleşir. | دار السعاده Dârüssaâde (mutluluk yurdu) · دار الشفقه Dârüşşafaka (Darüşşafaka) |  |

## Sorular: Tamlamaları okumak (10)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “آب حيات” nasıl okunur? | âb-ı hayât | âbı ve hayât · ab hayatı · hayât-ı âb |  |
| “شهر استانبول” nasıl okunur? | şehr-i İstanbul | şehir İstanbul · İstanbul-ı şehr · şehirli İstanbul |  |
| “قانون اساسى” nasıl okunur? | Kânûn-ı Esâsî | Kânûn Esâsî · Esâsî-yi Kânûn · Kânûnlar Esâsî |  |
| “روى زمين” nasıl okunur? | rû-yı zemîn | rû ve zemîn · zemîn-i rû · rûzemîn |  |
| Ünsüzle biten kelimeden sonra tamlama -ı/-i sesi yazılır mı? | Hayır, yalnızca okunur | Evet, ى ile · Evet, ه ile · Evet, ع ile |  |
| “دار الفنون” nasıl okunur? | Dârülfünûn | Dâr el fen · Fünûn-ı dâr · Dârfünûn |  |
| “شيخ الاسلام” nasıl okunur? | şeyhülislâm | şeyh el islâm · islâm şeyhi · şeyhislâm |  |
| “بيت المال” nasıl okunur? | beytülmâl | beyt el mal · mâl-i beyt · beytmâl |  |
| “دار السعاده” nasıl okunur? | Dârüssaâde | Dârülsaâde · Dâr-ı saâde · Saâdetdâr |  |
| ال'den sonra gelen ش harfinde l okunur mu? | Hayır, ش ikizleşir | Evet, -ül okunur · Evet, ama kısa okunur · Hiçbir zaman ال gelmez |  |

## 2. Ders: Ünlüleri yazmak (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Başta a ve e | Türkçe kelimenin başındaki a sesi çoğunlukla medli elifle (آ), e sesi düz elifle (ا) yazılır: آت at, ات et. | آت at (at) · ات et (et) · آلتى altı (altı) · ال el (el) |  |
| İçte ve sonda | Kelime içindeki a çoğunlukla ا ile yazılır, e çoğunlukla yazılmaz: باش baş, بش beş. Sondaki a ve e ه ile yazılır: كيجه gece, قره kara. | باش baş (baş) · بش beş (beş) · كيجه gece (gece) · قره kara (kara) |  |
| o, ö, u, ü ve ı, i | o, ö, u, ü و ile; ı, i ى ile yazılır. Kelime başında bunların önüne elif gelir: اون on, ايكى iki. | يول yol (yol) · قيز kız (kız) · اون on (on) · ايكى iki (iki) |  |

## Sorular: Ünlüleri yazmak (10)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “at” nasıl yazılır? | آت | ات · عت · هت |  |
| “el” nasıl yazılır? | ال | آل · ايل · اول |  |
| “baş” nasıl yazılır? | باش | بش · بوش · بيش |  |
| “gece” nasıl yazılır? | كيجه | كجا · كيجا · كيجو |  |
| “yol” nasıl yazılır? | يول | يل · يال · ييل |  |
| “iki” nasıl yazılır? | ايكى | اكى · ايكه · اوكى |  |
| “on” nasıl yazılır? | اون | ون · آن · ان |  |
| “oda” nasıl yazılır? | اوطه | اوضه · اوتو · ودا |  |
| Türkçe kelimenin başındaki a sesi çoğunlukla nasıl yazılır? | آ | ا · ع · ه |  |
| Kelime sonundaki e sesi çoğunlukla hangi harfle yazılır? | ه | و · ى · ع |  |

## 2. Ders: Ünsüzleri yazmak: kalın ve ince (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Kalın kelimeler, kalın harfler | Ünlüleri kalın (a, ı, o, u) olan Türkçe kelimelerde k için ق ve ğ için غ hemen her zaman kullanılır. t için ط çoğunlukla kelime başında görülür (kelime içinde ت de yazılır: آلتى altı); s için çoğu zaman ص yazılır, ama س de görülür. | قيز kız (kız) · طاش taş (taş) · صو su (su) · طاغ dağ (dağ) |  |
| İnce kelimeler, ince harfler | Ünlüleri ince (e, i, ö, ü) olan Türkçe kelimelerde k, g ve ğ için ك, t için ت, s için س kullanılır. | كوز göz (göz) · كيجه gece (gece) · تپه tepe (tepe) · سن sen (sen) |  |
| Arapça ve Farsça kelimeler | Bu kural Türkçe kelimeler içindir. Arapça ve Farsça kelimeler kendi asıllarındaki harflerle yazılır: سلطان sultân kalın okunduğu halde س ile, كتاب kitâb ك ile yazılır. | سلطان sultân (sultan) · كتاب kitâb (kitap) |  |

## Sorular: Ünsüzleri yazmak: kalın ve ince (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “kız” nasıl yazılır? | قيز | كيز · غيز · خيز |  |
| “göz” nasıl yazılır? | كوز | قوز · غوز · خوز |  |
| “taş” nasıl yazılır? | طاش | ثاش · ظاش · ضاش |  |
| “su” nasıl yazılır? | صو | زو · ثو · شو |  |
| “sen” nasıl yazılır? | سن | صن · ثن · شن |  |
| “kara” nasıl yazılır? | قره | كره · غره · خره |  |
| “dağ” nasıl yazılır? | طاغ | طاك · طاق · ظاغ |  |
| Kalın ünlülü Türkçe kelimelerde k sesi hangi harfle yazılır? | ق | ك · گ · ڭ |  |
| İnce ünlülü Türkçe kelimelerde k ve g sesi çoğunlukla hangi harfle yazılır? | ك | ق · غ · خ |  |

## 2. Ders: Ekleri yazmak (6)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Ekler değişmez yazılır | Türkçede ekler ünlü uyumuyla değişir (-lar/-ler). Osmanlıcada ise çoğu ek her zaman aynı harflerle yazılır; okurken uyumu sen yaparsın. | كتابلر kitâblar (kitaplar) · اولر evler (evler) · قيزلر kızlar (kızlar) |  |
| Bulunma ve ayrılma | -da/-de eki ده, -dan/-den eki دن ile yazılır. | اوده evde (evde) · مكتبده mektebde (okulda) · اودن evden (evden) · شهردن şehirden (şehirden) |  |
| Yönelme ve belirtme | Ünsüzle biten kelimede yönelme eki (-a/-e) ه, belirtme eki (-ı/-i) ى ile yazılır. | مكتبه mektebe (okula) · اوه eve (eve) · كتابى kitâbı (kitabı) · اوى evi (evi) |  |
| Mastar: -mak / -mek | Kalın ünlülü fiillerde -mak eki مق, ince ünlülü fiillerde -mek eki مك ile yazılır. | يازمق yazmak (yazmak) · آلمق almak (almak) · كلمك gelmek (gelmek) · بيلمك bilmek (bilmek) |  |
| Şimdiki zaman: -yor | -yor eki يور ile yazılır. | كليور geliyor (geliyor) · يازييور yazıyor (yazıyor) · اوقويور okuyor (okuyor) |  |
| Geçmiş zaman: -dı / -di | -dı/-di eki دى ile yazılır; kişi ekleri onun arkasına gelir: كلدم geldim. | كلدى geldi (geldi) · يازدى yazdı (yazdı) · آلدى aldı (aldı) · كلدم geldim (geldim) |  |

## Sorular: Ekleri yazmak (9)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “evler” nasıl yazılır? | اولر | اولار · اولير · اولور |  |
| “evde” nasıl yazılır? | اوده | اودا · اودى · اودو |  |
| “evden” nasıl yazılır? | اودن | اوده · اودان · اوتن |  |
| “evi” nasıl yazılır? | اوى | اوه · اودن · اولر |  |
| “yazmak” nasıl yazılır? | يازمق | يازمك · يازماق · يازمه |  |
| “gelmek” nasıl yazılır? | كلمك | كلمق · كلماك · كلمه |  |
| “geldi” nasıl yazılır? | كلدى | كلده · كلدو · كلدن |  |
| “geliyor” nasıl yazılır? | كليور | كلور · كليار · كلير |  |
| Çoğul eki -lar/-ler nasıl yazılır? | لر | لار · لير · لور |  |

## 2. Ders: Arapça ve Farsça kelimeleri yazmak (3)
Anlatım adımları:

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Aslı gibi yazılır | Arapça kelimeler Arapçadaki yazılışlarıyla kullanılır. Kısa ünlüler yazılmaz, uzun ünlüler yazılır: â için ا, î için ى, û için و. | كتاب kitâb (kitap) · قلم kalem (kalem) · تاريخ târih (tarih) · قانون kânûn (kanun) |  |
| Aynı sese birden çok harf | Arapça kelimelerde aynı sesi birkaç harf gösterebilir: s için س ص ث, z için ز ذ ض ظ, t için ت ط, h için ح ه خ. Hangisinin yazılacağı kelimenin aslından gelir; bu yüzden kelimeyi yazılışıyla birlikte öğrenirsin. | سلطان sultân (sultan) · صباح sabâh (sabah) · زمان zamân (zaman) · حريت hürriyet (özgürlük) |  |
| Sonu -e ya da -et | Arapçadaki kelime sonu (te-i merbûta) Osmanlıcada iki türlü yazılır: e okunanlar ه, et/at okunanlar ت ile. | مدرسه medrese (medrese) · كلمه kelime (kelime) · دولت devlet (devlet) · حكومت hükûmet (hükûmet) |  |

## Sorular: Arapça ve Farsça kelimeleri yazmak (10)
İlk seçenek doğru cevaptır. Lütfen özellikle bakın: yanlış diye verilen seçeneklerden biri dönemde de geçerli bir yazılış ya da okunuş olabilir mi?

| Soru | Doğru | Yanlış seçenekler | ✓ / ✗ / not |
|---|---|---|---|
| “kitâb” nasıl yazılır? | كتاب | كيتاب · قتاب · كتابه |  |
| “sultân” nasıl yazılır? | سلطان | صلطان · سلتان · ثلطان |  |
| “medrese” nasıl yazılır? | مدرسه | مدرست · مدرصه · مدرثه |  |
| “devlet” nasıl yazılır? | دولت | دوله · دولط · ذولت |  |
| “hürriyet” nasıl yazılır? | حريت | هريت · خريت · حريط |  |
| “târih” nasıl yazılır? | تاريخ | طاريخ · تاريح · تارخ |  |
| “kânûn” nasıl yazılır? | قانون | قنون · قانن · غانون |  |
| “zamân” nasıl yazılır? | زمان | ظمان · ذمان · زامن |  |
| “sabâh” nasıl yazılır? | صباح | سباح · صباه · ثباح |  |
| Arapça kelimelerde uzun û sesi hangi harfle yazılır? | و | ا · ى · ه |  |

## 2. Ders: Rika yazısı (3)
Yazı türü dersi (rika); sorular kelime havuzundan koddan üretilir.

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Osmanlı’da yazı türleri | Osmanlı’da tek bir yazı yoktu. Kitap ve gazeteler matbu nesih harfleriyle basılırdı; bu uygulamada öğrendiğin harfler bunlardır. Gündelik el yazısı rika, padişah fermanları divanî, cami ve kitap başlıkları sülüs, şiir ve kitabeler talik, süslemeler kûfî ile yazılırdı. Bu bölümde rika, talik ve kûfî yazıyla okuyacaksın. |  |  |
| Rika nedir? | Rika, Osmanlı’nın gündelik el yazısıdır: mektuplar, dilekçeler, resmî yazışmalar, defterler ve ders notları çoğunlukla rika ile yazılırdı. Kısa, yuvarlak ve hızlı yazılır; harfler nesihtekinden daha küçük ve sıkıdır. | مكتوب mektûb (mektup) · افندى efendi (efendi) · سلام selâm (selam) |  |
| Rikayı okurken | El yazısı rikada س ve ش çoğu zaman dişsiz, düz bir çizgi gibi yazılır; iki nokta kısa bir çizgiye, üç nokta küçük bir şapkaya dönüşebilir. Harflerin gövdesi aynı kalır, ama ayrıntılar azalır; bu yüzden kelimeyi tanıyarak okumak burada daha da önemlidir. | درس ders (ders) · كتاب kitâb (kitap) · بيوك büyük (büyük) |  |

## 2. Ders: Talik yazısı (2)
Yazı türü dersi (talik); sorular kelime havuzundan koddan üretilir.

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Talik nedir? | Talik (nestalik), İran’da gelişmiş, zarif ve eğik bir yazıdır. Osmanlı’da divan şiirlerinde, kitap kapaklarında, kitabelerde ve mezar taşlarında görülür. | كل gül (gül) · دوست dost (dost) · شعر şiir (şiir) |  |
| Talikî okurken | Talikte kelimeler düz bir satıra oturmaz: kelimenin ilk harfi yukarıda başlar, harfler sağdan sola doğru aşağı iner ve son harf satıra oturur. Harfler birbirinin üstüne binebilir. Sağ üstten başla, aşağı doğru izle. (Buradaki örnekler bugün Urducada kullanılan nestalik biçimiyle gösterilir.) | عشق aşk (aşk) · حيات hayât (hayat) · پادشاه pâdişâh (padişah) |  |

## 2. Ders: Kûfî yazısı (2)
Yazı türü dersi (kufi); sorular kelime havuzundan koddan üretilir.

| Adım | Anlatım | Örnekler | ✓ / ✗ / not |
|---|---|---|---|
| Kûfî nedir? | Kûfî, en eski Arap yazı türlerinden biridir: köşeli ve düz çizgilidir. Osmanlı döneminde gündelik yazıda kullanılmaz; cami ve çeşme kitabelerinde, çinilerde ve süslemelerde görülür. | الله Allah (Allah) · علم ilim (ilim) · وطن vatan (vatan) |  |
| Kûfîyi okurken | Kûfîde yuvarlak harfler köşeli olur: ن, ى ve و kısa dikdörtgenlere benzer. Gövdeler birbirine çok benzediği için noktalara dikkat et; eski kûfî yazılarda nokta hiç konmazdı, buradaki örnekler noktalıdır. | سلطان sultân (sultan) · قلم kalem (kalem) · مسجد mescid (mescit) |  |

## 3. Okuma kelimeleri (209)
209 kelime. Talimde “Nasıl okunur?” sorularında kullanılır; yanlış okunuş seçenekleri koddan, yazılışla çelişen tek harf değişikliğiyle üretilir (b/t/n/y, c/ç/h, d/z/r, s/ş, f/k/l, m/n, v/f; و ünlüsü → a/e/ı/i; k↔g, ı↔i, a↔e, o/ö/u/ü değiştirilmez).

| Yazılış | Okunuş | Anlam | Köken | ✓ / ✗ / not |
|---|---|---|---|---|
| بو | bu | bu | Türkçe |  |
| بن | ben | ben | Türkçe |  |
| سن | sen | sen | Türkçe |  |
| بر | bir | bir | Türkçe |  |
| او | ev | ev | Türkçe |  |
| صو | su | su | Türkçe |  |
| نه | ne | ne | Türkçe |  |
| وار | var | var | Türkçe |  |
| يوق | yok | yok | Türkçe |  |
| و | ve | ve | Arapça |  |
| كتاب | kitâb | kitap | Arapça |  |
| آت | at | at | Türkçe |  |
| ال | el | el | Türkçe |  |
| باش | baş | baş | Türkçe |  |
| كوز | göz | göz | Türkçe |  |
| قيز | kız | kız | Türkçe |  |
| بابا | baba | baba | Türkçe |  |
| آنا | ana | anne | Türkçe |  |
| چوجق | çocuk | çocuk | Türkçe |  |
| آدم | âdem | adam, insan | Arapça |  |
| بز | biz | biz | Türkçe |  |
| سز | siz | siz | Türkçe |  |
| كيم | kim | kim | Türkçe |  |
| شو | şu | şu | Türkçe |  |
| چوق | çok | çok | Türkçe |  |
| آز | az | az | Türkçe |  |
| ايكى | iki | iki | Türkçe |  |
| اوچ | üç | üç | Türkçe |  |
| دورت | dört | dört | Türkçe |  |
| بش | beş | beş | Türkçe |  |
| آلتى | altı | altı | Türkçe |  |
| يدى | yedi | yedi | Türkçe |  |
| سكز | sekiz | sekiz | Türkçe |  |
| طقوز | dokuz | dokuz | Türkçe |  |
| اون | on | on | Türkçe |  |
| يوز | yüz | yüz (sayı) | Türkçe |  |
| كون | gün | gün | Türkçe |  |
| كيجه | gece | gece | Türkçe |  |
| يول | yol | yol | Türkçe |  |
| طاش | taş | taş | Türkçe |  |
| طاغ | dağ | dağ | Türkçe |  |
| قوش | kuş | kuş | Türkçe |  |
| آغاج | ağaç | ağaç | Türkçe |  |
| چيچك | çiçek | çiçek | Türkçe |  |
| دڭز | deñiz | deniz | Türkçe |  |
| كونش | güneş | güneş | Türkçe |  |
| آى | ay | ay | Türkçe |  |
| يلدز | yıldız | yıldız | Türkçe |  |
| كوك | gök | gök | Türkçe |  |
| ير | yer | yer | Türkçe |  |
| قار | kar | kar | Türkçe |  |
| ياغمور | yağmur | yağmur | Türkçe |  |
| هوا | hava | hava | Arapça |  |
| آتش | ateş | ateş | Farsça |  |
| طوپراق | toprak | toprak | Türkçe |  |
| روزكار | rûzgâr | rüzgâr | Farsça |  |
| ايله | ile | ile | Türkçe |  |
| ايچون | içün | için | Türkçe |  |
| كبى | gibi | gibi | Türkçe |  |
| دها | daha | daha | Türkçe |  |
| هر | her | her | Farsça |  |
| هيچ | hiç | hiç | Farsça |  |
| پك | pek | pek, çok | Türkçe |  |
| اوت | evet | evet | Türkçe |  |
| خير | hayır | hayır | Arapça |  |
| اما | ammâ | ama | Arapça |  |
| فقط | fakat | fakat | Arapça |  |
| لكن | lâkin | ama, fakat | Arapça |  |
| چونكه | çünki | çünkü | Farsça |  |
| اكر | eğer | eğer | Farsça |  |
| قادين | kadın | kadın | Türkçe |  |
| قرنداش | karındaş | kardeş | Türkçe |  |
| اوغل | oğul | oğul | Türkçe |  |
| دوست | dost | dost, arkadaş | Farsça |  |
| دشمن | düşman | düşman | Farsça |  |
| افندى | efendi | efendi, bay | diğer |  |
| بك | bey | bey | Türkçe |  |
| پاشا | paşa | paşa | Türkçe |  |
| سلطان | sultân | sultan | Arapça |  |
| پادشاه | pâdişâh | padişah | Farsça |  |
| وزير | vezîr | vezir, bakan | Arapça |  |
| عسكر | asker | asker | Arapça |  |
| معلم | muallim | öğretmen | Arapça |  |
| طلبه | talebe | öğrenci | Arapça |  |
| طبيب | tabîb | doktor, hekim | Arapça |  |
| شاعر | şâir | şair | Arapça |  |
| عالم | âlim | bilgin, âlim | Arapça |  |
| خلق | halk | halk | Arapça |  |
| انسان | insân | insan | Arapça |  |
| خانه | hâne | ev, hane | Farsça |  |
| اوطه | oda | oda | Türkçe |  |
| پنجره | pencere | pencere | Farsça |  |
| قپو | kapu | kapı | Türkçe |  |
| ماصه | masa | masa | diğer |  |
| قلم | kalem | kalem | Arapça |  |
| دفتر | defter | defter | Arapça |  |
| مكتوب | mektûb | mektup | Arapça |  |
| غزته | gazete | gazete | diğer |  |
| پاره | para | para | Farsça |  |
| چارشو | çarşu | çarşı | Farsça |  |
| دكان | dükkân | dükkân | Arapça |  |
| اكمك | ekmek | ekmek | Türkçe |  |
| سود | süt | süt | Türkçe |  |
| ات | et | et | Türkçe |  |
| چاى | çay | çay | Farsça |  |
| قهوه | kahve | kahve | Arapça |  |
| شكر | şeker | şeker | Farsça |  |
| الما | elma | elma | Türkçe |  |
| يمك | yemek | yemek | Türkçe |  |
| آقشام | akşam | akşam | Türkçe |  |
| صباح | sabâh | sabah | Arapça |  |
| بوكون | bugün | bugün | Türkçe |  |
| يارين | yarın | yarın | Türkçe |  |
| دون | dün | dün | Türkçe |  |
| هفته | hafta | hafta | Farsça |  |
| ييل | yıl | yıl | Türkçe |  |
| سنه | sene | yıl | Arapça |  |
| زمان | zamân | zaman | Arapça |  |
| ساعت | sâat | saat | Arapça |  |
| دقيقه | dakîka | dakika | Arapça |  |
| وقت | vakit | vakit, zaman | Arapça |  |
| آق | ak | ak, beyaz | Türkçe |  |
| قره | kara | kara, siyah | Türkçe |  |
| قيرمزى | kırmızı | kırmızı | Türkçe |  |
| صارى | sarı | sarı | Türkçe |  |
| يشيل | yeşil | yeşil | Türkçe |  |
| ماوى | mâvî | mavi | Arapça |  |
| سياه | siyâh | siyah | Farsça |  |
| بياض | beyâz | beyaz | Arapça |  |
| كوزل | güzel | güzel | Türkçe |  |
| بيوك | büyük | büyük | Türkçe |  |
| كوچك | küçük | küçük | Türkçe |  |
| يڭى | yeñi | yeni | Türkçe |  |
| اسكى | eski | eski | Türkçe |  |
| صيجاق | sıcak | sıcak | Türkçe |  |
| صوغوق | soğuk | soğuk | Türkçe |  |
| خسته | hasta | hasta | Farsça |  |
| لازم | lâzım | gerekli | Arapça |  |
| آلتون | altun | altın | Türkçe |  |
| كموش | gümüş | gümüş | Türkçe |  |
| دمير | demir | demir | Türkçe |  |
| كلمك | gelmek | gelmek | Türkçe |  |
| كيتمك | gitmek | gitmek | Türkçe |  |
| يازمق | yazmak | yazmak | Türkçe |  |
| اوقومق | okumak | okumak | Türkçe |  |
| بيلمك | bilmek | bilmek | Türkçe |  |
| كورمك | görmek | görmek | Türkçe |  |
| ويرمك | vermek | vermek | Türkçe |  |
| آلمق | almak | almak | Türkçe |  |
| اولمق | olmak | olmak | Türkçe |  |
| ديمك | demek | demek | Türkçe |  |
| سومك | sevmek | sevmek | Türkçe |  |
| باقمق | bakmak | bakmak | Türkçe |  |
| چيقمق | çıkmak | çıkmak | Türkçe |  |
| كيرمك | girmek | girmek | Türkçe |  |
| ياپمق | yapmak | yapmak | Türkçe |  |
| ايشتمك | işitmek | işitmek, duymak | Türkçe |  |
| دولت | devlet | devlet | Arapça |  |
| ملت | millet | millet | Arapça |  |
| وطن | vatan | vatan | Arapça |  |
| حريت | hürriyet | özgürlük | Arapça |  |
| عدالت | adâlet | adalet | Arapça |  |
| حكومت | hükûmet | hükûmet | Arapça |  |
| قانون | kânûn | kanun, yasa | Arapça |  |
| مجلس | meclis | meclis | Arapça |  |
| مملكت | memleket | memleket, ülke | Arapça |  |
| شهر | şehir | şehir | Farsça |  |
| كوى | köy | köy | Türkçe |  |
| جامع | câmi | cami | Arapça |  |
| مسجد | mescid | mescit | Arapça |  |
| مكتب | mekteb | okul | Arapça |  |
| مدرسه | medrese | medrese | Arapça |  |
| درس | ders | ders | Arapça |  |
| علم | ilim | ilim, bilim | Arapça |  |
| تاريخ | târih | tarih | Arapça |  |
| لسان | lisân | dil | Arapça |  |
| لغت | lügat | kelime; sözlük | Arapça |  |
| كلمه | kelime | kelime | Arapça |  |
| حرف | harf | harf | Arapça |  |
| جمله | cümle | cümle | Arapça |  |
| حيات | hayât | hayat | Arapça |  |
| دنيا | dünyâ | dünya | Arapça |  |
| روح | rûh | ruh | Arapça |  |
| عقل | akıl | akıl | Arapça |  |
| فكر | fikir | fikir, düşünce | Arapça |  |
| قلب | kalb | kalp | Arapça |  |
| صنعت | san'at | sanat | Arapça |  |
| ادبيات | edebiyât | edebiyat | Arapça |  |
| شعر | şiir | şiir | Arapça |  |
| اثر | eser | eser | Arapça |  |
| سلام | selâm | selam | Arapça |  |
| مرحبا | merhabâ | merhaba | Arapça |  |
| تشكر | teşekkür | teşekkür | Arapça |  |
| بايرام | bayram | bayram | Türkçe |  |
| نماز | namâz | namaz | Farsça |  |
| اوروج | oruç | oruç | Türkçe |  |
| ترك | Türk | Türk | Türkçe |  |
| عثمانلى | Osmanlı | Osmanlı | Türkçe |  |
| استانبول | İstanbul | İstanbul | diğer |  |
| مژده | müjde | müjde, iyi haber | Farsça |  |
| بيچاره | bîçâre | çaresiz, zavallı | Farsça |  |
| مال | mal | mal | Arapça |  |
| بال | bal | bal | Türkçe |  |
| يل | yel | yel, rüzgâr | Türkçe |  |
| اى | ey | ey (seslenme) | Farsça |  |
| يا | yâ | ya, veya | Farsça |  |
| اوزون | uzun | uzun | Türkçe |  |
| كيشى | kişi | kişi | Türkçe |  |
| باشلامق | başlamak | başlamak | Türkçe |  |

## 4. Yazım talimi: koddan üretilen yanlış yazılışlar (16)
16 Arapça/Farsça kelime. Yanlış seçenekler aynı sesi veren başka harfle yazılır (s: س ص ث, z: ز ذ ض ظ, t: ت ط, h: ح ه خ, k: ك ق). Bunlardan biri dönemde geçerli bir yazılışsa lütfen işaretleyin.

| Doğru yazılış | Okunuş | Uygulamanın yanlış saydığı yazılışlar | ✓ / ✗ / not |
|---|---|---|---|
| روزكار | rûzgâr | روذكار · روضكار · روظكار · روزقار |  |
| دوست | dost | دوصت · دوثت · دوسط |  |
| سلطان | sultân | صلطان · ثلطان · سلتان |  |
| وزير | vezîr | وذير · وضير · وظير |  |
| عسكر | asker | عصكر · عثكر · عسقر |  |
| صباح | sabâh | سباح · ثباح · صباخ |  |
| زمان | zamân | ذمان · ضمان · ظمان |  |
| ساعت | sâat | صاعت · ثاعت · ساعط |  |
| بياض | beyâz | بياز · بياذ · بياظ |  |
| خسته | hasta | حسته · خصته · خثته · خسطه |  |
| لازم | lâzım | لاذم · لاضم · لاظم |  |
| حريت | hürriyet | هريت · خريت · حريط |  |
| حكومت | hükûmet | هكومت · خكومت · حقومت · حكومط |  |
| حيات | hayât | هيات · خيات · حياط |  |
| صنعت | san'at | سنعت · ثنعت · صنعط |  |
| نماز | namâz | نماذ · نماض · نماظ |  |

## 5. Cümleler (99)
99 kısa cümle. Okunuş kelime kelime yazılışa karşılık gelir.

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| بو نه؟ | Bu ne? | Bu ne? |  |
| بو او. | Bu ev. | Bu ev. |  |
| بو يول. | Bu yol. | Bu yol. |  |
| آنا و بابا. | Ana ve baba. | Anne ve baba. |  |
| بابا و بن. | Baba ve ben. | Baba ve ben. |  |
| بو بر اودر. | Bu bir evdir. | Bu bir evdir. |  |
| بر يول وار. | Bir yol var. | Bir yol var. |  |
| اوده بابا وار. | Evde baba var. | Evde baba var. |  |
| بو يول اوزوندر. | Bu yol uzundur. | Bu yol uzundur. |  |
| دون بابا اوده ايدى. | Dün baba evde idi. | Dün baba evdeydi. |  |
| بو بر كتابدر. | Bu bir kitâbdır. | Bu bir kitaptır. |  |
| قيز كتاب اوقويور. | Kız kitâb okuyor. | Kız kitap okuyor. |  |
| بو قلم بنمدر. | Bu kalem benimdir. | Bu kalem benimdir. |  |
| اسكى بر كتاب. | Eski bir kitâb. | Eski bir kitap. |  |
| بش قلم وار. | Beş kalem var. | Beş kalem var. |  |
| مكتب بيوكدر. | Mekteb büyükdür. | Okul büyüktür. |  |
| درس باشلادى. | Ders başladı. | Ders başladı. |  |
| بوكون هوا كوزل. | Bugün hava güzel. | Bugün hava güzel. |  |
| اوده ايكى كيشى وار. | Evde iki kişi var. | Evde iki kişi var. |  |
| چوق كوزل. | Çok güzel. | Çok güzel. |  |
| كيجه اولدى. | Gece oldu. | Gece oldu. |  |
| چوجقلر مكتبه كيدييور. | Çocuklar mektebe gidiyor. | Çocuklar okula gidiyor. |  |
| آنا چاى ايچييور. | Ana çay içiyor. | Anne çay içiyor. |  |
| حيات كوزلدر. | Hayât güzeldir. | Hayat güzeldir. |  |
| پاره يوق. | Para yok. | Para yok. |  |
| دڭز ماويدر. | Deñiz mâvîdir. | Deniz mavidir. |  |
| يڭى بر كتاب آلدم. | Yeñi bir kitâb aldım. | Yeni bir kitap aldım. |  |
| سڭا بر مكتوب وار. | Saña bir mektûb var. | Sana bir mektup var. |  |
| صو ايچ. | Su iç. | Su iç. |  |
| صباح اولدى. | Sabâh oldu. | Sabah oldu. |  |
| طاش اوزرنده بر قوش وار. | Taş üzerinde bir kuş var. | Taşın üzerinde bir kuş var. |  |
| عسكرلر كلدى. | Askerler geldi. | Askerler geldi. |  |
| آغاج بيوكدر. | Ağaç büyükdür. | Ağaç büyüktür. |  |
| اى بابا! | Ey baba! | Ey baba! |  |
| اى آنا! | Ey ana! | Ey anne! |  |
| بو بال. | Bu bal. | Bu bal. |  |
| بو الما. | Bu elma. | Bu elma. |  |
| آلتى الما. | Altı elma. | Altı elma. |  |
| اون الما. | On elma. | On elma. |  |
| بابا ايله آنا. | Baba ile ana. | Baba ile anne. |  |
| بال و الما. | Bal ve elma. | Bal ve elma. |  |
| بو آلتون. | Bu altun. | Bu altın. |  |
| نه ماوى! | Ne mâvî! | Ne kadar mavi! |  |
| بو بر المادر. | Bu bir elmadır. | Bu bir elmadır. |  |
| بو بالدر. | Bu baldır. | Bu baldır. |  |
| اوده آنا وار. | Evde ana var. | Evde anne var. |  |
| بزده بر الما وار. | Bizde bir elma var. | Bizde bir elma var. |  |
| آنا الما ويردى. | Ana elma verdi. | Anne elma verdi. |  |
| يدى الما وار. | Yedi elma var. | Yedi elma var. |  |
| يارين بايرام. | Yarın bayram. | Yarın bayram. |  |
| دون بايرام ايدى. | Dün bayram idi. | Dün bayramdı. |  |
| بو يول اوزون. | Bu yol uzun. | Bu yol uzun. |  |
| اوده بال وار. | Evde bal var. | Evde bal var. |  |
| بن بر قيزم. | Ben bir kızım. | Ben bir kızım. |  |
| كتاب اسكيدر. | Kitâb eskidir. | Kitap eskidir. |  |
| قلم يوق. | Kalem yok. | Kalem yok. |  |
| بش قيز وار. | Beş kız var. | Beş kız var. |  |
| قيز كولدى. | Kız güldü. | Kız güldü. |  |
| بابا كلدى. | Baba geldi. | Baba geldi. |  |
| آنا كلمدى. | Ana gelmedi. | Anne gelmedi. |  |
| كيم كلدى؟ | Kim geldi? | Kim geldi? |  |
| بز مكتبه كيدرز. | Biz mektebe gideriz. | Biz okula gideriz. |  |
| بوكون درس يوق. | Bugün ders yok. | Bugün ders yok. |  |
| كونش كوزلدر. | Güneş güzeldir. | Güneş güzeldir. |  |
| سكز كيشى كلدى. | Sekiz kişi geldi. | Sekiz kişi geldi. |  |
| بابام كتاب اوقويور. | Babam kitâb okuyor. | Babam kitap okuyor. |  |
| چاى ايچدم. | Çay içdim. | Çay içtim. |  |
| چوجق كولدى. | Çocuk güldü. | Çocuk güldü. |  |
| بابام خسته. | Babam hasta. | Babam hasta. |  |
| اوچ چوجق وار. | Üç çocuk var. | Üç çocuk var. |  |
| چيچكلر چوق كوزل. | Çiçekler çok güzel. | Çiçekler çok güzel. |  |
| چارشويه كيتدك. | Çarşuya gitdik. | Çarşıya gittik. |  |
| كيجه چوق اوزون. | Gece çok uzun. | Gece çok uzun. |  |
| چوجق سود ايچدى. | Çocuk süd içdi. | Çocuk süt içti. |  |
| سڭا بر مژده وار. | Saña bir müjde var. | Sana bir müjde var. |  |
| پنجره آچيق. | Pencere açık. | Pencere açık. |  |
| قپويى آچ. | Kapuyı aç. | Kapıyı aç. |  |
| بڭا بر كتاب ويردى. | Baña bir kitâb verdi. | Bana bir kitap verdi. |  |
| دڭزه باقدق. | Deñize bakdık. | Denize baktık. |  |
| پاشا كلدى. | Paşa geldi. | Paşa geldi. |  |
| بو يڭى بر كتابدر. | Bu yeñi bir kitâbdır. | Bu yeni bir kitaptır. |  |
| پك كوزل. | Pek güzel. | Çok güzel. |  |
| صو صيجاق. | Su sıcak. | Su sıcak. |  |
| صباح اركن قالقدم. | Sabâh erken kalkdım. | Sabah erken kalktım. |  |
| صارى بر قوش. | Sarı bir kuş. | Sarı bir kuş. |  |
| طاشلر بيوك. | Taşlar büyük. | Taşlar büyük. |  |
| اوطه بيوكدر. | Oda büyükdür. | Oda büyüktür. |  |
| قاضى كلدى. | Kâdı geldi. | Kadı geldi. |  |
| صو ايچمك ايسترم. | Su içmek isterim. | Su içmek isterim. |  |
| طوپراق ياش. | Toprak yaş. | Toprak ıslak. |  |
| معلم كلدى. | Muallim geldi. | Öğretmen geldi. |  |
| طاغلر يوكسك. | Dağlar yüksek. | Dağlar yüksek. |  |
| ياغمور ياغيور. | Yağmur yağıyor. | Yağmur yağıyor. |  |
| آغاج يشيل. | Ağaç yeşil. | Ağaç yeşil. |  |
| صو صوغوقدر. | Su soğukdur. | Su soğuktur. |  |
| بو اثر كوزلدر. | Bu eser güzeldir. | Bu eser güzeldir. |  |
| طلبه درسه باشلادى. | Talebe derse başladı. | Öğrenciler derse başladı. |  |
| ساعت اوچدر. | Sâat üçdür. | Saat üçtür. |  |
| اوغلان صو ايچدى. | Oğlan su içdi. | Oğlan su içti. |  |

## 6. Okuma metni: Mektep (5)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| بو بر مكتبدر. | Bu bir mektebdir. | Bu bir okuldur. |  |
| مكتبده چوق طلبه وار. | Mektebde çok talebe var. | Okulda çok öğrenci var. |  |
| معلم درس ويرييور. | Muallim ders veriyor. | Öğretmen ders veriyor. |  |
| طلبه كتاب اوقويور. | Talebe kitâb okuyor. | Öğrenciler kitap okuyor. |  |
| درس كوزلدر. | Ders güzeldir. | Ders güzeldir. |  |

## 6. Okuma metni: Bizim ev (5)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| بزم او بيوكدر. | Bizim ev büyükdür. | Bizim ev büyüktür. |  |
| اوده بابا، آنا و ايكى چوجق وار. | Evde baba, ana ve iki çocuk var. | Evde baba, anne ve iki çocuk var. |  |
| قيز مكتبه كيدييور. | Kız mektebe gidiyor. | Kız okula gidiyor. |  |
| اوغلان صو ايچييور. | Oğlan su içiyor. | Oğlan su içiyor. |  |
| آقشام يمك يرز. | Akşam yemek yeriz. | Akşam yemek yeriz. |  |

## 6. Okuma metni: Çarşıda (4)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| بن چارشويه كيتدم. | Ben çarşuya gitdim. | Ben çarşıya gittim. |  |
| اكمك و الما آلدم. | Ekmek ve elma aldım. | Ekmek ve elma aldım. |  |
| پاره ويردم. | Para verdim. | Para verdim. |  |
| صوڭره اوه دوندم. | Soñra eve döndüm. | Sonra eve döndüm. |  |

## 6. Okuma metni: Kış (5)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| قيش كلدى. | Kış geldi. | Kış geldi. |  |
| هوا صوغوقدر. | Hava soğukdur. | Hava soğuktur. |  |
| طاغلره قار ياغدى. | Dağlara kar yağdı. | Dağlara kar yağdı. |  |
| چوجقلر چوق سويندى. | Çocuklar çok sevindi. | Çocuklar çok sevindi. |  |
| بز اوده چاى ايچدك. | Biz evde çay içdik. | Biz evde çay içtik. |  |

## 6. Okuma metni: İstanbul (4)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| استانبول بيوك بر شهردر. | İstanbul büyük bir şehirdir. | İstanbul büyük bir şehirdir. |  |
| شهرده چوق جامع وار. | Şehirde çok câmi var. | Şehirde çok cami var. |  |
| دڭز چوق كوزلدر. | Deñiz çok güzeldir. | Deniz çok güzeldir. |  |
| قوشلر دڭز اوستنده اوچويور. | Kuşlar deñiz üstünde uçuyor. | Kuşlar denizin üstünde uçuyor. |  |

## 6. Okuma metni: Bir mektup (4)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| عزيز دوستم، | Azîz dostum, | Sevgili dostum, |  |
| مكتوبڭزى آلدم. | Mektûbuñuzu aldım. | Mektubunuzu aldım. |  |
| چوق ممنون اولدم. | Çok memnûn oldum. | Çok sevindim. |  |
| سلام و دعا ايله. | Selâm ve duâ ile. | Selam ve dua ile. |  |

## 6. Okuma metni: Atasözleri (3)

| Osmanlıca | Okunuş | Bugünkü Türkçe | ✓ / ✗ / not |
|---|---|---|---|
| طاملايه طاملايه كول اولور. | Damlaya damlaya göl olur. | Küçük birikimler zamanla büyür. |  |
| آغاج ياشكن اكيلير. | Ağaç yaşken eğilir. | İnsan küçükken eğitilir. |  |
| صاقلا صامانى كلير زمانى. | Sakla samanı gelir zamanı. | Gereksiz görünen şey bir gün işe yarar. |  |

## 7. Sözlük (1929)
1929 kelime (yazılış, okunuş, bugünkü anlam). Yapay zekâ taslağı ve otomatik denetimden geçti; en çok hoca gözüne ihtiyaç duyan bölüm budur.

| Yazılış | Okunuş | Anlam | ✓ / ✗ / not |
|---|---|---|---|
| احوال | ahvâl | hâller, durumlar |  |
| افكار | efkâr | fikirler |  |
| اخبار | ahbâr | haberler |  |
| اسباب | esbâb | sebepler |  |
| علما | ulemâ | âlimler |  |
| شعرا | şuarâ | şairler |  |
| وزرا | vüzerâ | vezirler |  |
| كتب | kütüb | kitaplar |  |
| علوم | ulûm | ilimler |  |
| مكاتب | mekâtib | mektepler, okullar |  |
| مدارس | medâris | medreseler |  |
| مساجد | mesâcid | mescitler |  |
| حيوانات | hayvânât | hayvanlar |  |
| معلومات | ma'lûmât | bilgiler |  |
| نباتات | nebâtât | bitkiler |  |
| مأمورين | me'mûrîn | memurlar |  |
| ياران | yârân | dostlar |  |
| نامرد | nâmerd | mert olmayan, alçak |  |
| ناحق | nâhak | haksız |  |
| كتبخانه | kütübhâne | kütüphane |  |
| قهوه خانه | kahvehâne | kahvehane |  |
| بيرقدار | bayrakdâr | bayraktar |  |
| گلستان | gülistân | gül bahçesi |  |
| مسئله | mes'ele | mesele, sorun |  |
| مؤلف | müellif | yazar |  |
| تأثير | te'sîr | etki |  |
| ملى | millî | ulusal |  |
| مدنيت | medeniyet | uygarlık |  |
| تاريخى | târihî | tarihî |  |
| باب عالى | Bâb-ı Âlî | sadrazamlık makamı |  |
| قانون اساسى | Kânûn-ı Esâsî | anayasa |  |
| شيخ الاسلام | şeyhülislâm | şeyhülislam |  |
| دار الفنون | Dârülfünûn | üniversite |  |
| بيت المال | beytülmâl | devlet hazinesi |  |
| اشبو | işbu | bu |  |
| مذكور | mezkûr | adı geçen, anılan |  |
| لطفا | lütfen | lütfen |  |
| حالا | hâlâ | hâlâ, şimdi |  |
| همان | hemen | hemen |  |
| ذاتا | zâten | zaten |  |
| مثلا | meselâ | örneğin |  |
| تقريبا | takrîben | yaklaşık |  |
| اولا | evvelâ | önce, ilk olarak |  |
| اول | evvel | önce, önceki |  |
| آخر | âhir | son |  |
| دائما | dâimâ | her zaman |  |
| ابدا | ebedâ | asla |  |
| عائله | âile | aile |  |
| والده | vâlide | anne |  |
| پدر | peder | baba |  |
| اولاد | evlâd | çocuklar, evlat |  |
| همشيره | hemşîre | kız kardeş |  |
| برادر | birâder | erkek kardeş |  |
| معلمه | muallime | kadın öğretmen |  |
| تلميذ | tilmîz | öğrenci |  |
| شاگرد | şâkird | çırak, öğrenci |  |
| استاد | üstâd | usta, hoca |  |
| كتابت | kitâbet | yazı yazma, kâtiplik |  |
| قرائت | kırâat | okuma |  |
| املا | imlâ | yazım |  |
| الفبا | elifbâ | alfabe |  |
| خط | hat | yazı, yazı sanatı |  |
| حروف | hurûf | harfler |  |
| نسخه | nüsha | kopya, nüsha |  |
| رساله | risâle | küçük kitap |  |
| جريده | cerîde | gazete |  |
| مجموعه | mecmûa | dergi |  |
| حكايه | hikâye | hikâye |  |
| مسافر | misâfir | misafir; yolcu |  |
| سياحت | seyâhat | gezi, yolculuk |  |
| سفر | sefer | yolculuk, sefer |  |
| شمندوفر | şimendifer | tren |  |
| واپور | vapur | vapur |  |
| تلغراف | telgraf | telgraf |  |
| پوسته | posta | posta |  |
| اسكله | iskele | iskele |  |
| ليمان | limân | liman |  |
| دريا | deryâ | deniz |  |
| بحر | bahr | deniz |  |
| جزيره | cezîre | ada |  |
| صحرا | sahrâ | çöl, kır |  |
| باغچه | bahçe | bahçe |  |
| اورمان | orman | orman |  |
| چشمه | çeşme | çeşme |  |
| كوپرى | köprü | köprü |  |
| سوقاق | sokak | sokak |  |
| قصبه | kasaba | kasaba |  |
| ولايت | vilâyet | il |  |
| مأمور | me'mûr | memur |  |
| والى | vâlî | vali |  |
| قاضى | kâdî | kadı, yargıç |  |
| محكمه | mahkeme | mahkeme |  |
| تجارت | ticâret | ticaret |  |
| تاجر | tâcir | tüccar |  |
| زراعت | zirâat | tarım |  |
| فقير | fakîr | yoksul |  |
| زنگين | zengin | zengin |  |
| حكيم | hakîm | bilge |  |
| هنر | hüner | hüner, beceri |  |
| معرفت | ma'rifet | bilgi, hüner |  |
| عرفان | irfân | kültür, bilgi |  |
| فضيلت | fazîlet | erdem |  |
| صداقت | sadâkat | bağlılık |  |
| محبت | muhabbet | sevgi |  |
| سرور | sürûr | sevinç |  |
| شفقت | şefkat | şefkat |  |
| مرحمت | merhamet | merhamet |  |
| غيرت | gayret | çaba |  |
| آفرين | âferin | aferin |  |
| تحصيل | tahsîl | öğrenim |  |
| امتحان | imtihân | sınav |  |
| شهادتنامه | şehâdetnâme | diploma |  |
| مكافات | mükâfât | ödül |  |
| جزا | cezâ | ceza |  |
| وظيفه | vazîfe | görev |  |
| خدمت | hizmet | hizmet |  |
| بهار | bahâr | ilkbahar |  |
| ياز | yaz | yaz |  |
| قيش | kış | kış |  |
| آب | âb | su |  |
| نان | nân | ekmek |  |
| گل | gül | gül |  |
| بلبل | bülbül | bülbül |  |
| شمس | şems | güneş |  |
| قمر | kamer | ay |  |
| كوكب | kevkeb | yıldız |  |
| سما | semâ | gök |  |
| ارض | arz | yer, yeryüzü |  |
| عالم | âlem | dünya, evren |  |
| بنا | binâ | yapı |  |
| سراى | sarây | saray |  |
| قلعه | kal'a | kale |  |
| انسانيت | insâniyet | insanlık |  |
| عسكرى | askerî | askerî |  |
| ضابط | zâbit | subay |  |
| دونانمه | donanma | donanma |  |
| حرب | harb | savaş |  |
| صلح | sulh | barış |  |
| ظفر | zafer | zafer |  |
| مغلوب | mağlûb | yenik |  |
| غالب | gâlib | üstün, yenen |  |
| جواب | cevâb | cevap |  |
| سؤال | su'âl | soru |  |
| خبر | haber | haber |  |
| فرمان | fermân | padişah buyruğu |  |
| حقيقت | hakîkat | gerçek |  |
| صحيح | sahîh | doğru, gerçek |  |
| غلط | galat | yanlış |  |
| يڭليش | yañlış | yanlış |  |
| افندم | efendim | efendim |  |
| بيورڭ | buyuruñ | buyurun |  |
| لطف | lütuf | iyilik |  |
| رجا | ricâ | rica |  |
| معذرت | ma'zeret | özür |  |
| خوش | hoş | hoş |  |
| صفا | safâ | keyif, huzur |  |
| آياق | ayak | ayak |  |
| قول | kol | kol |  |
| بورون | burun | burun |  |
| آغز | ağız | ağız |  |
| ديش | diş | diş |  |
| ديل | dil | dil (organ) |  |
| قولاق | kulak | kulak |  |
| ساچ | saç | saç |  |
| پارماق | parmak | parmak |  |
| طرناق | tırnak | tırnak |  |
| آرقه | arka | arka, sırt |  |
| قارين | karın | karın |  |
| يورك | yürek | yürek |  |
| باجاق | bacak | bacak |  |
| ديز | diz | diz |  |
| اوموز | omuz | omuz |  |
| بويون | boyun | boyun |  |
| كوكس | göğüs | göğüs |  |
| قان | kan | kan |  |
| كميك | kemik | kemik |  |
| درى | deri | deri |  |
| ياناق | yanak | yanak |  |
| قاش | kaş | kaş |  |
| كيرپيك | kirpik | kirpik |  |
| بل | bel | bel |  |
| طابان | taban | taban |  |
| دده | dede | dede |  |
| ننه | nine | büyükanne |  |
| تيزه | teyze | teyze |  |
| دايى | dayı | dayı |  |
| كلين | gelin | gelin |  |
| آتا | ata | ata, baba |  |
| اوغلان | oğlan | oğlan, erkek çocuk |  |
| اركك | erkek | erkek |  |
| قومشو | komşu | komşu |  |
| آرقداش | arkadaş | arkadaş |  |
| يكن | yeğen | yeğen |  |
| قوجه | koca | koca, eş |  |
| چوبان | çoban | çoban |  |
| دوشك | döşek | döşek, yatak |  |
| يورغان | yorgan | yorgan |  |
| ياصدق | yastık | yastık |  |
| قاشق | kaşık | kaşık |  |
| چاتال | çatal | çatal |  |
| بچاق | bıçak | bıçak |  |
| طاوه | tava | tava |  |
| قازان | kazan | kazan |  |
| بارداق | bardak | bardak |  |
| طوز | tuz | tuz |  |
| اوجاق | ocak | ocak |  |
| بشيك | beşik | beşik |  |
| ايپ | ip | ip |  |
| ايكنه | iğne | iğne |  |
| كوملك | gömlek | gömlek |  |
| چيزمه | çizme | çizme |  |
| طوپ | top | top |  |
| چانطه | çanta | çanta |  |
| يومورطه | yumurta | yumurta |  |
| يوغورت | yoğurt | yoğurt |  |
| آيران | ayran | ayran |  |
| ياغ | yağ | yağ |  |
| آرپه | arpa | arpa |  |
| بغداى | buğday | buğday |  |
| قاوون | kavun | kavun |  |
| قارپوز | karpuz | karpuz |  |
| اوزوم | üzüm | üzüm |  |
| آرمود | armut | armut |  |
| اريك | erik | erik |  |
| صوغان | soğan | soğan |  |
| قورو | kuru | kuru |  |
| طاتلى | tatlı | tatlı |  |
| آجى | acı | acı |  |
| آچ | aç | aç |  |
| طوق | tok | tok |  |
| طاوق | tavuk | tavuk |  |
| خوروز | horoz | horoz |  |
| اينك | inek | inek |  |
| اوكوز | öküz | öküz |  |
| قويون | koyun | koyun |  |
| كچى | keçi | keçi |  |
| كوپك | köpek | köpek |  |
| كدى | kedi | kedi |  |
| آيى | ayı | ayı |  |
| قورد | kurt | kurt |  |
| تيلكى | tilki | tilki |  |
| آرسلان | arslan | aslan |  |
| ييلان | yılan | yılan |  |
| بالق | balık | balık |  |
| قارنجه | karınca | karınca |  |
| آرى | arı | arı |  |
| كلبك | kelebek | kelebek |  |
| قارغه | karga | karga |  |
| قارتال | kartal | kartal |  |
| كوكرجين | güvercin | güvercin |  |
| طاوشان | tavşan | tavşan |  |
| صيچان | sıçan | sıçan, fare |  |
| اشك | eşek | eşek |  |
| دوه | deve | deve |  |
| قاطر | katır | katır |  |
| قوزى | kuzu | kuzu |  |
| بوزاغى | buzağı | buzağı |  |
| قويروق | kuyruk | kuyruk |  |
| بوينوز | boynuz | boynuz |  |
| كييك | geyik | geyik |  |
| ياپراق | yaprak | yaprak |  |
| طال | dal | dal |  |
| چاير | çayır | çayır |  |
| چام | çam | çam |  |
| قاواق | kavak | kavak |  |
| طوت | dut | dut |  |
| انجير | incir | incir |  |
| قاباق | kabak | kabak |  |
| ديكن | diken | diken |  |
| ايرماق | ırmak | ırmak, nehir |  |
| كول | göl | göl |  |
| قوم | kum | kum |  |
| چامور | çamur | çamur |  |
| بولوط | bulut | bulut |  |
| طولو | dolu | dolu |  |
| بوز | buz | buz |  |
| شيمشك | şimşek | şimşek |  |
| ييلدرم | yıldırım | yıldırım |  |
| آطه | ada | ada |  |
| ايشيق | ışık | ışık |  |
| قراڭلق | karañlık | karanlık |  |
| كولكه | gölge | gölge |  |
| ايكندى | ikindi | ikindi |  |
| ياتسو | yatsı | yatsı |  |
| كوندز | gündüz | gündüz |  |
| آل | al | al, kırmızı |  |
| يكرمى | yirmi | yirmi |  |
| اوتوز | otuz | otuz |  |
| قرق | kırk | kırk |  |
| اللى | elli | elli |  |
| آلتمش | altmış | altmış |  |
| يتمش | yetmiş | yetmiş |  |
| سكسان | seksen | seksen |  |
| طوقسان | doksan | doksan |  |
| بيڭ | biñ | bin |  |
| برنجى | birinci | birinci |  |
| ايكنجى | ikinci | ikinci |  |
| اوچنجى | üçüncü | üçüncü |  |
| دردنجى | dördüncü | dördüncü |  |
| بشنجى | beşinci | beşinci |  |
| آلتنجى | altıncı | altıncı |  |
| يدنجى | yedinci | yedinci |  |
| سكزنجى | sekizinci | sekizinci |  |
| طقوزنجى | dokuzuncu | dokuzuncu |  |
| اوننجى | onuncu | onuncu |  |
| يارم | yarım | yarım |  |
| شمدى | şimdi | şimdi |  |
| صوڭره | soñra | sonra |  |
| اوڭجه | öñce | önce |  |
| كچن | geçen | geçen |  |
| آرتق | artık | artık |  |
| تيز | tez | tez, çabuk |  |
| كچ | geç | geç |  |
| اركن | erken | erken |  |
| چابوق | çabuk | çabuk |  |
| ياواش | yavaş | yavaş |  |
| آنجق | ancak | ancak |  |
| ينه | yine | yine |  |
| هپ | hep | hep |  |
| بتون | bütün | bütün |  |
| قدر | kadar | kadar |  |
| طوغرى | doğru | doğru |  |
| كوره | göre | göre |  |
| قارشو | karşu | karşı |  |
| آلت | alt | alt |  |
| اوست | üst | üst |  |
| ايچ | iç | iç |  |
| طيش | dış | dış |  |
| يان | yan | yan |  |
| اوڭ | öñ | ön |  |
| اورته | orta | orta |  |
| ياقين | yakın | yakın |  |
| اوزاق | uzak | uzak |  |
| صاغ | sağ | sağ |  |
| صول | sol | sol |  |
| يوقارى | yukarı | yukarı |  |
| آشاغى | aşağı | aşağı |  |
| ايلرى | ileri | ileri |  |
| كرى | geri | geri |  |
| اوزره | üzere | üzere |  |
| صوڭ | soñ | son |  |
| باشقه | başka | başka |  |
| طولايى | dolayı | dolayı |  |
| اونلر | onlar | onlar |  |
| بنم | benim | benim |  |
| سنڭ | seniñ | senin |  |
| بزم | bizim | bizim |  |
| كندى | kendi | kendi |  |
| كيمسه | kimse | kimse |  |
| برى | biri | biri |  |
| نره | nere | nere |  |
| ناصل | nasıl | nasıl |  |
| نيچون | niçün | niçin |  |
| قاچ | kaç | kaç |  |
| هانكى | hangi | hangi |  |
| ايشته | işte | işte |  |
| بويله | böyle | böyle |  |
| شويله | şöyle | şöyle |  |
| اويله | öyle | öyle |  |
| بوراده | burada | burada |  |
| اوراده | orada | orada |  |
| دخى | dahi | dahi, de |  |
| يالڭز | yalñız | yalnız |  |
| اڭ | eñ | en |  |
| اوفاق | ufak | ufak |  |
| ايرى | iri | iri |  |
| قيصه | kısa | kısa |  |
| اينجه | ince | ince |  |
| قالين | kalın | kalın |  |
| آغير | ağır | ağır |  |
| طار | dar | dar |  |
| درين | derin | derin |  |
| يوكسك | yüksek | yüksek |  |
| آلچاق | alçak | alçak |  |
| بوش | boş | boş |  |
| ياش | yaş | yaş |  |
| كنج | genç | genç |  |
| ايو | iyi | iyi |  |
| كوتو | kötü | kötü |  |
| چركين | çirkin | çirkin |  |
| كيرلى | kirli | kirli |  |
| آچيق | açık | açık |  |
| قپالى | kapalı | kapalı |  |
| دوز | düz | düz |  |
| اكرى | eğri | eğri |  |
| سرت | sert | sert |  |
| يوموشاق | yumuşak | yumuşak |  |
| چالشقان | çalışkan | çalışkan |  |
| اوصلو | uslu | uslu |  |
| كور | kör | kör |  |
| صاغر | sağır | sağır |  |
| دلى | deli | deli |  |
| عقللى | akıllı | akıllı |  |
| يورغون | yorgun | yorgun |  |
| يوقسول | yoksul | yoksul |  |
| كولمك | gülmek | gülmek |  |
| آغلامق | ağlamak | ağlamak |  |
| اويومق | uyumak | uyumak |  |
| اويانمق | uyanmak | uyanmak |  |
| ييقامق | yıkamak | yıkamak |  |
| ايچمك | içmek | içmek |  |
| قوشمق | koşmak | koşmak |  |
| يورومك | yürümek | yürümek |  |
| اوتورمق | oturmak | oturmak |  |
| قالقمق | kalkmak | kalkmak |  |
| ياتمق | yatmak | yatmak |  |
| طورمق | durmak | durmak |  |
| قالمق | kalmak | kalmak |  |
| دوشمك | düşmek | düşmek |  |
| دوشونمك | düşünmek | düşünmek |  |
| آڭلامق | añlamak | anlamak |  |
| صورمق | sormak | sormak |  |
| سويلمك | söylemek | söylemek |  |
| قونوشمق | konuşmak | konuşmak |  |
| چالشمق | çalışmak | çalışmak |  |
| اوكرنمك | öğrenmek | öğrenmek |  |
| اوكرتمك | öğretmek | öğretmek |  |
| صاتمق | satmak | satmak |  |
| آچمق | açmak | açmak |  |
| قپامق | kapamak | kapamak |  |
| بيتمك | bitmek | bitmek |  |
| اوينامق | oynamak | oynamak |  |
| كتورمك | getirmek | getirmek |  |
| كوتورمك | götürmek | götürmek |  |
| طوتمق | tutmak | tutmak |  |
| بولمق | bulmak | bulmak |  |
| آرامق | aramak | aramak |  |
| صانمق | sanmak | sanmak |  |
| ايستمك | istemek | istemek |  |
| چكمك | çekmek | çekmek |  |
| آتمق | atmak | atmak |  |
| ياقمق | yakmak | yakmak |  |
| يانمق | yanmak | yanmak |  |
| كسمك | kesmek | kesmek |  |
| دوكمك | dökmek | dökmek |  |
| طاشيمق | taşımak | taşımak |  |
| قورقمق | korkmak | korkmak |  |
| صاقلامق | saklamak | saklamak |  |
| بكلمك | beklemek | beklemek |  |
| ديڭلمك | diñlemek | dinlemek |  |
| اوچمق | uçmak | uçmak |  |
| يوزمك | yüzmek | yüzmek |  |
| طوغمق | doğmak | doğmak |  |
| اولمك | ölmek | ölmek |  |
| ياشامق | yaşamak | yaşamak |  |
| كيمك | giymek | giymek |  |
| يتيشمك | yetişmek | yetişmek |  |
| دونمك | dönmek | dönmek |  |
| كچمك | geçmek | geçmek |  |
| اينمك | inmek | inmek |  |
| بينمك | binmek | binmek |  |
| صايمق | saymak | saymak |  |
| كوسترمك | göstermek | göstermek |  |
| چاغيرمق | çağırmak | çağırmak |  |
| ايتمك | etmek | etmek |  |
| قازمق | kazmak | kazmak |  |
| كوندرمك | göndermek | göndermek |  |
| اونوتمق | unutmak | unutmak |  |
| سوينمك | sevinmek | sevinmek |  |
| قيزمق | kızmak | kızmak |  |
| يورولمق | yorulmak | yorulmak |  |
| چالمق | çalmak | çalmak |  |
| ياغمق | yağmak | yağmak |  |
| اسمك | esmek | esmek |  |
| اريمك | erimek | erimek |  |
| قيرمق | kırmak | kırmak |  |
| ديكمك | dikmek | dikmek |  |
| پيشيرمك | pişirmek | pişirmek |  |
| طولمق | dolmak | dolmak |  |
| قورمق | kurmak | kurmak |  |
| باغلامق | bağlamak | bağlamak |  |
| چوزمك | çözmek | çözmek |  |
| آتلامق | atlamak | atlamak |  |
| قوقلامق | koklamak | koklamak |  |
| طاتمق | tatmak | tatmak |  |
| بسلمك | beslemek | beslemek |  |
| سوپورمك | süpürmek | süpürmek |  |
| سيلمك | silmek | silmek |  |
| ياردم | yardım | yardım |  |
| ايش | iş | iş |  |
| آد | ad | ad, isim |  |
| سوز | söz | söz |  |
| سس | ses | ses |  |
| اودون | odun | odun |  |
| كومور | kömür | kömür |  |
| باقر | bakır | bakır |  |
| قورشون | kurşun | kurşun |  |
| دكرمن | değirmen | değirmen |  |
| قويو | kuyu | kuyu |  |
| اكين | ekin | ekin |  |
| طارله | tarla | tarla |  |
| باغ | bağ | bağ |  |
| عربه | araba | araba |  |
| كمى | gemi | gemi |  |
| قايق | kayık | kayık |  |
| اويونجاق | oyuncak | oyuncak |  |
| اويون | oyun | oyun |  |
| اداره | idâre | yönetim |  |
| نظارت | nezâret | bakanlık; gözetim |  |
| ناظر | nâzır | bakan |  |
| مأموريت | me'mûriyet | memurluk, görev |  |
| رئيس | reîs | başkan |  |
| وكيل | vekîl | vekil, temsilci |  |
| وكالت | vekâlet | vekillik |  |
| سفير | sefîr | elçi |  |
| سفارت | sefâret | elçilik |  |
| قضا | kazâ | ilçe |  |
| ناحيه | nâhiye | bucak |  |
| متصرف | mutasarrıf | sancak yöneticisi |  |
| قائمقام | kaymakam | kaymakam |  |
| بلديه | belediye | belediye |  |
| انتخاب | intihâb | seçim |  |
| مبعوث | meb'ûs | milletvekili |  |
| اعيان | a'yân | ileri gelenler; Âyan Meclisi |  |
| تبعه | tebaa | uyruk, vatandaşlar |  |
| اهالى | ahâlî | halk, yöre halkı |  |
| نفوس | nüfûs | nüfus |  |
| نظامنامه | nizâmnâme | yönetmelik |  |
| نظام | nizâm | düzen |  |
| انتظام | intizâm | düzenlilik |  |
| امر | emr | buyruk |  |
| اوامر | evâmir | buyruklar |  |
| حكم | hüküm | hüküm, karar |  |
| احكام | ahkâm | hükümler |  |
| محاكمه | muhâkeme | yargılama |  |
| حاكم | hâkim | yargıç; yönetici |  |
| دعوا | da'vâ | dava |  |
| مدعى | müddeî | davacı |  |
| شاهد | şâhid | tanık |  |
| شهادت | şehâdet | tanıklık |  |
| جنايت | cinâyet | ağır suç |  |
| جرم | cürm | suç |  |
| مجرم | mücrim | suçlu |  |
| حبس | habs | hapis |  |
| محبوس | mahbûs | tutuklu |  |
| ضابطه | zâbıta | kolluk, polis |  |
| امنيت | emniyet | güvenlik |  |
| امين | emîn | güvenilir; emin |  |
| محاربه | muhârebe | savaş |  |
| معاهده | muâhede | antlaşma |  |
| اتفاق | ittifâk | birlik, anlaşma |  |
| اتحاد | ittihâd | birleşme, birlik |  |
| استقلال | istiklâl | bağımsızlık |  |
| مساوات | müsâvât | eşitlik |  |
| حقوق | hukûk | haklar; hukuk |  |
| حق | hak | hak; doğru |  |
| رسمى | resmî | resmî |  |
| رسم | resm | resim; tören |  |
| معامله | muâmele | işlem; davranış |  |
| مراجعت | mürâcaat | başvuru |  |
| عريضه | arîza | dilekçe |  |
| مضبطه | mazbata | tutanak |  |
| تذكره | tezkere | belge, pusula |  |
| امضا | imzâ | imza |  |
| سند | sened | belge, senet |  |
| مصرف | masraf | harcama |  |
| مصارف | masârif | giderler |  |
| واردات | vâridât | gelirler |  |
| خزينه | hazîne | hazine |  |
| ماليه | mâliye | maliye |  |
| اقتصاد | iktisâd | ekonomi; tutumluluk |  |
| صنايع | sanâyi' | sanayi; sanatlar |  |
| محصول | mahsûl | ürün |  |
| محصولات | mahsûlât | ürünler |  |
| فائده | fâide | yarar |  |
| ضرر | zarar | zarar |  |
| منفعت | menfaat | çıkar, yarar |  |
| ثروت | servet | zenginlik |  |
| قيمت | kıymet | değer |  |
| مبلغ | meblağ | tutar |  |
| حساب | hesâb | hesap |  |
| عدد | aded | sayı, adet |  |
| رقم | rakam | rakam |  |
| اجرت | ücret | ücret |  |
| معاش | maâş | aylık, maaş |  |
| شركت | şirket | ortaklık, şirket |  |
| مشترى | müşterî | alıcı, müşteri |  |
| اشيا | eşyâ | eşyalar, şeyler |  |
| موجود | mevcûd | var olan |  |
| تعليم | ta'lîm | öğretim |  |
| تدريس | tedrîs | ders verme |  |
| تربيه | terbiye | eğitim, yetiştirme |  |
| متعلم | müteallim | öğrenen |  |
| طالب | tâlib | isteyen; öğrenci |  |
| مدير | müdîr | müdür |  |
| معارف | maârif | eğitim işleri |  |
| دار المعلمين | Dârülmuallimîn | öğretmen okulu |  |
| رشديه | rüşdiye | ortaokul |  |
| اعدادى | i'dâdî | lise |  |
| ابتدائى | ibtidâî | ilk; ilkokul |  |
| سلطانى | sultânî | sultana ait; lise |  |
| صنف | sınıf | sınıf |  |
| فن | fen | bilim dalı, fen |  |
| فنون | fünûn | fenler, bilimler |  |
| حكمت | hikmet | bilgelik |  |
| فلسفه | felsefe | felsefe |  |
| طبيعت | tabîat | doğa; huy |  |
| كيميا | kimyâ | kimya |  |
| رياضيات | riyâziyyât | matematik |  |
| هندسه | hendese | geometri |  |
| جغرافيا | coğrafyâ | coğrafya |  |
| صرف | sarf | harcama; biçim bilgisi |  |
| نحو | nahiv | söz dizimi |  |
| قاعده | kâide | kural |  |
| قواعد | kavâid | kurallar; dil bilgisi |  |
| مسائل | mesâil | meseleler |  |
| تحقيق | tahkîk | araştırma |  |
| تدقيق | tedkîk | inceleme |  |
| مطالعه | mütâlaa | okuma, inceleme |  |
| ملاحظه | mülâhaza | düşünce, not |  |
| مشاهده | müşâhede | gözlem |  |
| تجربه | tecrübe | deneyim, deney |  |
| ذكا | zekâ | zekâ |  |
| ذهن | zihin | zihin |  |
| فهم | fehm | anlayış |  |
| ادراك | idrâk | kavrayış |  |
| معنا | ma'nâ | anlam |  |
| مقصد | maksad | amaç |  |
| مقصود | maksûd | amaçlanan |  |
| مراد | murâd | istek |  |
| موضوع | mevzû' | konu |  |
| مقاله | makâle | makale |  |
| كاتب | kâtib | yazıcı, kâtip |  |
| محرر | muharrir | yazar |  |
| تأليف | te'lîf | eser yazma |  |
| ترجمه | tercüme | çeviri |  |
| مترجم | mütercim | çevirmen |  |
| مطبعه | matbaa | basımevi |  |
| طبع | tab' | basım |  |
| مطبوع | matbû' | basılmış |  |
| مطبوعات | matbûât | basın, yayınlar |  |
| نشر | neşr | yayma, yayım |  |
| ناشر | nâşir | yayımcı |  |
| صحيفه | sahîfe | sayfa |  |
| سطر | satır | satır |  |
| عبارت | ibâret | ifade, söz |  |
| لفظ | lafz | söz, kelime |  |
| كلام | kelâm | söz |  |
| خطبه | hutbe | hutbe |  |
| نطق | nutk | söylev, konuşma |  |
| خطاب | hitâb | sesleniş |  |
| ادب | edeb | terbiye, görgü |  |
| اديب | edîb | edebiyatçı |  |
| نثر | nesir | düzyazı |  |
| قصيده | kasîde | kaside, uzun övgü şiiri |  |
| غزل | gazel | gazel |  |
| مثل | mesel | atasözü; örnek |  |
| آثار | âsâr | eserler; izler |  |
| ترقى | terakkî | ilerleme |  |
| تمدن | temeddün | uygarlaşma |  |
| اصلاح | ıslâh | düzeltme |  |
| اصلاحات | ıslâhât | reformlar |  |
| تنظيمات | Tanzîmât | düzenlemeler; Tanzimat |  |
| مشروطيت | meşrûtiyet | meşrutiyet |  |
| الله | Allah | Allah |  |
| دين | dîn | din |  |
| ايمان | îmân | inanç |  |
| اسلام | İslâm | İslâm |  |
| مسلم | müslim | Müslüman |  |
| عبادت | ibâdet | ibadet |  |
| دعا | duâ | dua |  |
| زكات | zekât | zekât |  |
| قرآن | Kur'ân | Kur'an |  |
| نبى | nebî | peygamber |  |
| رسول | resûl | elçi; peygamber |  |
| جنت | cennet | cennet |  |
| ثواب | sevâb | sevap |  |
| رحمت | rahmet | acıma; yağmur |  |
| بركت | bereket | bolluk |  |
| صبر | sabır | sabır |  |
| توكل | tevekkül | Allah'a güvenme |  |
| تقدير | takdîr | takdir, beğenme |  |
| وقف | vakıf | vakıf |  |
| اوقاف | evkâf | vakıflar |  |
| اخلاق | ahlâk | ahlak |  |
| عدل | adl | adalet |  |
| ظلم | zulüm | zulüm |  |
| ظالم | zâlim | zalim |  |
| مظلوم | mazlûm | haksızlığa uğrayan |  |
| امانت | emânet | emanet |  |
| خيانت | hıyânet | hainlik |  |
| ناموس | nâmûs | namus, onur |  |
| شرف | şeref | onur |  |
| عزت | izzet | saygınlık |  |
| حرمت | hürmet | saygı |  |
| احترام | ihtirâm | saygı |  |
| حيا | hayâ | utanma duygusu |  |
| تواضع | tevâzu' | alçakgönüllülük |  |
| غرور | gurûr | kendini beğenme |  |
| حسد | hased | kıskançlık |  |
| كذب | kizb | yalan |  |
| صدق | sıdk | doğruluk |  |
| خطا | hatâ | yanlış, hata |  |
| صواب | savâb | doğru |  |
| شر | şer | kötülük |  |
| جمال | cemâl | güzellik |  |
| كمال | kemâl | olgunluk |  |
| نقصان | noksân | eksiklik |  |
| لزوم | lüzûm | gereklilik |  |
| واجب | vâcib | gerekli |  |
| ممكن | mümkin | olabilir |  |
| محال | muhâl | olanaksız |  |
| مشكل | müşkil | zor |  |
| سهل | sehl | kolay |  |
| قوت | kuvvet | güç |  |
| قدرت | kudret | güç, yetenek |  |
| ضعيف | za'îf | zayıf |  |
| ضعف | za'f | zayıflık |  |
| عاجز | âciz | güçsüz |  |
| اختيار | ihtiyâr | seçme; yaşlı |  |
| اراده | irâde | istek, irade |  |
| همت | himmet | çaba, yardım |  |
| سعى | sa'y | çalışma, çaba |  |
| جهد | cehd | çaba |  |
| عمل | amel | iş, eylem |  |
| فعل | fiil | iş; eylem |  |
| حركت | hareket | hareket |  |
| سكون | sükûn | durgunluk |  |
| راحت | râhat | rahat |  |
| زحمت | zahmet | sıkıntı, zahmet |  |
| مشقت | meşakkat | güçlük |  |
| سعادت | saâdet | mutluluk |  |
| فرح | ferah | sevinç |  |
| حزن | hüzün | hüzün |  |
| غم | gam | tasa |  |
| كدر | keder | keder |  |
| الم | elem | acı |  |
| خوف | havf | korku |  |
| امل | emel | istek, umut |  |
| عشق | aşk | aşk |  |
| شوق | şevk | istek, coşku |  |
| حسرت | hasret | özlem |  |
| تعجب | taaccüb | şaşma |  |
| حيرت | hayret | şaşkınlık |  |
| غضب | gazab | öfke |  |
| تأسف | teessüf | üzülme |  |
| ممنون | memnûn | hoşnut |  |
| ممنونيت | memnûniyet | hoşnutluk |  |
| مسرور | mesrûr | sevinçli |  |
| محزون | mahzûn | üzgün |  |
| مأيوس | me'yûs | umutsuz |  |
| يأس | ye's | umutsuzluk |  |
| خلاص | halâs | kurtuluş |  |
| نجات | necât | kurtuluş |  |
| سلامت | selâmet | esenlik |  |
| عافيت | âfiyet | sağlık, esenlik |  |
| صحت | sıhhat | sağlık |  |
| مرض | maraz | hastalık |  |
| مريض | marîz | hasta |  |
| علت | illet | hastalık; neden |  |
| علاج | ilâc | ilaç, çare |  |
| دوا | devâ | ilaç |  |
| جراح | cerrâh | cerrah |  |
| شفا | şifâ | iyileşme |  |
| اجزاخانه | eczâhâne | eczane |  |
| معاينه | muâyene | muayene |  |
| وفات | vefât | ölüm |  |
| بدن | beden | beden |  |
| جسم | cism | cisim, beden |  |
| اعضا | a'zâ | organlar; üyeler |  |
| دماغ | dimâğ | beyin |  |
| نبض | nabız | nabız |  |
| مزاج | mizâc | mizaç, sağlık durumu |  |
| حرارت | harâret | sıcaklık; ateş |  |
| برودت | burûdet | soğukluk |  |
| رطوبت | rutûbet | nem |  |
| مجروح | mecrûh | yaralı |  |
| وبا | vebâ | salgın hastalık |  |
| طاعون | tâûn | veba |  |
| آفت | âfet | afet |  |
| زلزله | zelzele | deprem |  |
| حريق | harîk | yangın |  |
| سيل | sel | sel |  |
| قطعه | kıt'a | kıta; parça |  |
| اقليم | iklîm | iklim; bölge |  |
| ممالك | memâlik | ülkeler |  |
| بلاد | bilâd | ülkeler |  |
| بلده | belde | kent |  |
| قريه | karye | köy |  |
| قرا | kurâ | köyler |  |
| جبل | cebel | dağ |  |
| جبال | cibâl | dağlar |  |
| نهر | nehir | ırmak |  |
| انهار | enhâr | ırmaklar |  |
| ساحل | sâhil | kıyı |  |
| سواحل | sevâhil | kıyılar |  |
| جزائر | cezâir | adalar |  |
| خليج | halîc | körfez, haliç |  |
| وادى | vâdî | vadi |  |
| شمال | şimâl | kuzey |  |
| جنوب | cenûb | güney |  |
| شرق | şark | doğu |  |
| غرب | garb | batı |  |
| مشرق | maşrık | doğu |  |
| مغرب | mağrib | batı |  |
| قطب | kutb | kutup |  |
| مسافه | mesâfe | uzaklık |  |
| حدود | hudûd | sınırlar |  |
| منطقه | mıntaka | bölge |  |
| محل | mahal | yer |  |
| مكان | mekân | yer |  |
| طرف | taraf | yan, taraf |  |
| جهت | cihet | yön |  |
| اطراف | etrâf | çevre |  |
| كائنات | kâinât | evren |  |
| فلك | felek | gök; talih |  |
| جمعيت | cem'iyyet | dernek, topluluk |  |
| جماعت | cemâat | topluluk |  |
| اجتماع | ictimâ' | toplanma |  |
| اجتماعى | ictimâî | toplumsal |  |
| هيئت | hey'et | kurul; görünüş |  |
| اقربا | akrabâ | akrabalar |  |
| ذات | zât | kişi, zat |  |
| شخص | şahıs | kişi |  |
| اشخاص | eşhâs | kişiler |  |
| فرد | ferd | birey |  |
| افراد | efrâd | bireyler |  |
| نفر | nefer | kişi; er |  |
| رجال | ricâl | devlet adamları |  |
| طفل | tıfl | çocuk |  |
| اطفال | etfâl | çocuklar |  |
| شيخ | şeyh | şeyh; yaşlı |  |
| جاهل | câhil | bilgisiz |  |
| جهالت | cehâlet | bilgisizlik |  |
| فقر | fakr | yoksulluk |  |
| فقرا | fukarâ | yoksullar |  |
| اغنيا | agniyâ | zenginler |  |
| مسكين | miskîn | zavallı |  |
| يتيم | yetîm | öksüz |  |
| ايتام | eytâm | öksüzler |  |
| عموم | umûm | bütün, herkes |  |
| عمومى | umûmî | genel |  |
| خصوص | husûs | konu, husus |  |
| خصوصى | husûsî | özel |  |
| قوم | kavm | topluluk, kavim |  |
| اقوام | akvâm | kavimler |  |
| اهل | ehl | ehil; halk |  |
| غربت | gurbet | gurbet |  |
| هجرت | hicret | göç |  |
| مهاجر | muhâcir | göçmen |  |
| سياح | seyyâh | gezgin |  |
| ضيافت | ziyâfet | şölen |  |
| زيارت | ziyâret | ziyaret |  |
| صحبت | sohbet | sohbet |  |
| مكالمه | mükâleme | konuşma |  |
| عادت | âdet | alışkanlık, gelenek |  |
| عادات | âdât | gelenekler |  |
| آداب | âdâb | görgü kuralları |  |
| لباس | libâs | giysi |  |
| طعام | taâm | yemek |  |
| غذا | gıdâ | besin |  |
| منزل | menzil | konak, ev |  |
| مسكن | mesken | konut |  |
| طبقه | tabaka | kat, katman |  |
| مقام | makam | makam, yer |  |
| مرتبه | mertebe | derece |  |
| رتبه | rütbe | rütbe |  |
| منصب | mansıb | görev, mevki |  |
| عنوان | unvân | unvan; başlık |  |
| اسم | isim | ad |  |
| اسامى | esâmî | adlar |  |
| لقب | lakab | lakap |  |
| اقدام | ikdâm | çaba gösterme |  |
| اجرا | icrâ | yürütme |  |
| اعلان | i'lân | duyuru |  |
| اخطار | ihtâr | uyarı |  |
| انشا | inşâ | yapma; kompozisyon |  |
| ايجاد | îcâd | yaratma, icat |  |
| اختراع | ihtirâ' | icat |  |
| كشف | keşf | keşif |  |
| تأسيس | te'sîs | kurma |  |
| تشكيل | teşkîl | oluşturma |  |
| تشكيلات | teşkîlât | örgüt |  |
| تنظيم | tanzîm | düzenleme |  |
| ترتيب | tertîb | düzen, sıralama |  |
| تعيين | ta'yîn | atama; belirleme |  |
| تقرير | takrîr | anlatma; önerge |  |
| تحرير | tahrîr | yazma |  |
| تصديق | tasdîk | onaylama |  |
| تكذيب | tekzîb | yalanlama |  |
| تصحيح | tashîh | düzeltme |  |
| تكرار | tekrâr | yineleme |  |
| تفكر | tefekkür | düşünme |  |
| تخمين | tahmîn | tahmin |  |
| تقسيم | taksîm | bölme |  |
| تكميل | tekmîl | tamamlama |  |
| تأخير | te'hîr | erteleme |  |
| تعجيل | ta'cîl | acele ettirme |  |
| استعمال | isti'mâl | kullanma |  |
| استفاده | istifâde | yararlanma |  |
| استقبال | istikbâl | karşılama; gelecek |  |
| استراحت | istirâhat | dinlenme |  |
| استعداد | isti'dâd | yetenek |  |
| استخدام | istihdâm | işe alma |  |
| اعتبار | i'tibâr | saygınlık, itibar |  |
| اعتماد | i'timâd | güven |  |
| اعتقاد | i'tikâd | inanç |  |
| احتياج | ihtiyâc | gereksinim |  |
| احتياط | ihtiyât | tedbir; yedek |  |
| احتمال | ihtimâl | olasılık |  |
| اهتمام | ihtimâm | özen |  |
| اهميت | ehemmiyet | önem |  |
| انتشار | intişâr | yayılma |  |
| انقلاب | inkılâb | devrim, köklü değişim |  |
| انتقال | intikâl | geçme, taşınma |  |
| اجتناب | ictinâb | kaçınma |  |
| امتياز | imtiyâz | ayrıcalık |  |
| اتمام | itmâm | bitirme |  |
| اكمال | ikmâl | tamamlama |  |
| ارسال | irsâl | gönderme |  |
| امداد | imdâd | yardım |  |
| معاونت | muâvenet | yardım |  |
| مساعده | müsâade | izin |  |
| محافظه | muhâfaza | koruma |  |
| مدافعه | müdâfaa | savunma |  |
| مقاومت | mukâvemet | direnme |  |
| مسابقه | müsâbaka | yarışma |  |
| مذاكره | müzâkere | görüşme |  |
| مكاتبه | mükâtebe | yazışma |  |
| مخابره | muhâbere | haberleşme |  |
| مقابله | mukâbele | karşılık verme |  |
| مجازات | mücâzât | ceza |  |
| مباحثه | mübâhase | tartışma |  |
| مسافرت | müsâferet | yolculuk |  |
| مهارت | mehâret | beceri |  |
| ملاقات | mülâkât | görüşme, buluşma |  |
| عزيمت | azîmet | gitme; kararlılık |  |
| عودت | avdet | dönüş |  |
| وصول | vusûl | varma, ulaşma |  |
| حصول | husûl | meydana gelme |  |
| خروج | hurûc | çıkma |  |
| دخول | duhûl | girme |  |
| قبول | kabûl | kabul |  |
| طلب | taleb | istek |  |
| تبريك | tebrîk | kutlama |  |
| اطاعت | itâat | boyun eğme |  |
| فاعل | fâil | yapan |  |
| مفعول | mef'ûl | yapılan |  |
| آمر | âmir | buyuran, amir |  |
| محكوم | mahkûm | hüküm giymiş |  |
| معلوم | ma'lûm | bilinen |  |
| مجهول | meçhûl | bilinmeyen |  |
| مشهور | meşhûr | ünlü |  |
| معروف | ma'rûf | tanınmış |  |
| مقبول | makbûl | beğenilen |  |
| مسئول | mes'ûl | sorumlu |  |
| منتظر | muntazır | bekleyen |  |
| منتظم | muntazam | düzenli |  |
| مستقل | müstakil | bağımsız |  |
| مستقبل | müstakbel | gelecek |  |
| محترم | muhterem | saygıdeğer |  |
| مشغول | meşgûl | meşgul |  |
| مخصوص | mahsûs | özel, ayrılmış |  |
| مخلوق | mahlûk | yaratık |  |
| خالق | hâlık | yaratan |  |
| مالك | mâlik | sahip |  |
| ساكن | sâkin | oturan |  |
| حاضر | hâzır | hazır; şimdiki |  |
| غائب | gâib | orada olmayan, bulunmayan |  |
| مختلف | muhtelif | çeşitli |  |
| متعدد | müteaddid | birçok |  |
| مشترك | müşterek | ortak |  |
| متفق | müttefik | anlaşmış; bağlaşık |  |
| مختار | muhtâr | seçilmiş; muhtar |  |
| موفق | muvaffak | başarılı |  |
| موفقيت | muvaffakiyet | başarı |  |
| ماهر | mâhir | usta |  |
| عاقل | âkıl | akıllı |  |
| كامل | kâmil | olgun |  |
| ناقص | nâkıs | eksik |  |
| صادق | sâdık | doğru, sadık |  |
| كاذب | kâzib | yalancı |  |
| عادل | âdil | adaletli |  |
| سالم | sâlim | sağlam |  |
| مؤمن | mü'min | inanan |  |
| مطلوب | matlûb | istenen |  |
| نافع | nâfi' | yararlı |  |
| مضر | muzır | zararlı |  |
| مفيد | mufîd | faydalı |  |
| مهم | mühim | önemli |  |
| مختصر | muhtasar | kısa, özet |  |
| مفصل | mufassal | ayrıntılı |  |
| واضح | vâzıh | açık |  |
| ظاهر | zâhir | görünen |  |
| باطن | bâtın | iç, gizli |  |
| قديم | kadîm | eski |  |
| جديد | cedîd | yeni |  |
| كثير | kesîr | çok |  |
| قليل | kalîl | az |  |
| كبير | kebîr | büyük |  |
| صغير | sagîr | küçük |  |
| عظيم | azîm | büyük, ulu |  |
| شديد | şedîd | şiddetli |  |
| لطيف | latîf | hoş, ince |  |
| ظريف | zarîf | zarif |  |
| نظيف | nazîf | temiz |  |
| قوى | kavî | güçlü |  |
| عزيز | azîz | değerli, sevgili |  |
| شريف | şerîf | şerefli |  |
| كريم | kerîm | cömert |  |
| جميل | cemîl | güzel |  |
| طويل | tavîl | uzun |  |
| قصير | kasîr | kısa |  |
| بعيد | baîd | uzak |  |
| قريب | karîb | yakın |  |
| سريع | serî' | hızlı |  |
| خفيف | hafîf | hafif |  |
| ثقيل | sakîl | ağır |  |
| لذيذ | lezîz | lezzetli |  |
| اوقات | evkât | vakitler |  |
| ايام | eyyâm | günler |  |
| اشكال | eşkâl | şekiller |  |
| امور | umûr | işler |  |
| اخوان | ihvân | kardeşler |  |
| اصحاب | ashâb | sahipler; arkadaşlar |  |
| احباب | ahbâb | dostlar |  |
| اقسام | aksâm | kısımlar |  |
| امثال | emsâl | benzerler |  |
| اموال | emvâl | mallar |  |
| انواع | envâ' | türler |  |
| اعمال | a'mâl | işler |  |
| افعال | ef'âl | işler; fiiller |  |
| اقوال | akvâl | sözler |  |
| الفاظ | elfâz | sözcükler |  |
| معانى | meânî | anlamlar |  |
| امرا | ümerâ | komutanlar, beyler |  |
| عساكر | asâkir | askerler |  |
| اماكن | emâkin | yerler |  |
| مراتب | merâtib | dereceler |  |
| منافع | menâfi' | yararlar |  |
| مصالح | mesâlih | işler, çıkarlar |  |
| مقاصد | makâsıd | amaçlar |  |
| حوادث | havâdis | olaylar; haberler |  |
| وقايع | vekâyi' | olaylar |  |
| اشجار | eşcâr | ağaçlar |  |
| اثمار | esmâr | meyveler |  |
| طيور | tuyûr | kuşlar |  |
| اطبا | etıbbâ | hekimler |  |
| تجار | tüccâr | tüccarlar |  |
| عمله | amele | işçiler |  |
| ثانيه | sâniye | saniye |  |
| حال | hâl | durum |  |
| ماضى | mâzî | geçmiş |  |
| اوائل | evâil | başlar, ilk zamanlar |  |
| اواخر | evâhir | sonlar |  |
| عصر | asr | yüzyıl, çağ |  |
| قرن | karn | yüzyıl |  |
| حادثه | hâdise | olay |  |
| واقعه | vak'a | olay |  |
| سبب | sebeb | neden |  |
| نتيجه | netîce | sonuç |  |
| غايت | gâyet | son derece |  |
| نهايت | nihâyet | son; sonunda |  |
| ابتدا | ibtidâ | başlangıç |  |
| انتها | intihâ | son |  |
| اساس | esâs | temel |  |
| اصل | asl | kök, asıl |  |
| فرع | fer' | dal |  |
| بعض | ba'z | bazı |  |
| جميع | cemî' | bütün |  |
| نوع | nev' | tür |  |
| قسم | kısım | bölüm |  |
| شكل | şekil | biçim |  |
| صورت | sûret | biçim; kopya |  |
| طرز | tarz | biçim, tarz |  |
| اسلوب | üslûb | anlatım biçimi |  |
| طريق | tarîk | yol |  |
| واسطه | vâsıta | araç |  |
| وسيله | vesîle | araç, fırsat |  |
| آلت | âlet | alet |  |
| ادوات | edevât | araçlar |  |
| ماده | mâdde | madde |  |
| مواد | mevâdd | maddeler |  |
| شى | şey | şey |  |
| خيال | hayâl | hayal |  |
| منظره | manzara | görünüm |  |
| تماشا | temâşâ | seyir |  |
| لذت | lezzet | tat |  |
| نعمت | ni'met | nimet |  |
| قبر | kabir | mezar |  |
| محبوب | mahbûb | sevilen |  |
| حفظ | hıfz | koruma; ezberleme |  |
| آينه | âyine | ayna |  |
| شيشه | şîşe | şişe |  |
| چراغ | çerâğ | lamba, ışık |  |
| ميوه | meyve | meyve |  |
| سبزه | sebze | sebze, yeşillik |  |
| پنير | peynir | peynir |  |
| بادام | bâdem | badem |  |
| زردآلو | zerdâlû | kayısı |  |
| شفتالو | şeftâlû | şeftali |  |
| چادر | çadır | çadır |  |
| خرمن | harman | harman |  |
| دسته | deste | demet |  |
| تخته | tahta | tahta |  |
| چاره | çâre | çare |  |
| بيمار | bîmâr | hasta |  |
| بيمارخانه | bîmârhâne | hastane |  |
| درد | derd | dert, acı |  |
| دارو | dârû | ilaç |  |
| رنگ | reng | renk |  |
| آهنگ | âheng | uyum, ahenk |  |
| سنگ | seng | taş |  |
| تنگ | teng | dar |  |
| جنگ | ceng | savaş |  |
| نيم | nîm | yarım |  |
| هميشه | hemîşe | her zaman |  |
| هنوز | henüz | henüz |  |
| بلكه | belki | belki, hatta |  |
| كاشكى | kâşkî | keşke |  |
| زيرا | zîrâ | çünkü |  |
| بارى | bârî | bari |  |
| آسان | âsân | kolay |  |
| دشوار | düşvâr | zor |  |
| آزاد | âzâd | serbest |  |
| آباد | âbâd | bayındır |  |
| ويران | vîrân | yıkık |  |
| شاد | şâd | sevinçli |  |
| بدبخت | bedbaht | talihsiz |  |
| بد | bed | kötü |  |
| نيك | nîk | iyi |  |
| پاك | pâk | temiz |  |
| ناپاك | nâpâk | kirli |  |
| تازه | tâze | taze |  |
| پير | pîr | yaşlı |  |
| جوان | civân | genç |  |
| زن | zen | kadın |  |
| مرد | merd | yiğit, erkek |  |
| مادر | mâder | anne |  |
| خواهر | hâher | kız kardeş |  |
| دختر | duhter | kız |  |
| پسر | püser | oğul |  |
| شاه | şâh | hükümdar |  |
| شهزاده | şehzâde | şehzade |  |
| بنده | bende | kul |  |
| خواجه | hâce | hoca, öğretmen |  |
| خدا | Hudâ | Allah |  |
| پيغمبر | peyğamber | peygamber |  |
| فرشته | firişte | melek |  |
| ديو | dîv | dev |  |
| پرى | perî | peri |  |
| بهشت | behişt | cennet |  |
| دوزخ | dûzah | cehennem |  |
| روزه | rûze | oruç |  |
| آدينه | âdîne | cuma |  |
| شنبه | şenbe | cumartesi |  |
| يكشنبه | yekşenbe | pazar günü |  |
| دوشنبه | düşenbe | pazartesi |  |
| چهارشنبه | çârşenbe | çarşamba |  |
| پنجشنبه | pencşenbe | perşembe |  |
| شب | şeb | gece |  |
| روز | rûz | gün |  |
| سال | sâl | yıl |  |
| ماه | mâh | ay |  |
| نوروز | nevrûz | yeni yıl günü |  |
| خزان | hazân | sonbahar |  |
| زمستان | zemistân | kış |  |
| تابستان | tâbistân | yaz |  |
| باران | bârân | yağmur |  |
| برف | berf | kar |  |
| باد | bâd | rüzgâr |  |
| ابر | ebr | bulut |  |
| آسمان | âsmân | gök |  |
| زمين | zemîn | yer |  |
| كوه | kûh | dağ |  |
| رود | rûd | ırmak |  |
| خاك | hâk | toprak |  |
| گوهر | gevher | mücevher, öz |  |
| زر | zer | altın |  |
| سيم | sîm | gümüş |  |
| آهن | âhen | demir |  |
| پولاد | pûlâd | çelik |  |
| شير | şîr | aslan; süt |  |
| پلنگ | peleng | kaplan |  |
| گرگ | gürg | kurt |  |
| روباه | rûbâh | tilki |  |
| آهو | âhû | ceylan |  |
| مرغ | murğ | kuş |  |
| كبوتر | kebûter | güvercin |  |
| طوطى | tûtî | papağan |  |
| شاهين | şâhin | şahin |  |
| اسب | esb | at |  |
| ماهى | mâhî | balık |  |
| مار | mâr | yılan |  |
| مور | mûr | karınca |  |
| پروانه | pervâne | kelebek |  |
| زنبور | zenbûr | arı |  |
| لاله | lâle | lale |  |
| سنبل | sünbül | sümbül |  |
| بنفشه | benefşe | menekşe |  |
| نسرين | nesrîn | yaban gülü |  |
| ياسمن | yâsemen | yasemin |  |
| نرگس | nergis | nergis |  |
| شكوفه | şükûfe | çiçek, tomurcuk |  |
| سرو | serv | servi |  |
| چنار | çınar | çınar |  |
| غنچه | gonce | gonca |  |
| خار | hâr | diken |  |
| برگ | berg | yaprak |  |
| باغبان | bâğbân | bahçıvan |  |
| بوستان | bostân | bahçe |  |
| چمن | çemen | çimen |  |
| لاله زار | lâlezâr | lale bahçesi |  |
| گلزار | gülzâr | gül bahçesi |  |
| گلشن | gülşen | gül bahçesi |  |
| گلاب | gülâb | gül suyu |  |
| گلگون | gülgûn | gül renkli |  |
| كوهسار | kûhsâr | dağlık yer |  |
| نوبهار | nevbahâr | ilkbahar |  |
| جهان | cihân | dünya |  |
| جان | cân | can |  |
| جانان | cânân | sevgili |  |
| دل | dil | gönül |  |
| دلبر | dilber | güzel, sevgili |  |
| دلدار | dildâr | sevgili |  |
| دلشاد | dilşâd | mutlu |  |
| دلگير | dilgîr | kırgın |  |
| دلير | dilîr | cesur |  |
| دلاور | dilâver | yiğit |  |
| دلنشين | dilnişîn | gönle hoş gelen |  |
| جانور | cânver | hayvan |  |
| يار | yâr | sevgili, dost |  |
| مهر | mihr | sevgi; güneş |  |
| مهربان | mihribân | şefkatli |  |
| چشم | çeşm | göz |  |
| ابرو | ebrû | kaş |  |
| مژگان | müjgân | kirpikler |  |
| لب | leb | dudak |  |
| رخسار | ruhsâr | yanak, yüz |  |
| زلف | zülf | saç lülesi |  |
| گيسو | gîsû | saç örgüsü |  |
| دست | dest | el |  |
| پا | pâ | ayak |  |
| سر | ser | baş |  |
| تن | ten | beden |  |
| گوش | gûş | kulak |  |
| دهان | dehân | ağız |  |
| دندان | dendân | diş |  |
| زبان | zebân | dil |  |
| سينه | sîne | göğüs |  |
| بازو | bâzû | kol |  |
| انگشت | engüşt | parmak |  |
| گردن | gerden | boyun |  |
| خنده | hande | gülüş |  |
| گريه | girye | ağlama |  |
| ناله | nâle | inilti |  |
| فرياد | feryâd | bağırış |  |
| آواز | âvâz | ses, şarkı |  |
| آواره | âvâre | başıboş, yurtsuz |  |
| آسوده | âsûde | rahat |  |
| آرزو | ârzû | istek, dilek |  |
| آرام | ârâm | sükûn, huzur |  |
| آشنا | âşinâ | tanıdık |  |
| آشكار | âşikâr | açık, belli |  |
| پنهان | pinhân | gizli |  |
| نهان | nihân | gizli |  |
| پيدا | peydâ | görünür, ortada |  |
| پريشان | perîşân | dağınık, perişan |  |
| پشيمان | peşîmân | pişman |  |
| شرمنده | şermende | utanmış |  |
| شرم | şerm | utanma |  |
| بيدار | bîdâr | uyanık |  |
| خواب | hâb | uyku |  |
| خوابگاه | hâbgâh | yatakhane |  |
| خندان | handân | güler yüzlü |  |
| گريان | giryân | ağlayan |  |
| نالان | nâlân | inleyen |  |
| شادمان | şâdmân | sevinçli |  |
| غمگين | gamgîn | kederli |  |
| اميد | ümîd | umut |  |
| نااميد | nâümîd | umutsuz |  |
| انديشه | endîşe | kaygı, düşünce |  |
| پند | pend | öğüt |  |
| راست | râst | doğru |  |
| دروغ | dürûğ | yalan |  |
| كار | kâr | iş |  |
| كارخانه | kârhâne | fabrika |  |
| كاروان | kârvân | kervan |  |
| بازار | bâzâr | pazar, çarşı |  |
| بازرگان | bâzergân | tüccar |  |
| خريدار | hırîdâr | alıcı |  |
| بها | bahâ | değer, fiyat |  |
| ارزان | erzân | ucuz |  |
| گران | girân | pahalı; ağır |  |
| گوشت | gûşt | et |  |
| كاسه | kâse | kâse |  |
| پياله | piyâle | kadeh, kâse |  |
| كوزه | kûze | testi |  |
| سبد | sebed | sepet |  |
| چوب | çûb | sopa, değnek |  |
| تير | tîr | ok |  |
| كمان | kemân | yay |  |
| شمشير | şimşîr | kılıç |  |
| خنجر | hançer | hançer |  |
| سپر | siper | kalkan |  |
| سپاه | sipâh | ordu |  |
| سپاهى | sipâhî | atlı asker |  |
| سردار | serdâr | komutan |  |
| پهلوان | pehlivân | yiğit, güreşçi |  |
| لشكر | leşker | ordu |  |
| آشتى | âştî | barış |  |
| پيروز | pîrûz | üstün gelen |  |
| شكست | şikest | yenilgi |  |
| تاج | tâc | taç |  |
| تخت | taht | taht |  |
| كلاه | külâh | külah, başlık |  |
| جامه | câme | elbise |  |
| پيراهن | pîrâhen | gömlek |  |
| رخت | raht | elbise, eşya |  |
| پرده | perde | perde |  |
| دروازه | dervâze | büyük kapı |  |
| بام | bâm | dam |  |
| ديوار | dîvâr | duvar |  |
| ايوان | eyvân | eyvan |  |
| كوشك | köşk | köşk |  |
| كاشانه | kâşâne | köşk, ev |  |
| آشيانه | âşiyâne | kuş yuvası |  |
| لانه | lâne | yuva |  |
| راه | râh | yol |  |
| رهبر | rehber | kılavuz |  |
| كشور | kişver | ülke |  |
| ايران | Îrân | İran |  |
| هندوستان | Hindûstân | Hindistan |  |
| تركستان | Türkistân | Türkistan |  |
| عربستان | Arabistân | Arabistan |  |
| كردستان | Kürdistân | Kürdistan |  |
| گرجستان | Gürcistân | Gürcistan |  |
| بلغارستان | Bulgaristân | Bulgaristan |  |
| مجارستان | Macaristân | Macaristan |  |
| قبرستان | kabristân | mezarlık |  |
| تيمارخانه | tımarhâne | akıl hastanesi |  |
| ضربخانه | darbhâne | para basılan yer |  |
| طوپخانه | Tophâne | top dökümhanesi |  |
| ترسانه | tersâne | tersane |  |
| مهمان | mihmân | misafir |  |
| مهمانخانه | mihmânhâne | otel |  |
| پوسته خانه | postahâne | postane |  |
| تلغرافخانه | telgrafhâne | telgrafhane |  |
| شفاخانه | şifâhâne | hastane |  |
| خسته خانه | hastahâne | hastane |  |
| يتيمخانه | yetîmhâne | yetimhane |  |
| سلاحخانه | silâhhâne | cephanelik |  |
| خانقاه | hânkâh | tekke |  |
| مالدار | mâldâr | zengin |  |
| ديندار | dîndâr | dindar |  |
| خزينه دار | hazînedâr | hazine görevlisi |  |
| سلاحدار | silâhdâr | silahtar |  |
| تحصيلدار | tahsîldâr | vergi toplayan |  |
| علمدار | alemdâr | sancaktar |  |
| طرفدار | tarafdâr | taraftar |  |
| آبدار | âbdâr | sulu |  |
| نامدار | nâmdâr | ünlü |  |
| وفادار | vefâdâr | vefalı |  |
| خبردار | haberdâr | haberli |  |
| يادگار | yâdigâr | hatıra |  |
| پرهيزكار | perhîzkâr | sakınan, takvalı |  |
| خدمتكار | hizmetkâr | hizmetçi |  |
| گناهكار | günâhkâr | günahkâr |  |
| صنعتكار | san'atkâr | sanatkâr |  |
| فداكار | fedâkâr | özverili |  |
| جفاكار | cefâkâr | eziyet eden |  |
| ستمكار | sitemkâr | zalim |  |
| ستم | sitem | zulüm |  |
| هنرمند | hünermend | hünerli |  |
| دانشمند | dânişmend | bilgin |  |
| دانش | dâniş | bilgi |  |
| خردمند | hıredmend | akıllı |  |
| نيازمند | niyâzmend | muhtaç |  |
| نياز | niyâz | yalvarma, ihtiyaç |  |
| دردمند | derdmend | dertli |  |
| ارجمند | ercmend | değerli |  |
| هنرور | hünerver | hünerli |  |
| نامور | nâmver | ünlü |  |
| سخنور | suhanver | güzel konuşan |  |
| سخن | suhan | söz |  |
| دانا | dânâ | bilgili |  |
| نادان | nâdân | cahil |  |
| بينا | bînâ | gören |  |
| نابينا | nâbînâ | kör |  |
| توانا | tüvânâ | güçlü |  |
| ناتوان | nâtüvân | güçsüz |  |
| بيكس | bîkes | kimsesiz |  |
| بيگانه | bîgâne | yabancı |  |
| بيهوده | bîhûde | boşuna |  |
| بيوفا | bîvefâ | vefasız |  |
| بيخبر | bîhaber | habersiz |  |
| بيكار | bîkâr | işsiz |  |
| بيزار | bîzâr | bezgin |  |
| بيشمار | bîşümâr | sayısız |  |
| بينوا | bînevâ | yoksul |  |
| نوا | nevâ | ses, nağme |  |
| نابود | nâbûd | yok olmuş |  |
| ناچار | nâçâr | çaresiz |  |
| ناگاه | nâgâh | ansızın |  |
| نامه | nâme | mektup |  |
| سياحتنامه | seyâhatnâme | gezi kitabı |  |
| عهدنامه | ahidnâme | antlaşma |  |
| وصيتنامه | vasıyyetnâme | vasiyetname |  |
| شاهنامه | Şâhnâme | Şehname |  |
| قانوننامه | kânûnnâme | kanunname |  |
| سالنامه | sâlnâme | yıllık |  |
| روزنامه | rûznâme | gazete; takvim |  |
| تماشاگاه | temâşâgâh | seyir yeri |  |
| پناه | penâh | sığınak |  |
| پناهگاه | penâhgâh | sığınak |  |
| آرامگاه | ârâmgâh | mezar, türbe |  |
| عبادتگاه | ibâdetgâh | ibadet yeri |  |
| قرارگاه | karârgâh | karargâh |  |
| كارگاه | kârgâh | atölye |  |
| گاه | gâh | bazen |  |
| گاهى | gâhî | bazen |  |
| درگاه | dergâh | tekke; eşik |  |
| بارگاه | bârgâh | saray, huzur |  |
| بگزاده | beyzâde | bey oğlu |  |
| پاشازاده | paşazâde | paşa oğlu |  |
| آزاده | âzâde | özgür |  |
| نگار | nigâr | güzel, sevgili |  |
| پريرو | perîrû | peri yüzlü |  |
| مهرو | mehrû | ay yüzlü |  |
| مهتاب | mehtâb | ay ışığı |  |
| آفتاب | âfitâb | güneş |  |
| ستاره | sitâre | yıldız |  |
| جام | câm | cam; kadeh |  |
| ساز | sâz | saz, çalgı |  |
| چنگ | çeng | çeng (çalgı) |  |
| بانگ | bâng | ses, bağırış |  |
| دلپذير | dilpezîr | hoş, sevimli |  |
| خوشبو | hoşbû | güzel kokulu |  |
| رنگارنگ | rengârenk | türlü renkli |  |
| گوناگون | gûnâgûn | çeşit çeşit |  |
| هزار | hezâr | bin |  |
| صد | sad | yüz (sayı) |  |
| يك | yek | bir |  |
| چهار | çehâr | dört |  |
| پنج | penc | beş |  |
| هفت | heft | yedi |  |
| يكسان | yeksân | bir, eşit |  |
| همدم | hemdem | dert ortağı |  |
| همراه | hemrâh | yol arkadaşı |  |
| همسايه | hemsâye | komşu |  |
| همشهرى | hemşehrî | hemşehri |  |
| گدا | gedâ | dilenci |  |
| تاج و تخت | tâc u taht | taç ve taht |  |
| شب و روز | şeb ü rûz | gece gündüz |  |
| دل و جان | dil ü cân | gönülden |  |
| آب و هوا | âb u havâ | iklim |  |
| روان | revân | akan; ruh |  |
| آب روان | âb-ı revân | akan su |  |
| جوانمرد | civânmerd | cömert, yiğit |  |
| مردانه | merdâne | yiğitçe |  |
| آهسته | âheste | yavaş |  |
| همواره | hemvâre | daima |  |
| بسيار | bisyâr | çok |  |
| كم | kem | eksik, az |  |
| بهتر | bihter | daha iyi |  |
| خوب | hûb | güzel |  |
| خوبان | hûbân | güzeller |  |
| زيبا | zîbâ | güzel |  |
| شيرين | şîrîn | tatlı |  |
| تلخ | telh | acı |  |
| ترش | turş | ekşi |  |
| گرم | germ | sıcak |  |
| سرد | serd | soğuk |  |
| سفيد | sefîd | beyaz |  |
| سرخ | surh | kırmızı |  |
| زرد | zerd | sarı |  |
| سبز | sebz | yeşil |  |
| كبود | kebûd | gök mavisi |  |
| فيروزه | fîrûze | firuze |  |
| خرده | hurde | ufak parça |  |
| بزرگ | büzürg | büyük |  |
| بلند | bülend | yüksek |  |
| پست | pest | alçak |  |
| دراز | dırâz | uzun |  |
| كوتاه | kûtâh | kısa |  |
| فراخ | ferâh | geniş |  |
| فراوان | firâvân | bol |  |
| پاكيزه | pâkîze | temiz |  |
| خوشنود | hoşnûd | memnun |  |
| ناخوش | nâhoş | hoş olmayan |  |
| پيشكش | pîşkeş | hediye |  |
| ارمغان | armağan | armağan |  |
| نشان | nişân | işaret; nişan |  |
| نشانه | nişâne | işaret, hedef |  |
| پيش | pîş | ön |  |
| پيشوا | pîşvâ | önder |  |
| پيشه | pîşe | meslek |  |
| پيشه ور | pîşever | esnaf |  |
| امروز | imrûz | bugün |  |
| فردا | ferdâ | yarın |  |
| هنگام | hengâm | zaman, vakit |  |
| جهانگير | cihângîr | dünyayı fetheden |  |
| گيتى | gîtî | dünya |  |
| گردون | gerdûn | felek, gök |  |
| چرخ | çarh | çark; felek |  |
| پرتو | pertev | ışık |  |
| روشن | rûşen | aydınlık |  |
| تاريك | târîk | karanlık |  |
| تيره | tîre | bulanık, karanlık |  |
| سايه | sâye | gölge |  |
| دربان | derbân | kapıcı |  |
| نگهبان | nigehbân | bekçi |  |
| پاسبان | pâsbân | bekçi |  |
| ساربان | sârbân | deveci |  |
| ميزبان | mîzbân | ev sahibi |  |
| دهقان | dihkân | köylü, çiftçi |  |
| زرگر | zerger | kuyumcu |  |
| آهنگر | âhenger | demirci |  |
| كوزه گر | kûzeger | çömlekçi |  |
| شيشه گر | şîşeger | camcı |  |
| ستمگر | sitemger | zalim |  |
| جادو | câdû | büyü |  |
| رنج | renc | zahmet |  |
| رنجبر | rencber | emekçi, çiftçi |  |
| دبير | debîr | kâtip |  |
| خامه | hâme | kalem |  |
| پيك | peyk | haberci |  |
| پيام | peyâm | haber |  |
| پيغام | peyğâm | haber, mesaj |  |
| داستان | destân | hikâye, destan |  |
| افسانه | efsâne | masal |  |
| خاندان | hânedân | sülale |  |
| نژاد | nijâd | soy |  |
| گروه | gürûh | topluluk |  |
| آرايش | ârâyiş | süs |  |
| ستايش | sitâyiş | övgü |  |
| نمايش | nümâyiş | gösteri |  |
| آسايش | âsâyiş | huzur |  |
| گشايش | güşâyiş | açılış |  |
| پرورش | perveriş | yetiştirme |  |
| پرستش | perestiş | tapınma |  |
| كوشش | kûşiş | çaba |  |
| بخشش | bahşiş | bağış |  |
| خواهش | hâhiş | rica |  |
| رفتار | reftâr | davranış |  |
| گفتار | güftâr | söz |  |
| كردار | kirdâr | iş, davranış |  |
| ديدار | dîdâr | yüz; görüşme |  |
| گرفتار | giriftâr | tutulmuş |  |
| آزار | âzâr | eziyet |  |
| بهانه | bahâne | bahane |  |
| نمونه | nümûne | örnek |  |
| اندازه | endâze | ölçü |  |
| پايه | pâye | derece, temel |  |
| مايه | mâye | maya, öz |  |
| سرمايه | sermâye | sermaye |  |
| پايتخت | pâyitaht | başkent |  |
| پايدار | pâydâr | kalıcı |  |
| پايان | pâyân | son |  |
| آغاز | âğâz | başlangıç |  |
| انجام | encâm | son |  |
| سرانجام | serencâm | sonuç |  |
| سرگذشت | sergüzeşt | macera |  |
| سرچشمه | serçeşme | kaynak |  |
| سرعسكر | ser'asker | başkomutan |  |
| سرحد | serhad | sınır |  |
| تند | tünd | sert |  |
| چابك | çâbük | çabuk, çevik |  |
| تشنه | teşne | susamış |  |
| مرده | mürde | ölü |  |
| زنده | zinde | diri |  |
| زندان | zindân | zindan |  |
| زنجير | zincîr | zincir |  |
| پنجه | pençe | pençe |  |
| پنبه | penbe | pamuk |  |
| شال | şâl | şal |  |
| ديوان | dîvân | divan |  |
| كاغد | kâğıd | kâğıt |  |
| نردبان | nerdübân | merdiven |  |
| شيدا | şeydâ | tutkun |  |
| نو | nev | yeni |  |
| نوجوان | nevcivân | genç |  |
| كهن | kühen | eski |  |
| بند | bend | bağ; bent |  |
| بيرون | bîrûn | dış |  |
| اندرون | enderûn | iç |  |
| درون | derûn | iç |  |
| خوش آمدى | hoş âmedî | hoş geldin |  |
| خوشنويس | hoşnüvîs | hattat |  |
| حالبوكه | hâlbuki | oysa |  |
| بناء عليه | binâenaleyh | bu sebeple |  |
| مادامكه | mâdemki | madem ki |  |
| ياخود | yâhud | ya da |  |
| وياخود | veyâhud | veya |  |
| ويا | veyâ | veya |  |
| يعنى | ya'nî | yani |  |
| اكرچه | egerçi | gerçi |  |
| حتى | hattâ | hatta |  |
| بيله | bile | bile |  |
| ايسه | ise | ise, ama |  |
| ايكن | iken | iken |  |
| كذلك | kezâlik | aynı şekilde |  |
| معهذا | maahâzâ | bununla birlikte |  |
| بالعكس | bilakis | tersine |  |
| خصوصا | husûsâ | özellikle |  |
| عموما | umûmen | genellikle |  |
| اكثريا | ekseriyâ | çoğunlukla |  |
| بعضا | ba'zan | bazen |  |
| غالبا | gâliba | galiba |  |
| انجق | ancak | ancak |  |
| الآن | el'ân | hâlâ, şimdi |  |
| درحال | derhâl | hemen |  |
| عجبا | acaba | acaba |  |
| البته | elbette | elbette |  |
| مطلقا | mutlakâ | mutlaka |  |
| قطعيا | kat'iyyen | kesinlikle |  |
| اصلا | aslâ | asla |  |
| تماما | tamâmen | tamamen |  |
| كاملا | kâmilen | tamamen |  |
| بالذات | bizzât | bizzat |  |
| بالفعل | bilfiil | fiilen |  |
| مقدما | mukaddemâ | önceden |  |
| سابقا | sâbıkâ | eskiden |  |
| اخيرا | ahîren | son zamanlarda |  |
| حقنده | hakkında | hakkında |  |
| برابر | berâber | beraber |  |
| دكل | değil | değil |  |
| هم | hem | hem |  |
| كرك | gerek | gerek |  |
| يوقسه | yoksa | yoksa |  |
| مكر | meğer | meğer |  |
| صانكه | sanki | sanki |  |
| كاشكه | keşke | keşke |  |
| هله | hele | hele |  |
| زياده | ziyâde | fazla |  |
| فضله | fazla | fazla |  |
| اولجه | evvelce | önceden |  |
| بالاخره | bilâhare | sonradan |  |
| عاقبت | âkıbet | sonunda |  |
| ثانيا | sâniyen | ikinci olarak |  |
| ثالثا | sâlisen | üçüncü olarak |  |
| بعده | ba'dehû | ondan sonra |  |
| قبلا | kablen | önceden |  |
| هر حالده | her hâlde | herhâlde |  |
| على الخصوص | alelhusûs | özellikle |  |
| على العموم | alelumûm | genellikle |  |
| فى الحقيقه | fi'l-hakîka | gerçekte |  |
| فى الواقع | fi'l-vâki' | gerçekten |  |
| بالكليه | bi'l-külliye | tamamen |  |
| خلاصه | hulâsa | özetle |  |
| الحاصل | elhâsıl | kısacası |  |
| حاصلى | hâsılı | kısacası |  |
| مختصرا | muhtasaran | kısaca |  |
| بروجه آتى | ber-vech-i âtî | aşağıdaki gibi |  |
| موجبنجه | mûcibince | gereğince |  |
| حسبيله | hasebiyle | dolayısıyla |  |
| واسطه سيله | vâsıtasıyla | aracılığıyla |  |
| طرفندن | tarafından | tarafından |  |
| اوزرينه | üzerine | üzerine |  |
| مع الممنونيه | maalmemnûniye | memnuniyetle |  |
| كانون ثانى | Kânûn-ı sânî | ocak |  |
| شباط | Şubat | şubat |  |
| مارت | Mart | mart |  |
| نيسان | Nîsân | nisan |  |
| مايس | Mayıs | mayıs |  |
| حزيران | Hazîrân | haziran |  |
| تموز | Temmûz | temmuz |  |
| اغستوس | Ağustos | ağustos |  |
| ايلول | Eylûl | eylül |  |
| تشرين اول | Teşrîn-i evvel | ekim |  |
| تشرين ثانى | Teşrîn-i sânî | kasım |  |
| كانون اول | Kânûn-ı evvel | aralık |  |
| محرم | Muharrem | hicrî 1. ay |  |
| صفر | Safer | hicrî 2. ay |  |
| ربيع الاول | Rebîülevvel | hicrî 3. ay |  |
| ربيع الآخر | Rebîülâhir | hicrî 4. ay |  |
| جمادى الاولى | Cemâziyelevvel | hicrî 5. ay |  |
| جمادى الآخره | Cemâziyelâhir | hicrî 6. ay |  |
| رجب | Receb | hicrî 7. ay |  |
| شعبان | Şa'bân | hicrî 8. ay |  |
| رمضان | Ramazân | hicrî 9. ay, oruç ayı |  |
| شوال | Şevvâl | hicrî 10. ay |  |
| ذى القعده | Zilkade | hicrî 11. ay |  |
| ذى الحجه | Zilhicce | hicrî 12. ay |  |
| پازار | Pazar | pazar günü |  |
| پازار ايرتسى | Pazar ertesi | pazartesi |  |
| صالى | Salı | salı |  |
| جمعه | Cum'a | cuma |  |
| جمعه ايرتسى | Cum'a ertesi | cumartesi |  |
| رومى | Rûmî | Rumi takvime göre |  |
| هجرى | Hicrî | Hicri takvime göre |  |
| ميلادى | Mîlâdî | Miladi takvime göre |  |
| تقويم | takvîm | takvim |  |
| غره | gurre | ayın ilk günü |  |
| سلخ | salh | ayın son günü |  |
| فى | fî | tarihte: ...günü |  |
| اوكله | öğle | öğle |  |
| يتسو | yatsı | yatsı |  |
| سنوى | senevî | yıllık |  |
| شهرى | şehrî | aylık |  |
| يومى | yevmî | günlük |  |
| اواسط | evâsıt | ortaları |  |
| قربان بايرامى | Kurban Bayramı | Kurban Bayramı |  |
| قنديل | kandil | kandil, lamba |  |
| خانم | hanım | hanım |  |
| خانم افندى | hanımefendi | hanımefendi |  |
| آغا | ağa | ağa |  |
| حضرت | hazret | hazret |  |
| حضرتلرى | hazretleri | hazretleri |  |
| ذات عالى | zât-ı âlî | zatıâliniz, siz |  |
| جناب | cenâb | zat, hazret |  |
| موسيو | mösyö | bay |  |
| مادام | madam | bayan |  |
| دولتلو | devletlü | devletlü (unvan) |  |
| سعادتلو | saâdetlü | saadetlü (unvan) |  |
| عطوفتلو | atûfetlü | atufetlü (unvan) |  |
| عزتلو | izzetlü | izzetlü (unvan) |  |
| رفعتلو | rif'atlü | rifatlü (unvan) |  |
| فضيلتلو | fazîletlü | faziletlü (unvan) |  |
| بكزاده | beyzâde | bey oğlu |  |
| مفتى | müftî | müftü |  |
| امام | imâm | imam |  |
| خديو | hidiv | Mısır hidivi |  |
| صدراعظم | sadrâzam | başvezir |  |
| مستشار | müsteşâr | müsteşar |  |
| قائممقام | kâimmakâm | kaymakam |  |
| ايلچى | elçi | elçi |  |
| قونسولوس | konsolos | konsolos |  |
| مرحوم | merhûm | rahmetli |  |
| مكرم | mükerrem | saygın |  |
| عرضحال | arzuhâl | dilekçe |  |
| اراده سنيه | irâde-i seniyye | padişah buyruğu |  |
| بياننامه | beyânnâme | bildiri |  |
| براءت | berât | berat, ferman belgesi |  |
| لايحه | lâyiha | tasarı, rapor |  |
| راپور | rapor | rapor |  |
| ورقه | varaka | kâğıt, belge |  |
| پوصله | pusula | kısa not |  |
| پاساپورت | pasaport | pasaport |  |
| حجت | hüccet | belge, kanıt |  |
| اعلام | i'lâm | mahkeme kararı |  |
| مهر | mühür | mühür |  |
| تبليغ | teblîğ | bildirme |  |
| تعميم | ta'mîm | genelge |  |
| تحريرات | tahrîrât | resmî yazılar |  |
| ذيل | zeyl | ek, ilave |  |
| مسوده | müsvedde | taslak |  |
| ضميمه | zamîme | ek |  |
| استدعا | istid'â | dilekçe, rica |  |
| التماس | iltimâs | rica |  |
| شكايت | şikâyet | şikâyet |  |
| ميعاد | mî'âd | belirli zaman |  |
| مهلت | mühlet | süre |  |
| محرمانه | mahremâne | gizli |  |
| مستعجل | müsta'cel | acele |  |
| قرار | karâr | karar |  |
| موافق | muvâfık | uygun |  |
| مخالف | muhâlif | karşıt |  |
| تكليف | teklîf | öneri |  |
| قيد | kayd | kayıt |  |
| سجل | sicil | sicil |  |
| اوراق | evrâk | evrak |  |
| وثيقه | vesîka | belge |  |
| فقره | fıkra | fıkra, paragraf |  |
| مقاوله | mukâvele | sözleşme |  |
| نشريات | neşriyât | yayınlar |  |
| باشمقاله | başmakâle | başyazı |  |
| اعلانات | i'lânât | ilanlar |  |
| داخليه | dâhiliye | içişleri |  |
| خارجيه | hâriciye | dışişleri |  |
| عدليه | adliye | adliye |  |
| حربيه | harbiye | savaş işleri |  |
| بحريه | bahriye | deniz kuvvetleri |  |
| نافعه | nâfia | bayındırlık |  |
| ضبطيه | zabtiye | polis örgütü |  |
| ژاندارمه | jandarma | jandarma |  |
| پوليس | polis | polis |  |
| دائره | dâire | daire |  |
| شعبه | şube | şube |  |
| تقاعد | tekâüd | emeklilik |  |
| عزل | azl | görevden alma |  |
| استعفا | isti'fâ | istifa |  |
| مجلس مبعوثان | Meclis-i Mebûsân | Millet Meclisi |  |
| مجلس اعيان | Meclis-i A'yân | Senato |  |
| ديون عموميه | Düyûn-ı Umûmiye | Genel Borçlar |  |
| اعداديه | i'dâdiye | lise |  |
| ابتدائيه | ibtidâiye | ilkokul |  |
| ملكى | mülkî | sivil |  |
| سنجاق | sancak | sancak |  |
| محله | mahalle | mahalle |  |
| اوردو | ordu | ordu |  |
| آلاى | alay | alay |  |
| طابور | tabur | tabur |  |
| بلوك | bölük | bölük |  |
| فرقه | fırka | tümen |  |
| قيشله | kışla | kışla |  |
| تفنك | tüfenk | tüfek |  |
| قليج | kılıç | kılıç |  |
| سونكو | süngü | süngü |  |
| جبهه | cephe | cephe |  |
| سفربرلك | seferberlik | seferberlik |  |
| زرهلى | zırhlı | zırhlı gemi |  |
| چاووش | çavuş | çavuş |  |
| اونباشى | onbaşı | onbaşı |  |
| يوزباشى | yüzbaşı | yüzbaşı |  |
| بيكباشى | binbaşı | binbaşı |  |
| ملازم | mülâzım | teğmen |  |
| قول آغاسى | kolağası | kolağası |  |
| ميرالاى | mîralay | albay |  |
| ميرلوا | mîrlivâ | tuğgeneral |  |
| فريق | ferîk | korgeneral |  |
| مشير | müşîr | mareşal |  |
| قوماندان | kumandan | komutan |  |
| محاصره | muhâsara | kuşatma |  |
| هجوم | hücûm | saldırı |  |
| غازى | gâzî | gazi |  |
| شهيد | şehîd | şehit |  |
| اسير | esîr | esir |  |
| غروش | guruş | kuruş |  |
| ليرا | lira | lira |  |
| مجيديه | mecîdiye | mecidiye (gümüş para) |  |
| بشلك | beşlik | beş kuruşluk para |  |
| متليك | metelik | metelik |  |
| آقچه | akçe | akçe, para |  |
| قائمه | kâime | kâğıt para |  |
| بانقه | banka | banka |  |
| تجارتخانه | ticârethâne | ticarethane |  |
| مغازه | mağaza | mağaza |  |
| خان | hân | han |  |
| فابريقه | fabrika | fabrika |  |
| ماكينه | makine | makine |  |
| اسهام | eshâm | hisse senetleri |  |
| حصه | hisse | hisse, pay |  |
| فائض | fâiz | faiz |  |
| بورج | borç | borç |  |
| آلاجق | alacak | alacak |  |
| صاتيش | satış | satış |  |
| فيات | fiyat | fiyat |  |
| كرا | kirâ | kira |  |
| ويركو | vergi | vergi |  |
| عشر | öşr | öşür vergisi |  |
| كمرك | gümrük | gümrük |  |
| قانطار | kantar | kantar |  |
| اوقه | okka | okka |  |
| درهم | dirhem | dirhem |  |
| آرشين | arşın | arşın |  |
| بقال | bakkal | bakkal |  |
| قصاب | kassâb | kasap |  |
| پوليچه | poliçe | poliçe |  |
| بورصه | borsa | borsa |  |
| قوميسيون | komisyon | komisyon |  |
| اعانه | iâne | yardım parası |  |
| بودجه | bütçe | bütçe |  |
| استقراض | istikrâz | borçlanma |  |
| امتعه | emti'a | mallar |  |
| فاتوره | fatura | fatura |  |
| استاسيون | istasyon | istasyon |  |
| ترامواى | tramvay | tramvay |  |
| فايتون | fayton | fayton |  |
| سفينه | sefîne | gemi |  |
| قطار | katar | tren, katar |  |
| واغون | vagon | vagon |  |
| بيلت | bilet | bilet |  |
| يولجى | yolcu | yolcu |  |
| تلفون | telefon | telefon |  |
| شوسه | şose | şose yol |  |
| تياترو | tiyatro | tiyatro |  |
| اوتل | otel | otel |  |
| لوقانطه | lokanta | lokanta |  |
| غازينو | gazino | gazino |  |
| اوپرا | opera | opera |  |
| فوتوغراف | fotoğraf | fotoğraf |  |
| سينما | sinema | sinema |  |
| اوتوموبيل | otomobil | otomobil |  |
| الكتريق | elektrik | elektrik |  |
| پيانو | piyano | piyano |  |
| موسيقى | mûsıkî | müzik |  |
| قوميته | komite | komite |  |
| قونفرانس | konferans | konferans |  |
| قونغره | kongre | kongre |  |
| پارلامنتو | parlamento | parlamento |  |
| پوليتيقه | politika | politika |  |
| پروغرام | program | program |  |
| ژورنال | jurnal | gazete; jurnal |  |
| رومان | roman | roman |  |
| دوقتور | doktor | doktor |  |
| قارانتينه | karantina | karantina |  |
| سفارتخانه | sefârethâne | elçilik |  |
| بالو | balo | balo |  |
| آبونه | abone | abone |  |
| جمهوريت | cumhûriyet | cumhuriyet |  |
| اوروپا | Avrupa | Avrupa |  |
| آمريقا | Amerika | Amerika |  |
| فرانسه | Fransa | Fransa |  |
| انكلتره | İngiltere | İngiltere |  |
| آلمانيا | Almanya | Almanya |  |
| روسيه | Rusya | Rusya |  |
| ايتاليا | İtalya | İtalya |  |
| يونانستان | Yunanistan | Yunanistan |  |
| مصر | Mısır | Mısır |  |
| پاريس | Paris | Paris |  |
| لوندره | Londra | Londra |  |
| برلين | Berlin | Berlin |  |
| ازمير | İzmir | İzmir |  |
| سلانيك | Selânik | Selanik |  |
| بغداد | Bağdâd | Bağdat |  |
| شام | Şâm | Şam |  |
| آنقره | Ankara | Ankara |  |
| بروسه | Bursa | Bursa |  |
| ادرنه | Edirne | Edirne |  |
| طرابزون | Trabzon | Trabzon |  |
| قونيه | Konya | Konya |  |
| عرض ايدرم | arz ederim | sunarım |  |
| رجا ايدرم | ricâ ederim | rica ederim |  |
| معروضدر | ma'rûzdur | arz olunur |  |
| امر و فرمان | emr ü fermân | buyruk sizindir |  |
| مشار اليه | müşârünileyh | adı geçen kişi |  |
| مومى اليه | mûmâileyh | adı geçen kişi |  |
| مرقوم | merkûm | adı geçen |  |
| سالف الذكر | sâlifüzzikr | yukarıda anılan |  |
| بالاده | bâlâda | yukarıda |  |
| زيرده | zîrde | aşağıda |  |
| مخلص | muhlis | içten bağlı |  |
| مخلصكز | muhlisiniz | bağlınız |  |
| داعى | dâî | duacı(nız) |  |
| قولكز | kulunuz | kulunuz (saygı) |  |
| چاكر | çâker | kulunuz (saygı) |  |
| واصل | vâsıl | ulaşan |  |
| تقديم | takdîm | sunma |  |
| خاطر | hâtır | hatır |  |
| عزيزم | azîzim | aziz dostum |  |
| مأمول | me'mûl | umulan |  |
| تشريف | teşrîf | şereflendirme, gelme |  |
| تعزيه | ta'ziye | başsağlığı |  |
| ولى نعمت | velînimet | iyilik sahibi |  |
| ان شاء الله | inşâallah | inşallah |  |
| ايلمك | eylemek | etmek |  |
| بيورمق | buyurmak | buyurmak |  |
| بولنمق | bulunmak | bulunmak |  |
