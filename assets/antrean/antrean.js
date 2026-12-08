/* =========================================================
   antrean.js - Halaman ambil antrean
   ========================================================= */
document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Efek riak pada tombol ---------- */
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var r = btn.getBoundingClientRect();
      var sz = Math.max(r.width, r.height);
      var sp = document.createElement('span');
      sp.className = 'riak';
      sp.style.width = sp.style.height = sz + 'px';
      sp.style.left = (e.clientX - r.left - sz / 2) + 'px';
      sp.style.top = (e.clientY - r.top - sz / 2) + 'px';
      btn.appendChild(sp);
      setTimeout(function () { sp.remove(); }, 600);
    });
  });

  /* ---------- Validasi form (di browser, sebelum dikirim) ---------- */
  var form = document.getElementById('formAntrean');
  if (form) {
    var hariIni = new Date().toISOString().slice(0, 10);

    var aturan = {
      nama: function (v) {
        v = v.trim();
        if (v.length < 3) return 'Isi nama lengkap (minimal 3 huruf).';
        if (!/^[\p{L} .'\-]+$/u.test(v)) return 'Nama hanya boleh huruf, spasi, titik, atau tanda petik.';
        return '';
      },
      tanggal_lahir: function (v) {
        if (!v) return 'Pilih tanggal lahir.';
        if (v > hariIni || v < '1900-01-01') return 'Tanggal lahir tidak valid.';
        return '';
      },
      alamat: function (v) {
        return v.trim().length < 5 ? 'Isi alamat lengkap (minimal 5 karakter).' : '';
      },
      id_layanan: function () {
        return form.querySelector('input[name="id_layanan"]:checked') ? '' : 'Pilih salah satu keperluan.';
      }
    };

    function fieldDari(nama) {
      var el = form.querySelector('[name="' + nama + '"]');
      return el ? el.closest('.field') : null;
    }

    function tampilkan(nama, pesan) {
      var f = fieldDari(nama);
      if (!f) return;
      f.classList.toggle('galat', !!pesan);
      f.querySelector('.pesan').textContent = pesan;
    }

    /* hapus pesan galat begitu field diperbaiki */
    Object.keys(aturan).forEach(function (nama) {
      form.querySelectorAll('[name="' + nama + '"]').forEach(function (el) {
        el.addEventListener(el.type === 'radio' ? 'change' : 'input', function () {
          if (fieldDari(nama).classList.contains('galat')) tampilkan(nama, aturan[nama](el.value));
        });
      });
    });

    form.addEventListener('submit', function (e) {
      var pertama = null;
      Object.keys(aturan).forEach(function (nama) {
        var el = form.querySelector('[name="' + nama + '"]');
        var pesan = aturan[nama](el ? el.value : '');
        tampilkan(nama, pesan);
        if (pesan && !pertama) pertama = nama;
      });

      if (pertama) {
        e.preventDefault();
        var f = fieldDari(pertama);
        f.classList.remove('goyang');
        void f.offsetWidth;
        f.classList.add('goyang');
        f.scrollIntoView({ behavior: 'smooth', block: 'center' });
        var input = f.querySelector('input:not([type=radio]), textarea');
        if (input) input.focus();
        return;
      }

      /* cegah klik dua kali */
      var btn = document.getElementById('btnKirim');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span><span>Mengambil nomor...</span>';
    });
  }

  /* ---------- Tiket: simpan sebagai gambar ---------- */
  var btnSimpan = document.getElementById('btnSimpan');
  if (btnSimpan) {
    btnSimpan.addEventListener('click', function () {
      var tiket = document.getElementById('tiket');
      if (typeof html2canvas === 'undefined') { window.print(); return; }

      var teksAsli = btnSimpan.innerHTML;
      btnSimpan.disabled = true;
      btnSimpan.innerHTML = '<span class="spinner"></span>Menyimpan...';

      tiket.style.animation = 'none';
      tiket.style.clipPath = 'none';

      html2canvas(tiket, { scale: 2, backgroundColor: null, useCORS: true }).then(function (canvas) {
        var nomor = document.querySelector('.nomor').dataset.nomor || 'antrean';
        var a = document.createElement('a');
        a.download = 'tiket-' + nomor + '.png';
        a.href = canvas.toDataURL('image/png');
        a.click();
      }).catch(function () {
        window.print();
      }).finally(function () {
        btnSimpan.disabled = false;
        btnSimpan.innerHTML = teksAsli;
      });
    });
  }
});
