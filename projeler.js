/* ============================================================================
   ARDA DEV STUDIO — Proje Verisi
   ----------------------------------------------------------------------------
   Bu dosya mağazadaki tüm uygulamaların tek kaynağıdır.
   Yeni proje eklemek için iki yol var:
     1) Sitedeki "+ Yeni Proje Ekle" panelini kullanıp
        "Güncel projeler.js Dosyasını İndir" ile bu dosyayı yenilemek.
     2) Doğrudan bu dosyaya yeni bir nesne eklemek.

   Şema:
     id               : benzersiz kimlik (slug)
     ad               : uygulama adı
     surum            : "v2.0"
     kategori         : "Yapay Zeka & Ses" | "Araçlar & Otomasyon" |
                        "Oyun & Eğlence" | "Sistem Yardımcıları" |
                        "Yardımcı Uygulamalar"
     boyut            : "~65 MB"
     dosya            : "https://.../AsistanPro_Setup.exe" (göreli veya tam URL)
     kisaAciklama     : kart üzerinde 2 satır
     detayliAciklama  : detay penceresinde tam metin
     ozellikler       : string dizisi (tik listesi)
     etiketler        : string dizisi (arama + chip)
     surumNotlari     : [{ surum, tarih, maddeler: [] }]
     sistem           : { os, mimari, kurulum }
     renk             : "mavi" | "mor" | "yesil" | "turuncu" | "pembe" | "camgobegi"
     ikon             : "mikrofon" | "terminal" | "oyun" | "sistem" | "yapayzeka" |
                        "arac" | "kalkan" | "muzik" | "kod" | "bulut" | "kamera"
     oneCikan         : boolean (vitrin bandında gösterilir)
     eklenme          : "YYYY-AA-GG" (sıralama için)
   ========================================================================== */

