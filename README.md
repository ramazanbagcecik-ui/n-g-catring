# N&G Catering Web Sitesi

Bu depo, N&G Catering için hazırlanmış mobil uyumlu, statik bir web sitesidir.

## Dosyalar

- `index.html` — Ana sayfa
- `nisan.html` — Nişan menüsü sayfası
- `dugun.html` — Düğün menüsü sayfası
- `dogum-gunu.html` — Doğum günü menüsü sayfası
- `gun.html` — Gün menüsü sayfası
- `gunluk-ev-yemekleri.html` — Günlük ev yemekleri sayfası
- `style.css` — Ortak tasarım ve mobil görünüm
- `script.js` — Mobil menü ve WhatsApp rezervasyon formu

## GitHub'a yükleme

ZIP dosyasını bilgisayarınıza çıkarın. İçindeki tüm dosya ve klasörleri GitHub deposunun ana dizinine yükleyin. `index.html` dosyası depo ana dizininde bulunmalıdır.

## Fotoğraf ekleme

Şimdilik sayfalarda fotoğraf yer tutucuları bulunur. Fotoğraf eklemek için depo ana dizininde `images` adlı bir klasör oluşturun. Fotoğraflarınızı bu klasöre yükleyin. İlgili HTML sayfasındaki `.photo-placeholder` alanını aşağıdaki gibi bir görselle değiştirin:

```html
<img class="menu-photo" src="images/nisan-sofrasi.jpg" alt="Nişan ikramları">
```

Fotoğrafın yolu ve dosya adındaki büyük/küçük harfler aynı olmalıdır.

## Rezervasyon ve WhatsApp

Rezervasyon formları, ziyaretçinin girdiği bilgileri WhatsApp üzerinden `+90 534 053 27 30` numarasına mesaj taslağı olarak açar. Ziyaretçinin WhatsApp ekranında **Gönder** tuşuna kendisinin basması gerekir. Formlar ayrıca sunucuya veya veritabanına kayıt yapmaz.
