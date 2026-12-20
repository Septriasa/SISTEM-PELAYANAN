var kolomUser  = document.getElementById('l-user');
var kolomPass  = document.getElementById('l-pass');
var tombolMata = document.getElementById('toggle-password');

// Fokus awal: kosong -> username, sudah terisi -> password
if (kolomUser.value === '') {
    kolomUser.focus();
} else {
    kolomPass.focus();
}

// Tombol lihat/sembunyikan password
if (tombolMata) {
    tombolMata.addEventListener('click', function () {
        var tampil = kolomPass.type === 'password';

        kolomPass.type = tampil ? 'text' : 'password';
        tombolMata.classList.toggle('is-visible', tampil);
        tombolMata.setAttribute(
            'aria-label',
            tampil ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'
        );
    });
}

// Popup lupa password
var tombolLupa = document.getElementById('btn-lupa');
var modalLupa  = document.getElementById('lupa-modal');

if (tombolLupa && modalLupa) {
    function bukaLupa() {
        modalLupa.hidden = false;
        document.getElementById('lupa-ok').focus();
    }

    function tutupLupa() {
        modalLupa.hidden = true;
        tombolLupa.focus();
    }

    tombolLupa.addEventListener('click', bukaLupa);
    document.getElementById('lupa-tutup').addEventListener('click', tutupLupa);
    document.getElementById('lupa-ok').addEventListener('click', tutupLupa);

    // klik area gelap di luar kotak untuk menutup
    modalLupa.addEventListener('click', function (e) {
        if (e.target === modalLupa) tutupLupa();
    });

    // tombol Esc untuk menutup
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !modalLupa.hidden) tutupLupa();
    });
}