# ⭐ Star Wars Starships - [Canlı Link](https://samimsen-star-wars.netlify.app)

Bu proje, [Star Wars API (SWAPI)](https://swapi.dev/) kullanılarak yıldız gemilerini listeleyen, arama yapılabilen ve her geminin detay sayfasına gidilebilen bir React uygulamasıdır.

Ödev gereksinimleri kapsamında:

- Yıldız gemileri listelenir
- Yıldız gemileri arasında arama yapılabilir
- Belirli bir yıldız gemisinin detayları görüntülenebilir
- "Daha Fazla" düğmesi ile daha fazla yıldız gemisi yüklenir

---

## 🚀 Özellikler

- **Yıldız gemilerini listeleyin**  
  Ana sayfada SWAPI üzerinden çekilen yıldız gemileri listelenir.

- **Yıldız gemileri arasında arama yapın**  
  Kullanıcı, tek bir arama alanı kullanarak **adına veya modeline** göre yıldız gemilerini arayabilir.  
  Arama, SWAPI’nin `?search=` parametresi ile yapılır.

- **Belirli bir yıldız gemisinin detaylarını okuyun**  
  Listeden bir öğeye tıklanınca detay sayfasına gidilir ve şu bilgiler gösterilir:

  - Ad (name)
  - Model (model)
  - Yolcu sayısı (passengers)
  - Atmosferdeki maksimum hız (max_atmosphering_speed)
  - Üretici (manufacturer)
  - Mürettebat (crew)
  - Kargo kapasitesi (cargo_capacity)

- **"Daha Fazla" düğmesi ile daha fazla yıldız gemisi yükleyin**  
  SWAPI’nin `next` alanı kullanılarak bir sonraki sayfadaki yıldız gemileri yüklenir ve mevcut listenin sonuna eklenir.

- **Detay sayfasından ana sayfaya geri dönün**  
  Kullanıcı, detay sayfasındaki geri butonu/linki ile ana liste sayfasına dönebilir.

---

## 🛠️ Kullanılan Teknolojiler

- **React**
- **React Router DOM**
- **Axios**
- **SWAPI (Star Wars API)**
- CSS ile temel stillendirme

---

## 📦 Kurulum ve Çalıştırma

Depoyu klonlayın:

```bash
git clone <bu-reponun-url-si>
cd <proje-klasörü>
npm install
npm run dev
```

---

## Proje Yapısı

```bash
src/
  api/
    starshipsApi.js        # SWAPI istekleri (liste + tek gemi)
  components/
    SearchBar.jsx          # Arama bileşeni
    SearchBar.css
    StarshipCard.jsx       # Tek yıldız gemisi kartı
    StarshipCard.css
  pages/
    StarshipListPage.jsx   # Ana sayfa (liste + arama + load more)
    StarshipListPage.css
    StarshipDetailPage.jsx # Detay sayfası
    StarshipDetailPage.css
  styles/
    base.css               # Global stiller
  App.jsx                  # Route tanımları
  main.jsx                 # React giriş noktası + BrowserRouter
```

---
