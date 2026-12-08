# N&G Ev Tadında Web Sitesi

N&G'nin üç ana hizmet alanı için hazırlanmış, mobil uyumlu statik web sitesidir:

1. Günlük Ev Yemekleri
2. İkramlıklar
3. Özel Gün Menüleri (Nişan, Düğün, Doğum Günü, Gün Davetleri)

## Dosyalar

- `index.html` — Anasayfa
- `gunluk-ev-yemekleri.html` — Günlük ev yemekleri
- `ikramliklar.html` — İkramlıklar
- `ozel-gun-menuleri.html` — Özel gün menülerinin genel sayfası
- `nisan.html` — Nişan menüsü
- `dugun.html` — Düğün menüsü
- `dogum-gunu.html` — Doğum günü menüsü
- `gun.html` — Gün davetleri
- `style.css` — Ortak tasarım ve responsive görünüm
- `script.js` — Mobil menü, alt menüler ve WhatsApp formları

## GitHub Pages'e yükleme

ZIP dosyasını bilgisayarınıza çıkarın. İçindeki dosyaların tamamını depo ana dizinine yükleyin. `index.html`, `style.css` ve `script.js` aynı ana dizinde olmalıdır. Eski dosyaların üzerine yazmayı onaylayın.

## Fotoğraf ekleme

Ana dizinde `images` klasörü oluşturup görselleri buraya koyabilirsiniz. Örnek:

```html
<img class="menu-photo" src="images/icli-kofte.jpg" alt="Ev yapımı içli köfte">
```

## WhatsApp rezervasyon / sipariş formu

Formlar ziyaretçinin doldurduğu bilgileri `+90 534 053 27 30` numarasına WhatsApp mesaj taslağı olarak aktarır. Kullanıcı WhatsApp ekranında Gönder'e kendisi basmalıdır. Formlar sunucuya veya veritabanına kayıt yapmaz.

## Marka adı

İşletmenin isim kararı henüz kesinleşmediği için site başlığında şimdilik `N&G` kullanılmıştır. Böylece ileride alt başlık veya marka adı kolayca güncellenebilir.
