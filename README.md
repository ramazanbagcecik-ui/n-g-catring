# N&G Ev Tadında

N&G Ev Tadında için mobil uyumlu, iki sayfalı statik web sitesi.

## Site bölümleri
- `index.html` — Anasayfa, ikramlık tanıtımı, galeri, hakkımızda ve sipariş / rezervasyon formu.
- `ikramliklar.html` — İkramlık çeşitleri ve sipariş / rezervasyon formu.
- `style.css` — Krem, koyu kahve, yeşil ve siyah renk paleti ile responsive tasarım.
- `script.js` — Mobil menü, WhatsApp sipariş / rezervasyon mesajı.

## İkramlık çeşitleri
- Börekler: Kıymalı, peynirli, patatesli
- Sarma: Vişneli sarma, zeytinyağlı sarma, etli sarma
- İçli köfte
- Mantı
- Poğaçalar
- Tatlılar
- Özel sunum tabakları

## GitHub Pages'e yükleme
ZIP dosyasını bilgisayarınıza çıkarın. İçindeki `index.html`, `ikramliklar.html`, `style.css`, `script.js` ve `README.md` dosyalarının tamamını GitHub deposunun ana dizinine yükleyin. Eski dosyaların üzerine yazın ve artık kullanılmayan eski HTML sayfalarını depodan kaldırın.

## Fotoğraf ekleme
Ana dizinde `images` klasörü oluşturup fotoğrafları buraya koyabilirsiniz. Örneğin:

```html
<img class="menu-photo" src="images/borek.jpg" alt="Kıymalı börek">
```

## WhatsApp
Formlar, girilen sipariş / rezervasyon bilgilerini `+90 534 053 27 30` numarasına WhatsApp mesaj taslağı olarak aktarır. Ziyaretçinin WhatsApp uygulamasında Gönder düğmesine kendisinin basması gerekir. Formlar sunucuya veya veritabanına kayıt yapmaz.
