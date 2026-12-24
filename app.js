/* ============================================================================
   ARDA DEV STUDIO — app.js
   Arama · çoklu filtreleme · sıralama · istatistikler · detay modalları
   · canlı Proje Oluşturucu motoru · localStorage · projeler.js dışa aktarma
   Bağımlılık yok. Modern ES6+.
   ========================================================================== */

(() => {
  "use strict";

  /* -------------------------------------------------------------------------
     SABİTLER
     ------------------------------------------------------------------------- */
  const DEPO_ANAHTARI = "arda_dev_studio_projeler_v1";
  const TEMA_ANAHTARI = "arda_dev_studio_tema_v1";
  const TUMU = "Tümü";

  const KATEGORILER = [
    "Tümü",
    "Yapay Zeka & Ses",
    "Araçlar & Otomasyon",
    "Oyun & Eğlence",
    "Sistem Yardımcıları",
    "Yardımcı Uygulamalar",
  ];

  const RENKLER = {
    mavi: { renk: "#3b82f6", parlak: "rgba(59, 130, 246, 0.30)", yumusak: "rgba(59, 130, 246, 0.14)", cizgi: "rgba(59, 130, 246, 0.42)" },
    mor: { renk: "#a855f7", parlak: "rgba(168, 85, 247, 0.30)", yumusak: "rgba(168, 85, 247, 0.14)", cizgi: "rgba(168, 85, 247, 0.42)" },
    yesil: { renk: "#22c55e", parlak: "rgba(34, 197, 94, 0.30)", yumusak: "rgba(34, 197, 94, 0.14)", cizgi: "rgba(34, 197, 94, 0.42)" },
    turuncu: { renk: "#f59e0b", parlak: "rgba(245, 158, 11, 0.30)", yumusak: "rgba(245, 158, 11, 0.14)", cizgi: "rgba(245, 158, 11, 0.42)" },
    pembe: { renk: "#ec4899", parlak: "rgba(236, 72, 153, 0.30)", yumusak: "rgba(236, 72, 153, 0.14)", cizgi: "rgba(236, 72, 153, 0.42)" },
    camgobegi: { renk: "#06b6d4", parlak: "rgba(6, 182, 212, 0.30)", yumusak: "rgba(6, 182, 212, 0.14)", cizgi: "rgba(6, 182, 212, 0.42)" },
  };

  /* -------------------------------------------------------------------------
     SVG İKONLARI
     ------------------------------------------------------------------------- */
  const IKONLAR = {
    mikrofon:
      '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v3"/><path d="M8.5 21h7"/>',
    terminal:
      '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="m7.5 9.5 2.5 2.5-2.5 2.5"/><path d="M13 15h4"/>',
    oyun:
      '<path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 5.4l-.8 4A3 3 0 0 1 17.2 20c-.9 0-1.7-.4-2.3-1.1L13.6 17h-3.2l-1.3 1.9A3 3 0 0 1 6.8 20a3 3 0 0 1-2.9-2.6l-.8-4A4.5 4.5 0 0 1 7.5 8Z"/><path d="M8 11.5v3M6.5 13h3"/><circle cx="16" cy="12.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="17.8" cy="14.6" r="0.9" fill="currentColor" stroke="none"/>',
    sistem:
      '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/><path d="M7 8h4"/><path d="M7 11h7"/>',
    yapayzeka:
      '<rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3"/><circle cx="10.5" cy="11" r="0.9" fill="currentColor" stroke="none"/><circle cx="13.5" cy="11" r="0.9" fill="currentColor" stroke="none"/>',
    arac:
      '<path d="M14.5 5.5a4.5 4.5 0 0 0 5.9 5.9l-8 8a3 3 0 0 1-4.2-4.2l8-8Z"/><path d="m5 19 2-2"/>',
    kalkan:
      '<path d="M12 3 5 6v6c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    muzik:
      '<circle cx="7" cy="17.5" r="2.5"/><circle cx="17.5" cy="15" r="2.5"/><path d="M9.5 17.5V7l10.5-2.5V15"/>',
    kod:
      '<path d="m8.5 8-4.5 4 4.5 4"/><path d="m15.5 8 4.5 4-4.5 4"/><path d="m13.5 5-3 14"/>',
    bulut:
      '<path d="M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18Z"/>',
    kamera:
      '<path d="M4 8h3l1.5-2h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-8A1.5 1.5 0 0 1 4 8Z"/><circle cx="12" cy="13.5" r="3.2"/>',
    indir:
      '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    bilgi:
      '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.8" r="0.9" fill="currentColor" stroke="none"/>',
    tik: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    pencere:
      '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9h18"/>',
    katman:
      '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
    uyari:
      '<path d="M12 4.5 3.5 19h17L12 4.5Z"/><path d="M12 10v4"/><circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none"/>',
  };

  function ikonCiz(ad, sinif = "") {
    const yol = IKONLAR[ad] || IKONLAR.terminal;
    return `<svg class="${sinif}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${yol}</svg>`;
  }

  /* -------------------------------------------------------------------------
     YARDIMCILAR
     ------------------------------------------------------------------------- */
  function $(secici, kok = document) {
    return kok.querySelector(secici);
  }

  function $$(secici, kok = document) {
    return Array.from(kok.querySelectorAll(secici));
  }

  function kacis(metin) {
    return String(metin == null ? "" : metin)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalize(metin) {
    return String(metin == null ? "" : metin)
      .toLocaleLowerCase("tr-TR")
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/â/g, "a")
      .replace(/î/g, "i")
      .replace(/û/g, "u")
      .replace(/\s+/g, " ")
      .trim();
  }

  function slug(metin) {
    return normalize(metin)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "proje";
  }

  function benzersizId(ad, liste) {
    const taban = slug(ad);
    const mevcut = new Set(liste.map((p) => p.id));
    if (!mevcut.has(taban)) return taban;
    let sayac = 2;
    while (mevcut.has(`${taban}-${sayac}`)) sayac += 1;
    return `${taban}-${sayac}`;
  }

  function bugun() {
    const t = new Date();
    const ay = String(t.getMonth() + 1).padStart(2, "0");
    const gun = String(t.getDate()).padStart(2, "0");
    return `${t.getFullYear()}-${ay}-${gun}`;
  }

  function tarihBicim(metin) {
    if (!metin) return "";
    const parcalar = String(metin).split("-");
    if (parcalar.length !== 3) return String(metin);
    return `${parcalar[2]}.${parcalar[1]}.${parcalar[0]}`;
  }

  function virguldenListe(metin) {
    return String(metin || "")
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
  }

  function renkPaleti(ad) {
    return RENKLER[ad] || RENKLER.mavi;
  }

  function renkDegiskenleri(ad) {
    const p = renkPaleti(ad);
    return `--kart-renk:${p.renk};--kart-parlak:${p.parlak};--kart-yumusak:${p.yumusak};--kart-cizgi:${p.cizgi};--ikon-renk:${p.renk};--ikon-parlak:${p.parlak};`;
  }

  /* -------------------------------------------------------------------------
     DURUM
     ------------------------------------------------------------------------- */
  const durum = {
    projeler: [],
    arama: "",
    kategori: TUMU,
    sirala: "yeni",
    detayId: null,
    detaySekme: "genel",
    duzenlenen: null,
    sonOdak: null,
  };

  /* -------------------------------------------------------------------------
     DEPOLAMA
     ------------------------------------------------------------------------- */
  function varsayilanProjeler() {
    const kaynak = Array.isArray(window.PROJELER) ? window.PROJELER : [];
    return kaynak.map((p) => ({ ...p }));
  }

  function depodanYukle() {
    try {
      const ham = localStorage.getItem(DEPO_ANAHTARI);
      if (!ham) return null;
      const veri = JSON.parse(ham);
      if (!Array.isArray(veri)) return null;
      return veri.filter((p) => p && typeof p === "object" && p.ad);
    } catch (hata) {
      console.warn("Kayıtlı projeler okunamadı:", hata);
      return null;
    }
  }

  function depoyaYaz() {
    try {
      localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(durum.projeler));
      return true;
    } catch (hata) {
      console.warn("Projeler kaydedilemedi:", hata);
      return false;
    }
  }

  /* -------------------------------------------------------------------------
     TEMA
     ------------------------------------------------------------------------- */
  const TEMALAR = ["cyber", "midnight", "light"];

  function temaUygula(ad, kaydet = true) {
    const tema = TEMALAR.includes(ad) ? ad : "cyber";
    document.documentElement.setAttribute("data-tema", tema);
    $$(".tema-btn").forEach((btn) => {
      const aktif = btn.dataset.tema === tema;
      btn.classList.toggle("aktif", aktif);
      btn.setAttribute("aria-pressed", aktif ? "true" : "false");
    });
    const meta = $('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", tema === "light" ? "#f4f6fb" : tema === "midnight" ? "#060b1a" : "#07090d");
    }
    if (kaydet) {
      try {
        localStorage.setItem(TEMA_ANAHTARI, tema);
      } catch (hata) {
        /* sessizce yoksay */
      }
    }
  }

  function temaBaslat() {
    let kayitli = null;
    try {
      kayitli = localStorage.getItem(TEMA_ANAHTARI);
    } catch (hata) {
      kayitli = null;
    }
    temaUygula(kayitli || "cyber", false);
  }

  /* -------------------------------------------------------------------------
     TOAST
     ------------------------------------------------------------------------- */
  let toastZaman = null;

  function toast(metin) {
    const kutu = $("#toast");
    if (!kutu) return;
    kutu.textContent = metin;
    kutu.hidden = false;
    kutu.classList.remove("kapaniyor");
    clearTimeout(toastZaman);
    toastZaman = setTimeout(() => {
      kutu.classList.add("kapaniyor");
      setTimeout(() => {
        kutu.hidden = true;
        kutu.classList.remove("kapaniyor");
      }, 240);
    }, 3200);
  }

  /* -------------------------------------------------------------------------
     FİLTRELEME / SIRALAMA
     ------------------------------------------------------------------------- */
  function aramaHavuzu(proje) {
    return normalize(
      [
        proje.ad,
        proje.surum,
        proje.kategori,
        proje.kisaAciklama,
        proje.detayliAciklama,
        (proje.etiketler || []).join(" "),
        (proje.ozellikler || []).join(" "),
        (proje.sistem && proje.sistem.os) || "",
      ].join(" ")
    );
  }

  function filtrele() {
    const terim = normalize(durum.arama);
    return durum.projeler.filter((proje) => {
      if (durum.kategori !== TUMU && proje.kategori !== durum.kategori) return false;
      if (!terim) return true;
      return aramaHavuzu(proje).includes(terim);
    });
  }

  function sirala(liste) {
    const kopya = liste.slice();
    if (durum.sirala === "isim") {
      kopya.sort((a, b) => String(a.ad).localeCompare(String(b.ad), "tr"));
    } else if (durum.sirala === "oneCikan") {
      kopya.sort((a, b) => {
        const fark = Number(Boolean(b.oneCikan)) - Number(Boolean(a.oneCikan));
        if (fark !== 0) return fark;
        return String(b.eklenme || "").localeCompare(String(a.eklenme || ""));
      });
    } else {
      kopya.sort((a, b) => String(b.eklenme || "").localeCompare(String(a.eklenme || "")));
    }
    return kopya;
  }

  /* -------------------------------------------------------------------------
     VİTRİN
     ------------------------------------------------------------------------- */
  function vitrinCiz() {
    const kap = $("#vitrin");
    if (!kap) return;

    const aday =
      durum.projeler.find((p) => p.oneCikan) ||
      durum.projeler[0] ||
      null;

    if (!aday) {
      kap.innerHTML = "";
      return;
    }

    const palet = renkPaleti(aday.renk);
    const sistem = aday.sistem || {};

    kap.innerHTML = `
      <article class="vitrin-kart" style="${renkDegiskenleri(aday.renk)}">
        <div class="vitrin-ic">
          <div class="vitrin-sol">
            <span class="vitrin-rozet"><span class="nabiz"></span>Öne Çıkan Yazılım</span>
            <h1 class="vitrin-baslik">
              ${kacis(aday.ad)}
              <span class="surum">${kacis(aday.surum)}</span>
            </h1>
            <p class="vitrin-aciklama">${kacis(aday.kisaAciklama)}</p>
            <div class="vitrin-meta">
              <span class="meta-cip">${ikonCiz("pencere")}${kacis(sistem.os || "Windows 10 / 11")}</span>
              <span class="meta-cip">${ikonCiz("katman")}${kacis(aday.kategori)}</span>
              <span class="meta-cip">${ikonCiz("indir")}${kacis(aday.boyut)}</span>
            </div>
            <div class="vitrin-eylemler">
              <button type="button" class="btn btn-birincil" data-indir="${kacis(aday.id)}">
                ${ikonCiz("indir")}Hemen İndir (Setup)
              </button>
              <button type="button" class="btn btn-hayalet" data-detay="${kacis(aday.id)}">
                ${ikonCiz("bilgi")}Özellikleri İncele
              </button>
            </div>
          </div>
          <div class="vitrin-sag">
            <div class="vitrin-ikon-kap" style="--ikon-renk:${palet.renk};--ikon-parlak:${palet.parlak}">
              ${ikonCiz(aday.ikon || "terminal")}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* -------------------------------------------------------------------------
     İSTATİSTİK ŞERİDİ
     ------------------------------------------------------------------------- */
  function istatistikCiz() {
    const kap = $("#istatistikler");
    if (!kap) return;

    const toplam = durum.projeler.length;
    const kartlar = [
      {
        ikon: "katman",
        deger: String(toplam),
        etiket: toplam === 1 ? "Toplam Uygulama" : "Toplam Uygulama",
      },
      { ikon: "kalkan", deger: "%100", etiket: "Ücretsiz & Reklamsız" },
      { ikon: "indir", deger: "Setup", etiket: "Doğrudan Kurulum" },
    ];

    kap.innerHTML = kartlar
      .map(
        (k) => `
        <div class="istatistik-kart">
          <span class="istatistik-ikon">${ikonCiz(k.ikon)}</span>
          <div class="istatistik-metin">
            <div class="istatistik-deger">${kacis(k.deger)}</div>
            <div class="istatistik-etiket">${kacis(k.etiket)}</div>
          </div>
        </div>`
      )
      .join("");
  }

  /* -------------------------------------------------------------------------
     KATEGORİ SEKMELERİ
     ------------------------------------------------------------------------- */
  function kategoriCiz() {
    const kap = $("#kategori-sekmeleri");
    if (!kap) return;

    const sayilar = new Map();
    sayilar.set(TUMU, durum.projeler.length);
    durum.projeler.forEach((p) => {
      const k = p.kategori || "Diğer";
      sayilar.set(k, (sayilar.get(k) || 0) + 1);
    });

    const kategoriler = KATEGORILER.filter((k) => k === TUMU || sayilar.has(k));
    durum.projeler.forEach((p) => {
      if (p.kategori && !kategoriler.includes(p.kategori)) kategoriler.push(p.kategori);
    });

    kap.innerHTML = kategoriler
      .map((k) => {
        const sayi = sayilar.get(k) || 0;
        const aktif = durum.kategori === k;
        return `<button type="button" class="kategori-sekme${aktif ? " aktif" : ""}" role="tab"
                  aria-selected="${aktif}" data-kategori="${kacis(k)}">
                  ${kacis(k)}<span class="sekme-sayi">${sayi}</span>
                </button>`;
      })
      .join("");
  }

  /* -------------------------------------------------------------------------
     KART
     ------------------------------------------------------------------------- */
  function kartHtml(proje, ekSinif = "") {
    const palet = renkPaleti(proje.renk);
    const cipler = (proje.ozellikler || []).slice(0, 3);
    const etiketler = (proje.etiketler || []).slice(0, 2);

    return `
      <article class="kart ${ekSinif}" style="${renkDegiskenleri(proje.renk)}" data-kart-id="${kacis(proje.id)}">
        <div class="kart-ust">
          <span class="kart-ikon">${ikonCiz(proje.ikon || "terminal")}</span>
          <div class="kart-rozetler">
            ${proje.oneCikan ? '<span class="rozet rozet-onecikan">Öne Çıkan</span>' : ""}
            <span class="rozet rozet-surum">${kacis(proje.surum)}</span>
            <span class="rozet">${kacis(proje.boyut)}</span>
          </div>
        </div>
        <div class="kart-kategori" style="color:${palet.renk}">${kacis(proje.kategori)}</div>
        <h3 class="kart-ad">${kacis(proje.ad)}</h3>
        <p class="kart-aciklama">${kacis(proje.kisaAciklama)}</p>
        <div class="kart-cipler">
          ${cipler.map((c) => `<span class="cip" title="${kacis(c)}">${kacis(c)}</span>`).join("")}
          ${etiketler.map((t) => `<span class="cip" title="${kacis(t)}">#${kacis(t)}</span>`).join("")}
        </div>
        <div class="kart-eylemler">
          <button type="button" class="btn btn-hayalet" data-detay="${kacis(proje.id)}">Detaylar</button>
          <button type="button" class="btn btn-indir" data-indir="${kacis(proje.id)}">${ikonCiz("indir")}İndir</button>
        </div>
      </article>
    `;
  }

  function izgaraCiz() {
    const kap = $("#uygulama-izgara");
    const bos = $("#bos-durum");
    const bilgi = $("#sonuc-bilgi");
    if (!kap) return;

    const liste = sirala(filtrele());

    if (bilgi) {
      const parcalar = [];
      parcalar.push(`${liste.length} uygulama`);
      if (durum.kategori !== TUMU) parcalar.push(`kategori: ${durum.kategori}`);
      if (durum.arama.trim()) parcalar.push(`arama: "${durum.arama.trim()}"`);
      bilgi.textContent = parcalar.join(" · ");
    }

    if (!liste.length) {
      kap.innerHTML = "";
      if (bos) bos.hidden = false;
      return;
    }

    if (bos) bos.hidden = true;
    kap.innerHTML = liste
      .map((p, i) => kartHtml(p).replace('class="kart "', `class="kart" style="animation-delay:${Math.min(i * 45, 320)}ms;"`))
      .join("");
  }

  /* -------------------------------------------------------------------------
     TÜMÜNÜ ÇİZ
     ------------------------------------------------------------------------- */
  function ciz() {
    vitrinCiz();
    istatistikCiz();
    kategoriCiz();
    izgaraCiz();
  }

  /* -------------------------------------------------------------------------
     İNDİRME
     ------------------------------------------------------------------------- */
  function projeBul(id) {
    return durum.projeler.find((p) => p.id === id) || null;
  }

  function dosyaAdi(yol) {
    const temiz = String(yol || "").split("?")[0].split("#")[0];
    const parcalar = temiz.split("/");
    return parcalar[parcalar.length - 1] || "setup.exe";
  }

  function indir(id) {
    const proje = projeBul(id);
    if (!proje) return;

    const yol = proje.dosya || "";
    if (!yol) {
      toast("Bu proje için indirme bağlantısı tanımlı değil.");
      return;
    }

    const bag = document.createElement("a");
    bag.href = yol;
    bag.download = dosyaAdi(yol);
    bag.rel = "noopener";
    bag.style.display = "none";
    document.body.appendChild(bag);
    bag.click();
    document.body.removeChild(bag);

    bildirimGoster(dosyaAdi(yol));
  }

  let bildirimZaman = null;

  function bildirimGoster(ad) {
    const kutu = $("#indirme-bildirimi");
    if (!kutu) return;
    const etiket = $("#bildirim-dosya");
    if (etiket) etiket.textContent = ad;
    kutu.hidden = false;
    kutu.classList.remove("kapaniyor");
    clearTimeout(bildirimZaman);
    bildirimZaman = setTimeout(bildirimKapat, 16000);
  }

  function bildirimKapat() {
    const kutu = $("#indirme-bildirimi");
    if (!kutu || kutu.hidden) return;
    clearTimeout(bildirimZaman);
    kutu.classList.add("kapaniyor");
    setTimeout(() => {
      kutu.hidden = true;
      kutu.classList.remove("kapaniyor");
    }, 240);
  }

  /* -------------------------------------------------------------------------
     MODAL YÖNETİMİ
     ------------------------------------------------------------------------- */
  function modalAc(katman) {
    if (!katman) return;
    durum.sonOdak = document.activeElement;
    katman.hidden = false;
    document.body.classList.add("kilitli");
    const odaklanacak = katman.querySelector(".modal");
    if (odaklanacak) {
      odaklanacak.focus({ preventScroll: true });
    }
  }

  function modalKapat(katman) {
    if (!katman || katman.hidden) return;
    katman.hidden = true;
    if (!$$(".modal-katman").some((k) => !k.hidden)) {
      document.body.classList.remove("kilitli");
    }
    if (durum.sonOdak && typeof durum.sonOdak.focus === "function") {
      durum.sonOdak.focus({ preventScroll: true });
    }
  }

  /* -------------------------------------------------------------------------
     YÖNETİCİ ŞİFRE KAPISI
     Şifre düz metin olarak tutulmaz; yalnızca tuzlanmış SHA-256 özeti saklanır.
     ------------------------------------------------------------------------- */
  const YONETICI_TUZ = "arda-dev-studio::yonetici::v1::";
  const YONETICI_OZET =
    "31f3162e02ae55de1669b08fec76a17b138943e585b0561668fcab6235a192b4";
  const YONETICI_DENEME_SINIRI = 5;
  const YONETICI_KILIT_MS = 30000;

  const yoneticiDurum = { deneme: 0, kilitBitis: 0, sayac: null };

  function sha256Hex(metin) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));

    const baytlar = [];
    for (let i = 0; i < metin.length; i += 1) {
      let kod = metin.charCodeAt(i);
      if (kod < 0x80) {
        baytlar.push(kod);
      } else if (kod < 0x800) {
        baytlar.push(0xc0 | (kod >> 6), 0x80 | (kod & 63));
      } else if (kod >= 0xd800 && kod <= 0xdbff && i + 1 < metin.length) {
        const dusuk = metin.charCodeAt(i + 1);
        kod = 0x10000 + ((kod - 0xd800) << 10) + (dusuk - 0xdc00);
        i += 1;
        baytlar.push(
          0xf0 | (kod >> 18),
          0x80 | ((kod >> 12) & 63),
          0x80 | ((kod >> 6) & 63),
          0x80 | (kod & 63)
        );
      } else {
        baytlar.push(0xe0 | (kod >> 12), 0x80 | ((kod >> 6) & 63), 0x80 | (kod & 63));
      }
    }

    const bitUzunluk = baytlar.length * 8;
    const yuksek = Math.floor(bitUzunluk / 0x100000000);
    const dusukBit = bitUzunluk >>> 0;
    baytlar.push(0x80);
    while (baytlar.length % 64 !== 56) baytlar.push(0);
    baytlar.push(
      (yuksek >>> 24) & 0xff,
      (yuksek >>> 16) & 0xff,
      (yuksek >>> 8) & 0xff,
      yuksek & 0xff,
      (dusukBit >>> 24) & 0xff,
      (dusukBit >>> 16) & 0xff,
      (dusukBit >>> 8) & 0xff,
      dusukBit & 0xff
    );

    let H = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    const w = new Array(64);

    for (let ofs = 0; ofs < baytlar.length; ofs += 64) {
      for (let i = 0; i < 16; i += 1) {
        const j = ofs + i * 4;
        w[i] =
          (baytlar[j] << 24) | (baytlar[j + 1] << 16) | (baytlar[j + 2] << 8) | baytlar[j + 3];
      }
      for (let i = 16; i < 64; i += 1) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }

      let a = H[0];
      let b = H[1];
      let c = H[2];
      let d = H[3];
      let e = H[4];
      let f = H[5];
      let g = H[6];
      let h = H[7];

      for (let i = 0; i < 64; i += 1) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) | 0;
        h = g;
        g = f;
        f = e;
        e = (d + t1) | 0;
        d = c;
        c = b;
        b = a;
        a = (t1 + t2) | 0;
      }

      H = [
        (H[0] + a) | 0,
        (H[1] + b) | 0,
        (H[2] + c) | 0,
        (H[3] + d) | 0,
        (H[4] + e) | 0,
        (H[5] + f) | 0,
        (H[6] + g) | 0,
        (H[7] + h) | 0,
      ];
    }

    return H.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
  }

  function yoneticiDogrula(sifre) {
    if (typeof sifre !== "string" || !sifre) return false;
    return sha256Hex(YONETICI_TUZ + sifre) === YONETICI_OZET;
  }

  function yoneticiHataGoster(mesaj) {
    const hata = $("#yonetici-giris-hata");
    const kutu = $(".yonetici-giris");
    if (hata) {
      hata.textContent = mesaj;
      hata.hidden = false;
    }
    if (kutu) {
      kutu.classList.remove("sarsinti");
      void kutu.offsetWidth;
      kutu.classList.add("sarsinti");
      setTimeout(() => kutu.classList.remove("sarsinti"), 460);
    }
  }

  function yoneticiKilidiBaslat() {
    const btn = $("#yonetici-giris-btn");
    const giris = $("#yonetici-sifre");
    const kalanSaniye = () => Math.max(0, Math.ceil((yoneticiDurum.kilitBitis - Date.now()) / 1000));

    if (yoneticiDurum.sayac) clearInterval(yoneticiDurum.sayac);
    if (btn) btn.disabled = true;
    if (giris) giris.disabled = true;

    const tik = () => {
      const kalan = kalanSaniye();
      if (kalan > 0) {
        yoneticiHataGoster(`Çok fazla hatalı deneme. ${kalan} saniye sonra tekrar deneyin.`);
        return;
      }
      clearInterval(yoneticiDurum.sayac);
      yoneticiDurum.sayac = null;
      yoneticiDurum.deneme = 0;
      yoneticiDurum.kilitBitis = 0;
      if (btn) btn.disabled = false;
      if (giris) {
        giris.disabled = false;
        giris.focus();
      }
      const hata = $("#yonetici-giris-hata");
      if (hata) hata.hidden = true;
    };

    tik();
    yoneticiDurum.sayac = setInterval(tik, 500);
  }

  function yoneticiKapisiAc() {
    const katman = $("#yonetici-giris-modal");
    if (!katman) return;
    const hata = $("#yonetici-giris-hata");
    const giris = $("#yonetici-sifre");
    const goz = $("#sifre-goz");
    if (hata) {
      hata.hidden = true;
      hata.textContent = "";
    }
    if (giris) {
      giris.value = "";
      giris.type = "password";
      giris.disabled = false;
    }
    if (goz) goz.setAttribute("aria-pressed", "false");
    const btn = $("#yonetici-giris-btn");
    if (btn) btn.disabled = false;
    modalAc(katman);
    if (giris) setTimeout(() => giris.focus(), 80);
  }

  function yoneticiKapisiKapat() {
    modalKapat($("#yonetici-giris-modal"));
    const giris = $("#yonetici-sifre");
    if (giris) giris.value = "";
  }

  function yoneticiPaneliAc() {
    yoneticiKapisiKapat();
    formSifirla();
    modalAc($("#olusturucu-modal"));
    const ad = $("#f-ad");
    if (ad) setTimeout(() => ad.focus(), 60);
  }

  function yoneticiGirisBaglan() {
    const form = $("#yonetici-giris-form");
    const giris = $("#yonetici-sifre");
    const goz = $("#sifre-goz");

    if (goz && giris) {
      goz.addEventListener("click", () => {
        const acik = giris.type === "text";
        giris.type = acik ? "password" : "text";
        goz.setAttribute("aria-pressed", acik ? "false" : "true");
        goz.setAttribute("aria-label", acik ? "Şifreyi göster" : "Şifreyi gizle");
        giris.focus();
      });
    }

    if (!form) return;
    form.addEventListener("submit", (olay) => {
      olay.preventDefault();
      if (yoneticiDurum.kilitBitis > Date.now()) {
        yoneticiKilidiBaslat();
        return;
      }
      const deger = giris ? giris.value : "";
      if (!deger) {
        yoneticiHataGoster("Şifre girin.");
        if (giris) giris.focus();
        return;
      }
      if (yoneticiDogrula(deger)) {
        yoneticiDurum.deneme = 0;
        yoneticiDurum.kilitBitis = 0;
        if (yoneticiDurum.sayac) {
          clearInterval(yoneticiDurum.sayac);
          yoneticiDurum.sayac = null;
        }
        if (giris) giris.value = "";
        yoneticiPaneliAc();
        return;
      }

      yoneticiDurum.deneme += 1;
      if (giris) {
        giris.value = "";
        giris.focus();
      }
      if (yoneticiDurum.deneme >= YONETICI_DENEME_SINIRI) {
        yoneticiDurum.kilitBitis = Date.now() + YONETICI_KILIT_MS;
        yoneticiKilidiBaslat();
        return;
      }
      const kalanHak = YONETICI_DENEME_SINIRI - yoneticiDurum.deneme;
      yoneticiHataGoster(`Hatalı şifre. ${kalanHak} deneme hakkınız kaldı.`);
    });
  }

  /* -------------------------------------------------------------------------
     DETAY MODALI
     ------------------------------------------------------------------------- */
  function detayAc(id) {
    const proje = projeBul(id);
    if (!proje) return;
    durum.detayId = id;
    durum.detaySekme = "genel";
    detayCiz();
    modalAc($("#detay-modal"));
  }

  function detayCiz() {
    const proje = projeBul(durum.detayId);
    const kap = $("#detay-icerik");
    if (!proje || !kap) return;

    const palet = renkPaleti(proje.renk);
    const sistem = proje.sistem || {};
    const notlar = Array.isArray(proje.surumNotlari) ? proje.surumNotlari : [];
    const ozellikler = Array.isArray(proje.ozellikler) ? proje.ozellikler : [];

    const sekmeDugmeleri = [
      { anahtar: "genel", etiket: "Genel Bakış" },
      { anahtar: "notlar", etiket: "Sürüm Notları" },
      { anahtar: "kurulum", etiket: "Kurulum Rehberi" },
    ]
      .map(
        (s) => `<button type="button" class="detay-sekme${durum.detaySekme === s.anahtar ? " aktif" : ""}"
                  role="tab" aria-selected="${durum.detaySekme === s.anahtar}" data-sekme="${s.anahtar}">
                  ${s.etiket}
                </button>`
      )
      .join("");

    const genelPanel = `
      <div class="detay-panel" data-panel="genel" ${durum.detaySekme === "genel" ? "" : "hidden"}>
        <h4 class="detay-bolum-baslik">Açıklama</h4>
        <p class="detay-metin">${kacis(proje.detayliAciklama || proje.kisaAciklama)}</p>

        <h4 class="detay-bolum-baslik">Özellikler</h4>
        ${
          ozellikler.length
            ? `<ul class="ozellik-listesi">
                 ${ozellikler
                   .map(
                     (o) => `<li><span class="ozellik-tik">${ikonCiz("tik")}</span><span>${kacis(o)}</span></li>`
                   )
                   .join("")}
               </ul>`
            : '<p class="detay-metin">Bu sürüm için özellik listesi girilmemiş.</p>'
        }

        <h4 class="detay-bolum-baslik">Sistem Gereksinimleri</h4>
        <div class="sistem-izgara">
          <div class="sistem-kutu">
            <div class="sistem-etiket">İşletim Sistemi</div>
            <div class="sistem-deger">${kacis(sistem.os || "Windows 10 / 11")}</div>
          </div>
          <div class="sistem-kutu">
            <div class="sistem-etiket">Mimari</div>
            <div class="sistem-deger">${kacis(sistem.mimari || "64-bit (x64)")}</div>
          </div>
          <div class="sistem-kutu">
            <div class="sistem-etiket">Kurulum Türü</div>
            <div class="sistem-deger">${kacis(sistem.kurulum || "Setup.exe")}</div>
          </div>
          <div class="sistem-kutu">
            <div class="sistem-etiket">Dosya Boyutu</div>
            <div class="sistem-deger">${kacis(proje.boyut)}</div>
          </div>
        </div>
      </div>
    `;

    const notlarPanel = `
      <div class="detay-panel" data-panel="notlar" ${durum.detaySekme === "notlar" ? "" : "hidden"}>
        <h4 class="detay-bolum-baslik">Sürüm Notları (Changelog)</h4>
        ${
          notlar.length
            ? `<div class="changelog">
                 ${notlar
                   .map(
                     (n) => `
                   <div class="changelog-kayit">
                     <div class="changelog-ust">
                       <span class="changelog-surum">${kacis(n.surum || proje.surum)}</span>
                       <span class="changelog-tarih">${kacis(tarihBicim(n.tarih))}</span>
                     </div>
                     <ul class="changelog-maddeler">
                       ${(n.maddeler || []).map((m) => `<li>${kacis(m)}</li>`).join("")}
                     </ul>
                   </div>`
                   )
                   .join("")}
               </div>`
            : '<p class="detay-metin">Bu sürüm için not girilmemiş.</p>'
        }
      </div>
    `;

    const kurulumPanel = `
      <div class="detay-panel" data-panel="kurulum" ${durum.detaySekme === "kurulum" ? "" : "hidden"}>
        <h4 class="detay-bolum-baslik">Adım Adım Kurulum</h4>
        <ol class="adim-listesi">
          <li><span class="adim-sayi">1</span><span><strong>Setup dosyasını indirin.</strong> Aşağıdaki "Setup Dosyasını İndir" butonuna basın; dosya varsayılan indirme klasörünüze kaydedilir.</span></li>
          <li><span class="adim-sayi">2</span><span><strong>Dosyayı çalıştırın.</strong> İndirilen <code>${kacis(dosyaAdi(proje.dosya))}</code> dosyasına çift tıklayın.</span></li>
          <li><span class="adim-sayi">3</span><span><strong>SmartScreen uyarısını geçin.</strong> Uyarı çıkarsa "Ek bilgi" → "Yine de çalıştır" adımlarını izleyin.</span></li>
          <li><span class="adim-sayi">4</span><span><strong>Sihirbazı tamamlayın.</strong> Kurulum dizinini seçin, masaüstü kısayolu seçeneğini işaretleyin ve "Kur" butonuna basın.</span></li>
          <li><span class="adim-sayi">5</span><span><strong>Uygulamayı başlatın.</strong> Kurulum sonunda "Şimdi başlat" seçeneği işaretliyse uygulama otomatik açılır.</span></li>
        </ol>

        <div class="smartscreen-kutu">
          <span class="uyari-ikon">${ikonCiz("uyari")}</span>
          <p><strong>Windows SmartScreen bilgisi:</strong> İmzasız veya yeni yayınlanmış kurulum dosyalarında Windows
          "Kişisel bilgisayarınızı korudu" uyarısı gösterebilir. Bu bir hata değildir.
          <strong>"Ek bilgi"</strong> yazısına tıklayıp <strong>"Yine de çalıştır"</strong> butonuna basarak kuruluma devam edebilirsiniz.</p>
        </div>
      </div>
    `;

    kap.innerHTML = `
      <div class="detay-ust" style="${renkDegiskenleri(proje.renk)}">
        <div class="detay-ust-ic">
          <span class="detay-ikon">${ikonCiz(proje.ikon || "terminal")}</span>
          <div class="detay-baslik-kap">
            <h2 class="detay-baslik" id="detay-baslik">
              ${kacis(proje.ad)}
              <span class="rozet rozet-surum" style="color:${palet.renk};background:${palet.yumusak};border-color:${palet.cizgi}">${kacis(proje.surum)}</span>
            </h2>
            <p class="detay-alt">${kacis(proje.kisaAciklama)}</p>
            <div class="detay-rozetler">
              <span class="rozet">${kacis(proje.kategori)}</span>
              <span class="rozet">${kacis(proje.boyut)}</span>
              <span class="rozet">${kacis(sistem.os || "Windows 10 / 11")}</span>
              ${proje.oneCikan ? '<span class="rozet rozet-onecikan">Öne Çıkan</span>' : ""}
            </div>
          </div>
        </div>
      </div>

      <div class="detay-sekmeler" role="tablist" aria-label="Detay sekmeleri">${sekmeDugmeleri}</div>

      ${genelPanel}
      ${notlarPanel}
      ${kurulumPanel}

      <div class="detay-eylemler">
        <button type="button" class="btn btn-birincil" data-indir="${kacis(proje.id)}">
          ${ikonCiz("indir")}Setup Dosyasını İndir
        </button>
        <button type="button" class="btn btn-hayalet" data-kapat="detay">Kapat</button>
        <span class="detay-boyut">${kacis(proje.boyut)} · ${kacis(dosyaAdi(proje.dosya))}</span>
      </div>
    `;
  }

  function detaySekmeDegistir(anahtar) {
    durum.detaySekme = anahtar;
    $$("#detay-icerik .detay-sekme").forEach((btn) => {
      const aktif = btn.dataset.sekme === anahtar;
      btn.classList.toggle("aktif", aktif);
      btn.setAttribute("aria-selected", aktif ? "true" : "false");
    });
    $$("#detay-icerik .detay-panel").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== anahtar;
    });
  }

  /* -------------------------------------------------------------------------
     PROJE OLUŞTURUCU
     ------------------------------------------------------------------------- */
  const formAlanlari = [
    "ad",
    "surum",
    "kategori",
    "boyut",
    "dosya",
    "kisaAciklama",
    "detayliAciklama",
    "ozellikler",
    "surumNotlari",
    "etiketler",
    "ikon",
    "renk",
    "oneCikan",
  ];

  /* Form alanı adı -> DOM kimliği eşlemesi.
     Kimlikler kısaltılmış olduğu için (f-kisa, f-detayli, f-notlar, f-onecikan)
     doğrudan "f-" + ad üretmek yanlış alan okumaya yol açıyordu. */
  const ALAN_IDLERI = {
    ad: "f-ad",
    surum: "f-surum",
    kategori: "f-kategori",
    boyut: "f-boyut",
    dosya: "f-dosya",
    kisaAciklama: "f-kisa",
    detayliAciklama: "f-detayli",
    ozellikler: "f-ozellikler",
    surumNotlari: "f-notlar",
    etiketler: "f-etiketler",
    ikon: "f-ikon",
    renk: "f-renk",
    oneCikan: "f-onecikan",
  };

  function formDegerleri() {
    const veri = {};
    formAlanlari.forEach((ad) => {
      const alan = document.getElementById(ALAN_IDLERI[ad] || `f-${ad}`);
      if (!alan) return;
      if (alan.type === "checkbox") {
        veri[ad] = alan.checked;
      } else {
        veri[ad] = alan.value;
      }
    });
    return veri;
  }

  function formdanProje(veri, id) {
    const ozellikler = virguldenListe(veri.ozellikler);
    const notlar = virguldenListe(veri.surumNotlari);
    const etiketler = virguldenListe(veri.etiketler);

    return {
      id: id || benzersizId(veri.ad, durum.projeler),
      ad: veri.ad.trim(),
      surum: veri.surum.trim(),
      kategori: veri.kategori,
      boyut: veri.boyut.trim(),
      dosya: veri.dosya.trim(),
      kisaAciklama: veri.kisaAciklama.trim(),
      detayliAciklama: veri.detayliAciklama.trim() || veri.kisaAciklama.trim(),
      ozellikler,
      etiketler,
      surumNotlari: notlar.length
        ? [{ surum: veri.surum.trim(), tarih: bugun(), maddeler: notlar }]
        : [],
      sistem: { os: "Windows 10 / 11 (64-bit)", mimari: "x64", kurulum: "Setup.exe" },
      renk: veri.renk || "mavi",
      ikon: veri.ikon || "terminal",
      oneCikan: Boolean(veri.oneCikan),
      eklenme: bugun(),
    };
  }

  function onizlemeCiz() {
    const kap = $("#onizleme");
    if (!kap) return;
    const veri = formDegerleri();

    const gecici = {
      id: "onizleme",
      ad: veri.ad.trim() || "Uygulama Adı",
      surum: veri.surum.trim() || "v1.0",
      kategori: veri.kategori || "Araçlar & Otomasyon",
      boyut: veri.boyut.trim() || "0 MB",
      dosya: veri.dosya.trim() || "indir/Setup.exe",
      kisaAciklama:
        veri.kisaAciklama.trim() ||
        "Kısa açıklama burada görünecek. Formu doldurdukça kart canlı olarak güncellenir.",
      ozellikler: virguldenListe(veri.ozellikler).slice(0, 3),
      etiketler: virguldenListe(veri.etiketler).slice(0, 2),
      renk: veri.renk || "mavi",
      ikon: veri.ikon || "terminal",
      oneCikan: Boolean(veri.oneCikan),
    };

    kap.innerHTML = kartHtml(gecici);
    const sayac = $("#kisa-sayac");
    if (sayac) sayac.textContent = String(veri.kisaAciklama.length);
  }

  function formUyari(metin) {
    const kutu = $("#form-uyari");
    if (!kutu) return;
    if (!metin) {
      kutu.hidden = true;
      kutu.textContent = "";
      return;
    }
    kutu.hidden = false;
    kutu.textContent = metin;
  }

  function formDogrula(veri) {
    if (!veri.ad.trim()) return "Uygulama adı zorunludur.";
    if (!veri.surum.trim()) return "Sürüm alanı zorunludur (örn: v1.0).";
    if (!veri.boyut.trim()) return "Dosya boyutu zorunludur (örn: 45 MB).";
    if (!veri.dosya.trim()) return "Setup dosya yolu zorunludur (örn: indir/Setup.exe).";
    if (!veri.kisaAciklama.trim()) return "Kısa açıklama zorunludur.";
    if (veri.kisaAciklama.trim().length > 180) return "Kısa açıklama 180 karakteri aşamaz.";
    return "";
  }

  function formSifirla() {
    const form = $("#proje-form");
    if (!form) return;
    form.reset();
    durum.duzenlenen = null;
    const renk = $("#f-renk");
    if (renk) renk.value = "mavi";
    $$(".renk-nokta").forEach((n) => n.setAttribute("aria-checked", n.dataset.renk === "mavi" ? "true" : "false"));
    formUyari("");
    onizlemeCiz();
  }

  function listeyeEkle() {
    const veri = formDegerleri();
    const hata = formDogrula(veri);
    if (hata) {
      formUyari(hata);
      return;
    }
    formUyari("");

    const proje = formdanProje(veri, durum.duzenlenen);
    if (durum.duzenlenen) {
      const indeks = durum.projeler.findIndex((p) => p.id === durum.duzenlenen);
      if (indeks >= 0) {
        proje.eklenme = durum.projeler[indeks].eklenme || proje.eklenme;
        durum.projeler[indeks] = proje;
      } else {
        durum.projeler.unshift(proje);
      }
      toast(`"${proje.ad}" güncellendi.`);
    } else {
      durum.projeler.unshift(proje);
      toast(`"${proje.ad}" listeye eklendi.`);
    }

    const kaydedildi = depoyaYaz();
    if (!kaydedildi) {
      toast("Uyarı: tarayıcı depolamasına yazılamadı, değişiklik yalnızca bu oturumda geçerli.");
    }

    ciz();
    formSifirla();
    modalKapat($("#olusturucu-modal"));
    const kart = document.querySelector(`[data-kart-id="${proje.id}"]`);
    if (kart) {
      kart.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function projelerJsMetni(liste) {
    const govde = JSON.stringify(liste, null, 2);
    return `/* ============================================================================
   ARDA DEV STUDIO — Proje Verisi
   ----------------------------------------------------------------------------
   Bu dosya "Proje Oluşturucu Sihirbazı" tarafından dışa aktarıldı.
   Dışa aktarma tarihi: ${new Date().toLocaleString("tr-TR")}
   Toplam proje: ${liste.length}

   Kullanım: Bu dosyayı projedeki projeler.js ile değiştirin.
   ========================================================================== */

const PROJELER = ${govde};

/* Diğer betiklerin güvenle okuyabilmesi için global referans. */
window.PROJELER = PROJELER;
`;
  }

  function projelerJsIndir() {
    const metin = projelerJsMetni(durum.projeler);
    const blob = new Blob([metin], { type: "text/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const bag = document.createElement("a");
    bag.href = url;
    bag.download = "projeler.js";
    bag.style.display = "none";
    document.body.appendChild(bag);
    bag.click();
    document.body.removeChild(bag);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(`projeler.js indirildi — ${durum.projeler.length} proje içeriyor.`);
  }

  function varsayilanaDon() {
    const onay = window.confirm(
      "Tarayıcıda kayıtlı tüm değişiklikler silinecek ve projeler.js dosyasındaki başlangıç verileri geri yüklenecek. Devam edilsin mi?"
    );
    if (!onay) return;
    try {
      localStorage.removeItem(DEPO_ANAHTARI);
    } catch (hata) {
      /* yoksay */
    }
    durum.projeler = varsayilanProjeler();
    ciz();
    formSifirla();
    toast("Varsayılan proje listesine dönüldü.");
  }

  /* -------------------------------------------------------------------------
     OLAY BAĞLAMA
     ------------------------------------------------------------------------- */
  function olaylariBagla() {
    /* Tema */
    $$(".tema-btn").forEach((btn) => {
      btn.addEventListener("click", () => temaUygula(btn.dataset.tema));
    });

    /* Arama */
    const arama = $("#arama");
    const temizle = $("#arama-temizle");
    if (arama) {
      arama.addEventListener("input", () => {
        durum.arama = arama.value;
        if (temizle) temizle.hidden = !arama.value;
        izgaraCiz();
      });
      arama.addEventListener("keydown", (olay) => {
        if (olay.key === "Escape") {
          arama.value = "";
          durum.arama = "";
          if (temizle) temizle.hidden = true;
          izgaraCiz();
          arama.blur();
        }
      });
    }
    if (temizle) {
      temizle.addEventListener("click", () => {
        if (arama) {
          arama.value = "";
          arama.focus();
        }
        durum.arama = "";
        temizle.hidden = true;
        izgaraCiz();
      });
    }

    /* Kategori sekmeleri (delegasyon) */
    const sekmeler = $("#kategori-sekmeleri");
    if (sekmeler) {
      sekmeler.addEventListener("click", (olay) => {
        const btn = olay.target.closest("[data-kategori]");
        if (!btn) return;
        durum.kategori = btn.dataset.kategori;
        kategoriCiz();
        izgaraCiz();
      });
    }

    /* Sıralama */
    const siralama = $("#siralama");
    if (siralama) {
      siralama.addEventListener("change", () => {
        durum.sirala = siralama.value;
        izgaraCiz();
      });
    }

    /* Filtre sıfırla */
    const filtreSifirla = $("#filtre-sifirla");
    if (filtreSifirla) {
      filtreSifirla.addEventListener("click", () => {
        durum.arama = "";
        durum.kategori = TUMU;
        if (arama) arama.value = "";
        if (temizle) temizle.hidden = true;
        ciz();
      });
    }

    /* Kart / vitrin eylemleri (delegasyon) */
    document.addEventListener("click", (olay) => {
      const indirBtn = olay.target.closest("[data-indir]");
      if (indirBtn) {
        olay.preventDefault();
        indir(indirBtn.dataset.indir);
        return;
      }

      const detayBtn = olay.target.closest("[data-detay]");
      if (detayBtn) {
        olay.preventDefault();
        detayAc(detayBtn.dataset.detay);
        return;
      }

      const kapatBtn = olay.target.closest("[data-kapat]");
      if (kapatBtn) {
        olay.preventDefault();
        const hedef = kapatBtn.dataset.kapat;
        if (hedef === "detay") modalKapat($("#detay-modal"));
        if (hedef === "olusturucu") modalKapat($("#olusturucu-modal"));
        if (hedef === "yonetici-giris") yoneticiKapisiKapat();
        return;
      }

      const sekmeBtn = olay.target.closest("#detay-icerik [data-sekme]");
      if (sekmeBtn) {
        olay.preventDefault();
        detaySekmeDegistir(sekmeBtn.dataset.sekme);
      }
    });

    /* Yönetici paneli — şifre kapısı arkasında */
    yoneticiGirisBaglan();
    const yeniBtn = $("#yeni-proje-btn");
    if (yeniBtn) {
      yeniBtn.addEventListener("click", () => {
        yoneticiKapisiAc();
      });
    }

    /* Form canlı önizleme */
    const form = $("#proje-form");
    if (form) {
      form.addEventListener("input", onizlemeCiz);
      form.addEventListener("change", onizlemeCiz);
      form.addEventListener("submit", (olay) => {
        olay.preventDefault();
        listeyeEkle();
      });
    }

    /* Renk seçici */
    const renkSecici = $("#renk-secici");
    if (renkSecici) {
      renkSecici.addEventListener("click", (olay) => {
        const nokta = olay.target.closest("[data-renk]");
        if (!nokta) return;
        const renk = nokta.dataset.renk;
        const gizli = $("#f-renk");
        if (gizli) gizli.value = renk;
        $$(".renk-nokta").forEach((n) => n.setAttribute("aria-checked", n.dataset.renk === renk ? "true" : "false"));
        onizlemeCiz();
      });
    }

    /* Form eylemleri */
    const ekle = $("#listeye-ekle");
    if (ekle) ekle.addEventListener("click", listeyeEkle);

    const disaAktar = $("#projeler-js-indir");
    if (disaAktar) disaAktar.addEventListener("click", projelerJsIndir);

    const sifirla = $("#form-sifirla");
    if (sifirla) sifirla.addEventListener("click", formSifirla);

    const varsayilan = $("#varsayilana-don");
    if (varsayilan) varsayilan.addEventListener("click", varsayilanaDon);

    /* Bildirim kapat */
    const bildirimKapatBtn = $("#bildirim-kapat");
    if (bildirimKapatBtn) bildirimKapatBtn.addEventListener("click", bildirimKapat);

    /* Klavye kısayolları */
    document.addEventListener("keydown", (olay) => {
      const ctrlK = (olay.ctrlKey || olay.metaKey) && olay.key.toLowerCase() === "k";
      if (ctrlK) {
        olay.preventDefault();
        if (arama) {
          arama.focus();
          arama.select();
        }
        return;
      }

      if (olay.key === "Escape") {
        const acik = $$(".modal-katman").filter((k) => !k.hidden);
        if (acik.length) {
          olay.preventDefault();
          modalKapat(acik[acik.length - 1]);
        }
      }
    });

    /* Navbar gölgesi */
    const navbar = $("#navbar");
    if (navbar) {
      const guncelle = () => navbar.classList.toggle("kaydirildi", window.scrollY > 8);
      window.addEventListener("scroll", guncelle, { passive: true });
      guncelle();
    }
  }

  /* -------------------------------------------------------------------------
     BAŞLAT
     ------------------------------------------------------------------------- */
  function baslat() {
    temaBaslat();

    const kayitli = depodanYukle();
    durum.projeler = kayitli && kayitli.length ? kayitli : varsayilanProjeler();

    olaylariBagla();
    ciz();
    onizlemeCiz();

    if (kayitli && kayitli.length) {
      console.info(`Arda Dev Studio: ${kayitli.length} proje tarayıcı depolamasından yüklendi.`);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", baslat);
  } else {
    baslat();
  }
})();
