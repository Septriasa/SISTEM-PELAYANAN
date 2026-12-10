/* =====================================================
   maritimhub - KSOP Kelas III Tanjung Wangi
   Daftar isi:
   1. DATA LAYANAN (ubah di sini)
   2. Slideshow foto
   3. Navbar dan menu HP
   4. Animasi muncul saat scroll
   5. Jenis layanan dan pop-up persyaratan
   6. Cek status permohonan
===================================================== */

/* =====================================================
   1. DATA LAYANAN
   Ubah nama, penjelasan, dan persyaratan di sini.
   Isi di bawah ini hanya CONTOH, ganti sesuai layanan
   dan persyaratan resmi kantor.
   ikon yang tersedia: kapal, berkas, sertifikat, jangkar
===================================================== */

const ALAMAT_ANTREAN = "antrean-online.php"; // halaman untuk mengambil antrean

const LAYANAN = [
  {
    id: "spb",
    ikon: "kapal",
    judul: "Pembuatan Buku Pelaut Baru",
    ringkas: "Pembuatan Buku Pelaut Baru/Buku Hilang",
    persyaratan: [
      "Fotokopi Serifikat Pelaut",
      "Printout Serifikat Pelaut",
      "Surat Permohonan Buku Pelaut",
      "Medical Check Up",
      "SKCK (untuk yg belum pernah membuat Buku Pelaut Online)",
      "Fotokopi Akte/KTP/Surat Tanda Kenal",
      "Pas Foto Ukuran 5x5 dan 3x4 masing-masing 3 lembar",
      "Fotokopi Buku Pelaut",
    ],
    catatan: "Bawa dokumen asli saat datang ke kantor.",
  },
  {
    id: "balik-nama",
    ikon: "berkas",
    judul: "Permohonan Sijil On/Off",
    ringkas: "Permohonan Sijil naik atau turun",
    persyaratan: [
      "Buku Pelaut Asli",
      "Surat permohonan Sijil Naik/Turun",
      "Surat Pengantar Perusahaan",
      "Surat Daftar Crew List",
      "Fotokopi Perjanjian Kerja Laut (PKL)",
    ],
    catatan: "Bawa dokumen asli saat datang ke kantor.",
  },
  {
    id: "sertifikat",
    ikon: "sertifikat",
    judul: "Perpanjangan Buku Pelaut",
    ringkas: "Perpanjangan Buku Pelaut.",
    persyaratan: [
      "Fotokopi Sertifikat Keahlian Pelaut",
      "Surat permohonan Perpanjangan Buku Pelaut",
      "Fotokopi Sertifikat Keterampilan Pelaut",
      "Fotokopi Akte/KTP/Surat Tanda Kenal",
      "Buku Pelaut Asli",
      "MCU (bila pelaut diatas kapal)",
    ],
    catatan: "Bawa dokumen asli saat datang ke kantor.",
  },
  {
    id: "kegiatan-pelabuhan",
    ikon: "jangkar",
    judul: "Pembuatan Masa Layar",
    ringkas: "Pembuatan Pengalaman Berlayar.",
    persyaratan: [
      "Buku Pelaut harus posisi Off Board/tidak sedang bekerja",
      "Fotokopi Buku Pelaut",
      "Buku Pelaut Asli",
      "Fotokopi Sertifikat Buku Pelaut seluruhnya (yang masih ada)",
      "Printout Sertifikat Buku Pelaut seluruhnya (yang masih ada)",
    ],
    catatan: "Bawa dokumen asli saat datang ke kantor.",
  },
];

const IKON = {
  kapal:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/></svg>',
  berkas:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>',
  sertifikat:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
  jangkar:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="5" r="3"/><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>',
};

const IKON_PANAH =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const IKON_CENTANG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" pathLength="1"/></svg>';

/* =====================================================
   2. SLIDESHOW FOTO
===================================================== */

