# Play Console beyanları – cevap TASLAĞI

Durum: taslak. Console'u kullanıcı doldurur; aşağıdakiler 0.3.0 (sürüm kodu 300) koduna göre hazırlanmış önerilerdir. Kod değişirse (yeni izin, yeni ağ isteği, yeni SDK) yeniden gözden geçirilmeli.

## Uygulamanın gerçekte yaptıkları (cevapların dayanağı)
- Uygulama bir TWA: `https://tilmiz-osmanlica.github.io/` sitesini açar. Site, veriler ve ses dosyaları GitHub Pages'ten gelir; diğer Tilmiz uygulamalarının simgeleri ve eski adresten kurtarma (`mihenklabs.github.io/tilmiz-osmanlica/kurtar.html`) da GitHub Pages'te. Başka sunucuya istek yok (site testi denetler: `test/site.test.mjs`).
- İlerleme, ayarlar, rozetler yalnızca cihazdaki tarayıcı depolamasında (localStorage, IndexedDB `tilmiz-osmanlica`). Yedek dosyası yalnızca kullanıcı isterse cihaza indirilir.
- Hesap, giriş, reklam, analiz, çökme raporu, üçüncü taraf SDK yok. Uygulama içi satın alma yok.
- Android izinleri: `POST_NOTIFICATIONS` (hatırlatmalar, kullanıcı izin verirse), `RECEIVE_BOOT_COMPLETED` (telefon yeniden açılınca hatırlatma alarmlarını yeniden kurmak). Mikrofon, konum, kişiler, kamera yok.
- Hatırlatma planı cihazda hesaplanır, cihazda kalır (Android AlarmManager).
- Sesli okunuşlar uygulamanın kendi sitesindeki, insan sesiyle kaydedilmiş ses dosyalarıdır; “Dinle”ye basınca ya da derste doğru cevaptan sonra çalınırken indirilir ve önbelleğe alınır, kişisel veri gönderilmez.
- Google Play uygulama içi değerlendirme kitaplığı (`com.google.android.play:review`) var: yalnızca Play'in değerlendirme penceresini açar, uygulama veri göndermez.

## Veri güvenliği formu
| Soru | Önerilen cevap |
|---|---|
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor ya da paylaşıyor mu? | **Hayır** |
| (Hayır dendiği için) aktarım şifrelemesi / silme isteği soruları | Sorulmaz |
| Hesap oluşturma | Uygulamada hesap yok |
| Bağımsız güvenlik incelemesi | Hayır |

Not: Play'in tanımına göre yalnızca cihazda kalan ve geliştiriciye gitmeyen veriler "toplanan veri" sayılmaz.

## İçerik derecelendirmesi (IARC anketi)
- Kategori: **Referans, haber veya eğitim**.
- Şiddet, cinsellik, küfür, uyuşturucu, kumar: **yok**.
- Kullanıcılar arası iletişim / içerik paylaşımı: **yok**.
- Konum paylaşımı: **yok**. Dijital satın alma: **yok**.
- Not: içerikte dinî terimler geçen kelimeler ve örnekler var (namaz, mescid, kûfî yazı örneği "Allah" gibi); bunlar dil öğretimi bağlamında, tarafsız. Ankette ayrıca sorulmuyor.
- Beklenen sonuç: herkes için uygun (PEGI 3 / IARC 3+ benzeri).

## Hedef kitle ve içerik
- Hedef yaş grupları: kullanıcı kararı "7+". 13 yaş altı seçilirse **Aileler politikası** geçerli olur:
  - Reklam yok, veri toplama yok, üçüncü taraf SDK yok: politikaya uygun.
  - Gizlilik politikası çocuklar bölümünü içeriyor (`src/pwa/privacy.html`).
  - "Öğretmen Onaylı" programı isteğe bağlı; başvurulmadı.
- Uygulama çocukları istemeden çekebilir mi: Evet (eğitim içeriği).

## Diğer beyanlar
- Reklam içeriyor mu: **Hayır**.
- Uygulama erişimi: kısıtlama yok, giriş gerekmez.
- Haber uygulaması: Hayır. Sağlık: Hayır. Finans: Hayır. Devlet: Hayır.
- COVID-19 izleme: Hayır.
- Veri silme: hesap yok; Ayarlar → Sıfırla ilerlemeyi ve Android uygulamasındaki kopyasını sıfırlar. Uygulamayı kaldırmak Chrome'daki kaydı her zaman silmez; eski adres ve aktarım kopyaları dahil hepsi için tarayıcıda tilmiz-osmanlica.github.io ve mihenklabs.github.io site verileri temizlenir (gizlilik politikasında yazılı). Android ilerleme kopyası, telefonda Google yedeklemesi açıksa kullanıcının kendi cihaz yedeğine girebilir (allowBackup); geliştiriciye gitmez.

## Yayın öncesi kalan işler (kullanıcı kararı)
1. Mağaza girişinin doldurulması, ekran görüntülerinin yüklenmesi.
2. Kişisel geliştirici hesabı kuralı: üretimden önce kapalı test, en az 12 testçi × 14 gün.
