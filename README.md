# N&G Ev Tadında

Mobil ve masaüstü uyumlu statik web sitesi.

## Site dosyaları
- `index.html` — Anasayfa ve sipariş / rezervasyon formu.
- `ikramliklar.html` — İkramlık çeşitleri.
- `nisan-menusu.html` — Nişan Sofraları.
- `dogum-gunu-menusu.html` — Doğum Günü Kutlamaları.
- `ozel-gun-menusu.html` — Özel Gün Davetleri.
- `galeri.html` — Ayrı fotoğraf galerisi sayfası.
- `hakkimizda.html` — Ayrı Hakkımızda sayfası; fotoğraf alanları sonradan doldurulabilir.
- `style.css` — Ortak tasarım ve mobil düzen.
- `script.js` — Mobil menü, açılır menü ve WhatsApp rezervasyon formu.

## Üst menü
- Anasayfa
- İkramlıklar
- Özel Gün Menüleri
  - Nişan Sofraları
  - Doğum Günü Kutlamaları
  - Özel Gün Davetleri
- Galeri
- Hakkımızda
- Rezervasyon

Anasayfada ayrı bir ikramlıklar bölümü, galeri bölümü veya Hakkımızda metin bölümü bulunmaz. Galeri `galeri.html`, Hakkımızda `hakkimizda.html` sayfasındadır.

## İkramlık çeşitleri
- Börekler: Kıymalı, peynirli, patatesli
- Sarma: Vişneli sarma, zeytinyağlı sarma, etli sarma
- İçli köfte
- Mantı: Kıymalı, patatesli
- Poğaçalar: Peynirli, sade, patatesli
- Tatlılar
- Özel sunum tabakları

## Fotoğraf ekleme
`galeri.html` ve `hakkimizda.html` içindeki `photo-placeholder` alanları daha sonra kendi fotoğraflarınızla değiştirilebilir. Fotoğraf dosyalarını örneğin `images` klasörüne koyup ilgili HTML alanına `<img src="images/fotograf-adi.jpg" alt="Fotoğraf açıklaması">` ekleyebilirsiniz.

## GitHub Pages'e yükleme
ZIP dosyasını çıkarın ve içindeki dosyaların tamamını GitHub deposunun ana dizinine yükleyin. Alt klasöre koymayın. Var olan dosyaların üzerine yazın; yeni `galeri.html` ve `hakkimizda.html` dosyalarını ekleyin.

## WhatsApp
Sipariş ve rezervasyon formları, bilgileri `+90 534 053 27 30` numarasına WhatsApp mesaj taslağı olarak aktarır. Müşterinin WhatsApp ekranında Gönder düğmesine kendisinin basması gerekir. Formlar sunucuya veya veritabanına kayıt yapmaz.