let currentSlide = 0;
let waktuSlide = null;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  if (slides.length === 0) return;

  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  currentSlide = index;
  slides[currentSlide].classList.add("active");

  if (dots[currentSlide]) {
    dots[currentSlide].classList.add("active");
  }
}

// Ganti foto otomatis setiap 5 detik
function mulaiOtomatis() {
  clearInterval(waktuSlide);
  if (slides.length < 2) return;

  waktuSlide = setInterval(() => {
    showSlide((currentSlide + 1) % slides.length);
  }, 5000);
}

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showSlide(i);
    mulaiOtomatis();
  });
});

mulaiOtomatis();

/* =====================================================
   3. NAVBAR DAN MENU HP
===================================================== */

const header = document.querySelector(".site-header");
const hero = document.getElementById("beranda");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const indicator = document.querySelector(".nav-indicator");
const progres = document.getElementById("progres");

const pageSections = document.querySelectorAll(
  "#beranda, #alur, #layanan, #informasi, #bantuan",
);

// Memindahkan kapsul biru
function moveIndicator(link) {
  if (!link || !indicator || !navMenu) return;

  const menuRect = navMenu.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();

  indicator.style.left = linkRect.left - menuRect.left + "px";
  indicator.style.top = linkRect.top - menuRect.top + "px";
  indicator.style.width = linkRect.width + "px";
  indicator.style.height = linkRect.height + "px";
}

// Mengaktifkan menu
function setActiveMenu(link) {
  if (!link) return;

  navLinks.forEach((item) => item.classList.remove("active"));
  link.classList.add("active");
  moveIndicator(link);
}

// Klik menu navigasi
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    setActiveMenu(this);

    if (navMenu) {
      navMenu.classList.remove("open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// Deteksi bagian halaman saat scroll
function updateActiveMenu() {
  let currentSection = "beranda";

  pageSections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 160) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === "#" + currentSection) {
      if (!link.classList.contains("active")) {
        setActiveMenu(link);
      }
    }
  });

  // Navbar transparan hanya saat halaman masih di paling atas.
  // Begitu di-scroll, navbar jadi putih supaya tidak menabrak isi hero.
  if (header && hero) {
    header.classList.toggle(
      "home-transparent",
      window.scrollY < 40 && hero.getBoundingClientRect().bottom > 90,
    );
  }

  // Garis progres scroll
  if (progres) {
    const maks = document.documentElement.scrollHeight - window.innerHeight;
    const nilai = maks > 0 ? Math.min(window.scrollY / maks, 1) : 0;
    progres.style.transform = "scaleX(" + nilai + ")";
  }
}

window.addEventListener("scroll", updateActiveMenu, { passive: true });

// Tombol menu HP
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const buka = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", buka ? "true" : "false");

    moveIndicator(document.querySelector(".nav-link.active"));
  });
}

// Sesuaikan posisi saat ukuran layar berubah
window.addEventListener("resize", () => {
  moveIndicator(document.querySelector(".nav-link.active"));
});

// Posisi awal navbar
window.addEventListener("load", () => {
  updateActiveMenu();
  moveIndicator(document.querySelector(".nav-link.active"));
});

// Tahun otomatis
const tahun = document.getElementById("tahun");
if (tahun) tahun.textContent = new Date().getFullYear();

/* =====================================================
   5. JENIS LAYANAN DAN POP-UP PERSYARATAN
   (dibuat sebelum animasi scroll dipasang)
===================================================== */

const layananGrid = document.getElementById("layananGrid");
const dlg = document.getElementById("dlgLayanan");