const PROJELER = [
  {
    id: "asistan-pro",
    ad: "Asistan Pro",
    surum: "v4.0.0",
    kategori: "Yardımcı Uygulamalar",
    boyut: "~190 MB",
    dosya:
      "https://github.com/ardafatih707-coder/arda-dev-studio/releases/download/v4.0.0/AsistanPro_Setup.exe",
    kisaAciklama:
      "Uyandırma kelimesiyle çalışan, hibrit ses tanıma motoruna sahip Türkçe masaüstü asistanı. Konuşun, uygulamalarınız açılsın.",
    detayliAciklama:
      "Asistan Pro, Windows 10/11 üzerinde arka planda kesintisiz çalışan Türkçe sesli komut asistanıdır. " +
      "İnternet varken Google Web Speech API ile yüksek doğrulukla, internet yokken tamamen yerel Vosk modeliyle " +
      "komutlarınızı tanır; bağlantı koptuğunda anında çevrimdışı motora geçer. " +
      "Uyandırma kelimesi zorunluluğunu tek anahtarla kapatıp doğrudan komut moduna geçebilir, " +
      "ufak telaffuz hatalarını bulanık eşleştirme ile tolere edebilirsiniz. " +
      "Sesli komutlarla uygulama, dosya, klasör ve web sitesi açabilir; sistem sesini, medyayı, güç yönetimini " +
      "ve ekranı kontrol edebilirsiniz. Tüm verileriniz %APPDATA% altında yerel kalır, hiçbir telemetri gönderilmez.",
    ozellikler: [
      "Hibrit ses motoru: çevrimiçi Google + çevrimdışı Vosk, otomatik geçiş",
      "Uyandırma kelimesi opsiyonel — doğrudan komut modu",
      "Bulanık eşleştirme ile telaffuz hatalarını tolere etme (%65 / %75 eşik)",
      "Ses, medya, güç yönetimi ve ekran için 14 hazır sistem komutu",
      "Çoklu komut: aynı cümleye bağlı tüm uygulamaları sırayla başlatma",
      "Google ve YouTube üzerinde sesli arama",
      "Sistem tepsisi, otomatik başlatma ve modern karanlık/aydınlık tema",
      "Kalıcı geçmiş, kaçan komut listesi ve tek tıkla geri alma",
      "Ekran OCR: ekrandaki yazıyı okuyup Türkçeye çevirerek sesli okuma",
      "Akıllı makro: tek komuta ardışık klavye/fare adımları bağlama",
      "Canlı bilgi: hava durumu, döviz, altın, haber özeti ve saat",
      "Zamanlanmış görevler, mini durum çubuğu ve saat bazlı karşılama",
      "Sohbet hafızası, dosya arama, şifre/QR/hesap üreticileri ve pomodoro",
    ],
    etiketler: ["sesli asistan", "türkçe", "vosk", "yapay zeka", "otomasyon", "mikrofon"],
    surumNotlari: [
      {
        surum: "v4.0.0",
        tarih: "2026-12-25",
        maddeler: [
          "Akıllı sohbet hafızası: son 5 mesajı hatırlayıp bağlamsal takip yapar, 'sohbet hafızasını sıfırla' ile temizlenir",
          "Sesli dosya arama: Masaüstü, Belgeler ve İndirilenler içinde arar, bulduğu dosyayı Gezgin'de seçili açar",
          "Panoya üreticiler: 16 haneli güçlü şifre, QR kod (masaüstüne QR_Kod.png) ve güvenli AST tabanlı sesli hesap makinesi",
          "Pencere yöneticisi: aktif pencereyi kapat, küçült, tam ekran yap ve onaylı geri dönüşüm kutusu boşaltma",
          "Pomodoro odak modu: 25 dakika odak + otomatik 5 dakika mola sayacı",
          "İstatistikler sayfası: toplam kullanım, en çok çalışan komut ve kazanılan tahmini süre çubukları",
        ],
      },
      {
        surum: "v3.6.0",
        tarih: "2026-12-25",
        maddeler: [
          "Ekran OCR: ekrandaki yazıyı okuyup Türkçeye çevirerek sesli okur (rapidocr, tesseract veya Windows OCR)",
          "Akıllı makro ve otomasyon: tek komuta ardışık tuş, bekleme, yazma ve uygulama açma adımları; 'yazdır' ve 'enter'a bas' komutları",
          "Canlı bilgi: hava durumu, dolar/euro, altın, haber özeti ve saat/tarih komutları",
          "Zamanlanmış görevler sekmesi: saat bazlı otomatik uygulama açma, kapatma, kilit ve komut çalıştırma",
          "Mini durum çubuğu: ekranın üst ortasında sürüklenebilir, yarı saydam, tek tıkla sessize alma",
          "Bildirim sesleri ve saate göre açılış karşılaması (Günaydın / İyi günler / İyi akşamlar)",
        ],
      },
      {
        surum: "v3.5.1",
        tarih: "2026-12-25",
        maddeler: [
          "Bas-Konuş (F8) düzeltildi: tuş durumu artık Windows GetAsyncKeyState ile okunuyor, keyboard kütüphanesinin çalışmayan hook'una bağımlı değil",
          "PTT artık arka planda ek thread açmıyor, sorgu başına tek API çağrısı yapıyor",
          "VAD eşiği gerçek mikrofonla kalibre edildi (ortam gürültüsü RMS 116-118, eşik 186)",
        ],
      },
      {
        surum: "v3.5",
        tarih: "2026-12-25",
        maddeler: [
          "Sesli not: \"not al ...\" dediğinizde masaüstündeki Asistan_Notlari.txt dosyasına tarih-saat damgasıyla eklenir",
          "Akıllı hatırlatıcı ve sayaç: \"5 dakika sonra hatırlat ...\" veya \"30 saniye sayaç kur\" ile popup ve sesli uyarı",
          "Pano okuyucu: \"kopyaladığımı oku\" ile panodaki metin seslendirilir",
          "Anlık çeviri: \"ingilizceye çevir\" / \"türkçeye çevir\" ile panodaki metin çevrilip okunur",
          "Sistem durumu: \"sistem durumu\" ile işlemci, bellek ve pil yüzdesi sesli özetlenir",
          "Oyun koruması: kapatma, yeniden başlatma, uyku ve masaüstü komutları kilitlenebilir",
          "Bas-Konuş (F8): yalnızca tuşa basılı tutulduğunda dinler, sessizlikte sıfır işlemci",
          "Yapay zeka: isteğe bağlı Gemini veya Groq API anahtarıyla \"yapay zekaya sor ...\" komutu",
        ],
      },
      {
        surum: "v3.4",
        tarih: "2026-12-25",
        maddeler: [
          "Ultra-hafif arka plan mimarisi: sessizlikte ses tanıma motoruna veri gönderilmiyor (RMS/enerji eşiği)",
          "Pencere sistem tepsisindeyken arayüz tamamen donduruluyor, panel açılınca tek seferde tazeleniyor",
          "İnternet kontrolü 30 saniyede bir yapılıp önbellekleniyor; çevrimiçi modda ağa hiç çıkılmıyor",
          "Mikrofon akışı 16000 Hz / 4096 örnek parçayla okunuyor, dört ayrı after döngüsü tek döngüde birleştirildi",
          "İşlem önceliği BELOW_NORMAL olarak ayarlanıyor (Eco Mode)",
          "Ölçülen tüketim: tepside 15 saniyede 0.031 saniye CPU (~%0.2)",
        ],
      },
      {
        surum: "v3.3",
        tarih: "2026-12-24",
        maddeler: [
          "Tek örnek kilidi kaynaklı bellek ve işlemci tüketimi giderildi (RAM ~68 MB, CPU ~%0.5)",
          "Kapanışta kaynak temizliği ve düşük öncelik sınıfı iyileştirmeleri",
          "Kurulum paketi yeniden derlendi",
        ],
      },
      {
        surum: "v2.0",
        tarih: "2026-12-23",
        maddeler: [
          "Authenticode imzalama altyapısı ve Inno Setup kurulum sihirbazı",
          "Veri dosyaları %APPDATA%\\AsistanPro altına taşındı (Program Files izin hatası giderildi)",
          "Kaçan komut listesi ve tek tıkla geri alma",
          "Menüde yumuşak sayfa geçiş animasyonu",
        ],
      },
      {
        surum: "v1.5",
        tarih: "2026-12-22",
        maddeler: [
          "Çoklu (many-to-many) komut yapısı ve UUID tabanlı kayıtlar",
          "Uyandırma kelimesi zorunluluğu anahtarı",
          "Bulanık eşleştirme ve Türkçe karakter sadeleştirme",
        ],
      },
    ],
    sistem: {
      os: "Windows 10 / 11 (64-bit)",
      mimari: "x64",
      kurulum: "Setup.exe (Inno Setup)",
    },
    renk: "mavi",
    ikon: "mikrofon",
    oneCikan: true,
    eklenme: "2026-12-23",
  },
];

/* Diğer betiklerin güvenle okuyabilmesi için global referans. */
window.PROJELER = PROJELER;
