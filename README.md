# ARDA DEV STUDIO — Kişisel Yazılım Mağazası

Bu klasör, sitenin tamamını içerir ve kendi başına çalışır. Kök proje klasöründeki
Windows uygulama kaynaklarından (`asistan.py`, `setup_yap.bat`, `dist/`, …) bağımsızdır.

## Klasör yapısı

```
site/
├── index.html      Ana mağaza arayüzü, modallar, yönetici paneli
├── style.css       3 tema, glassmorphism, animasyonlar, mobil uyum
├── app.js          Arama, filtre, sıralama, detay, proje oluşturucu
├── projeler.js     Tüm uygulamaların verisi (tek kaynak)
├── indir/          Setup dosyaları buraya
└── README.md       Bu dosya
```

## Çalıştırma

`index.html` dosyasına çift tıklayın. Derleme, paket yöneticisi veya sunucu gerekmez.
Tüm yollar göreli olduğu için klasörü taşısanız da çalışır.

Yerel sunucu tercih ederseniz (indirme davranışı bazı tarayıcılarda daha tutarlı olur):

```
cd site
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini açın.

## Setup dosyalarını yayına alma

1. Derlenen kurulum dosyasını `indir/` klasörüne kopyalayın
   (örn. `indir/AsistanPro_Setup.exe`).
2. `projeler.js` içindeki ilgili kaydın `dosya` alanının bu adla birebir eşleştiğinden emin olun.
3. Dosya adları büyük/küçük harfe duyarlıdır.

`download` niteliği yalnızca aynı kaynak (same-origin) üzerinden sunulan dosyalarda
tarayıcı tarafından dikkate alınır; setup dosyalarını siteyle aynı alan adında tutun.

## Yeni proje ekleme

Sitedeki **"+ Yeni Proje Ekle"** düğmesini açın, formu doldurun:

- **Listeye Ekle (Canlı Test)** — kayıt anında sayfada görünür, `localStorage`'a yazılır.
- **Güncel projeler.js Dosyasını İndir** — tüm projeleri içeren dosyayı indirir;
  bu klasördeki `projeler.js` ile değiştirdiğinizde değişiklik kalıcı olur.
- **Varsayılanlara Dön** — `localStorage`'daki değişiklikleri siler.

`localStorage` yalnızca o tarayıcıda geçerlidir; kalıcı yayın için `projeler.js`
dosyasını güncellemek gerekir.

## Yayınlama

Site GitHub Pages üzerinde yayınlanır: <https://ardafatih707-coder.github.io/arda-dev-studio/>

Proje kökündeki **`yayinla.bat`** dosyasına çift tıklayın. Betik sırayla `git add .`,
`git commit` ve `git push` çalıştırır; ardından siteyi tarayıcıda açmayı önerir.
Commit mesajını boş bırakırsanız "Site guncellemesi" yazılır. Komut satırından
mesaj vermek için: `yayinla.bat "Surum v3.4"`.

Push sonrası GitHub Pages yeni içeriği ~40 saniye içinde yayınlar.

Elle yayınlamak isterseniz:

```
cd site
git add .
git commit -m "Degisiklik aciklamasi"
git push
```

**Önbellek:** `index.html` içindeki `style.css`, `projeler.js` ve `app.js` bağlantıları
`?v=...` parametresi taşır. JS/CSS değiştiğinde bu değeri artırmazsanız tarayıcı eski
dosyayı göstermeye devam eder.

**Depo anahtarı:** `app.js` içindeki `DEPO_ANAHTARI` sürümlenmiştir. `projeler.js`
verisi değiştiğinde anahtar sürümü de artırılmalıdır, aksi halde ziyaretçinin
tarayıcısındaki eski kayıt yeni veriyi ezer.

## Notlar

- Dış bağımlılık yok; yalnızca Google Fonts (`Plus Jakarta Sans`, `JetBrains Mono`) kullanılır.
- Tema seçimi `localStorage`'da saklanır (`arda_dev_studio_tema_v1`).
- Proje verisi anahtarı: `arda_dev_studio_projeler_v3`.
- `indir/` içindeki `.exe` dosyalarını sürüm kontrolüne eklemeyin; boyutları büyüktür
  (`.gitignore` ile hariç tutulmuştur). Setup dosyaları GitHub Releases üzerinden sunulur.