if (layananGrid) {
  layananGrid.innerHTML = LAYANAN.map(
    (l, i) => `
      <div class="reveal" data-reveal data-anim="zoom" style="--d:${(i * 0.12).toFixed(2)}s">
        <button class="layanan-kartu" type="button" data-id="${l.id}">
          <span class="layanan-ikon">${IKON[l.ikon] || IKON.berkas}</span>
          <h3>${l.judul}</h3>
          <p>${l.ringkas}</p>
          <span class="layanan-lihat">Lihat persyaratan ${IKON_PANAH}</span>
        </button>
      </div>`,
  ).join("");

  layananGrid.addEventListener("click", (e) => {
    const kartu = e.target.closest(".layanan-kartu");
    if (!kartu) return;
    bukaLayanan(kartu.dataset.id, kartu);
  });
}

let pemicuDialog = null;

function bukaLayanan(id, pemicu) {
  const l = LAYANAN.find((x) => x.id === id);
  if (!l || !dlg) return;

  pemicuDialog = pemicu;

  document.getElementById("dlgIkon").innerHTML = IKON[l.ikon] || IKON.berkas;
  document.getElementById("dlgJudul").textContent = l.judul;
  document.getElementById("dlgRingkas").textContent = l.ringkas;
  document.getElementById("dlgCatatan").textContent = l.catatan || "";
  document.getElementById("dlgCatatan").style.display = l.catatan ? "" : "none";
  document.getElementById("dlgAntrean").href =
    ALAMAT_ANTREAN + "?layanan=" + encodeURIComponent(l.id);

  document.getElementById("dlgDaftar").innerHTML = l.persyaratan
    .map((p, k) => `<li style="--k:${k}">${IKON_CENTANG}<span>${p}</span></li>`)
    .join("");

  dlg.showModal();
  document.body.style.overflow = "hidden";
}

if (dlg) {
  dlg
    .querySelectorAll("[data-tutup]")
    .forEach((b) => b.addEventListener("click", () => dlg.close()));

  // Klik di luar kartu menutup pop-up
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  dlg.addEventListener("close", () => {
    document.body.style.overflow = "";
    if (pemicuDialog) pemicuDialog.focus();
  });
}

/* =====================================================
   4. ANIMASI MUNCUL SAAT SCROLL (dua arah, berulang)
   - Scroll ke bawah: elemen naik dari bawah
   - Scroll ke atas : elemen turun dari atas
   Elemen dengan atribut data-reveal mendapat class "tampil"
   saat masuk layar, dan dikembalikan ke posisi awal saat sudah
   keluar layar, sehingga animasinya bisa diulang.
===================================================== */

(function () {
  const target = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    target.forEach((el) => el.classList.add("tampil"));
    return;
  }

  const pengamat = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;

        // Cukup terlihat (15%, atau setengah layar untuk elemen tinggi)
        const cukup =
          entry.intersectionRatio >= 0.15 ||
          entry.intersectionRect.height >= window.innerHeight * 0.5;

        if (entry.isIntersecting && cukup) {
          el.classList.add("tampil");
        } else if (!entry.isIntersecting) {
          // Sudah keluar layar: tandai dari sisi mana ia akan masuk lagi
          el.dataset.dari = entry.boundingClientRect.top < 0 ? "atas" : "bawah";
          el.classList.remove("tampil");
        }
      });
    },
    { threshold: [0, 0.15, 0.5] },
  );

  target.forEach((el) => pengamat.observe(el));

  // Pastikan sisi masuk benar walau halaman dilompati (klik menu, scroll cepat)
  let menunggu = false;

  function sinkronSisi() {
    menunggu = false;
    target.forEach((el) => {
      if (el.classList.contains("tampil")) return;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0) el.dataset.dari = "atas";
      else if (r.top >= window.innerHeight) el.dataset.dari = "bawah";
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!menunggu) {
        menunggu = true;
        requestAnimationFrame(sinkronSisi);
      }
    },
    { passive: true },
  );
})();

/* =====================================================
   6. CEK STATUS PERMOHONAN
   Saat ini hanya TAMPILAN. Fungsi ambilStatus() di bawah
   mengembalikan data contoh. Saat database siap, ganti
   isinya dengan fetch ke file PHP kamu.
===================================================== */

