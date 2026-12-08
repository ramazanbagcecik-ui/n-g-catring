# N&G Ev Tadında

Mobil ve masaüstü uyumlu statik web sitesi.

## Site dosyaları
- `index.html` — Anasayfa, galeri, hakkımızda ve sipariş / rezervasyon formu.
- `ikramliklar.html` — İkramlık çeşitlerinin ayrı sayfası.
- `nisan-menusu.html` — Nişan Menüsü sayfası.
- `dogum-gunu-menusu.html` — Doğum Günü Menüsü sayfası.
- `ozel-gun-menusu.html` — Özel Gün Menüsü sayfası.
- `style.css` — Ortak tasarım ve mobil düzen.
- `script.js` — Mobil menü, açılır Özel Gün Menüleri bağlantısı ve WhatsApp formu.

## Üst menü yapısı
- Anasayfa
- İkramlıklar
- Özel Gün Menüleri
  - Nişan Menüsü
  - Doğum Günü Menüsü
  - Özel Gün Menüsü
- Galeri
- Hakkımızda
- Rezervasyon

Anasayfada ayrı bir ikramlıklar bölümü veya "Menülerimiz" bölümü bulunmaz. İkramlıklar kendi sayfasında; üç özel gün menüsü de kendi HTML sayfasındadır.

## İkramlık çeşitleri
- Börekler: Kıymalı, peynirli, patatesli
- Sarma: Vişneli sarma, zeytinyağlı sarma, etli sarma
- İçli köfte
- Mantı: Kıymalı, patatesli
- Poğaçalar: Peynirli, sade, patatesli
- Tatlılar
- Özel sunum tabakları

## GitHub Pages'e yükleme
ZIP dosyasını çıkarın ve içindeki dosyaları GitHub deposunun ana dizinine yükleyin. Dosyaları alt klasöre koymayın. Var olan `index.html`, `ikramliklar.html`, `style.css`, `script.js` dosyalarının üzerine yazın; `nisan-menusu.html`, `dogum-gunu-menusu.html` ve `ozel-gun-menusu.html` dosyalarını da ekleyin.

Daha önceki sürümlerden kalan `nisan.html`, `dugun.html`, `gun.html` ve `dogum-gunu.html` dosyaları artık kullanılmıyor; GitHub deposunda varsa silebilirsiniz.

## Fotoğraf ekleme
Fotoğraf yer tutucuları daha sonra gerçek işletme fotoğraflarıyla değiştirilebilir.

## WhatsApp
Sipariş ve rezervasyon formları, bilgileri `+90 534 053 27 30` numarasına WhatsApp mesaj taslağı olarak aktarır. Müşterinin WhatsApp ekranında Gönder düğmesine kendisinin basması gerekir. Formlar sunucuya veya veritabanına kayıt yapmaz.