async function ambilStatus(nomor) {
  try {
    const response = await fetch(
      `index.php?aksi=cek_status&nomor=${encodeURIComponent(nomor)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error("Gagal menghubungi server.");
    }

    const hasil = await response.json();

    if (!hasil.success) {
      return null;
    }

    return {
      nomor: hasil.data.nomor,
      kode: hasil.data.kode,
      layanan: hasil.data.layanan,
      status: hasil.data.status,
      diperbarui: new Date(hasil.data.tanggal + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
          day: "2-digit",
          month: "long",
          year: "numeric",
        },
      ),
    };
  } catch (error) {
    console.error("Kesalahan cek antrean:", error);
    throw error;
  }
}

(function () {
  const form = document.getElementById("cekForm");
  const input = document.getElementById("cekNomor");
  const pesan = document.getElementById("cekPesan");
  const hasil = document.getElementById("cekHasil");
  if (!form || !input || !pesan || !hasil) return;

  const LABEL = {
    menunggu: "Menunggu antrean",
    dipanggil: "Sedang dipanggil",
    selesai: "Pelayanan selesai",
  };

  function tampilkan(html) {
    hasil.innerHTML = "<div>" + html + "</div>";
    requestAnimationFrame(() => hasil.classList.add("buka"));
  }

  function tutup() {
    hasil.classList.remove("buka");
  }

  

function langkah(status) {
  const nama = ["Menunggu", "Dipanggil", "Selesai"];

  const progres = {
    menunggu: 0,
    dipanggil: 1,
    selesai: 2,
  };

  const tahapAktif = progres[status] ?? 0;

  return (
    '<div class="hasil-langkah">' +
    nama
      .map((n, i) => {
        const kelas = i <= tahapAktif ? "selesai" : "";

        return `<div class="${kelas}">${n}</div>`;
      })
      .join("") +
    "</div>"
  );
}



  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    pesan.textContent = "";
    const nomor = input.value.trim();

    if (!nomor) {
      pesan.textContent = "Masukkan nomor permohonan.";
      form.classList.remove("goyang");
      void form.offsetWidth; // ulangi animasi goyang
      form.classList.add("goyang");
      tutup();
      input.focus();
      return;
    }

    tampilkan(
      '<div class="hasil-muat"><i></i>Memeriksa nomor permohonan…</div>',
    );

    let data = null;
    try {
      data = await ambilStatus(nomor);
    } catch (err) {
      data = null;
    }

    if (!data) {
      tutup();
      pesan.textContent =
        "Nomor permohonan tidak ditemukan. Periksa kembali nomornya.";
      return;
    }

    tampilkan(`
      <div class="hasil-isi">
        <div class="hasil-atas">
          <div><small>Nomor permohonan</small><strong>${data.nomor}</strong></div>
          <span class="lencana ${data.status}">${LABEL[data.status] || data.status}</span>
        </div>
        ${langkah(data.status)}
        <p class="hasil-catatan">${data.layanan} · diperbarui ${data.diperbarui}</p>
      </div>`);
  });

  input.addEventListener("input", () => {
    pesan.textContent = "";
  });
})();
/* =====================================================
   LOADING: sembunyikan setelah halaman siap (minimal 900 ms
   supaya animasinya sempat terlihat)
===================================================== */
(function () {
  const loading = document.getElementById("loading");
  if (!loading) return;
  const mulai = performance.now();
  const tutup = () => {
    const sisa = Math.max(0, 900 - (performance.now() - mulai));
    setTimeout(() => {
      loading.classList.add("selesai");
      setTimeout(() => loading.remove(), 700);
    }, sisa);
  };
  if (document.readyState === "complete") tutup();
  else window.addEventListener("load", tutup);
  setTimeout(tutup, 6000); // pengaman bila ada gambar lambat
})();
