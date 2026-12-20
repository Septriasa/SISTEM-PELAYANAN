<?php
require_once __DIR__ . '/../assets/config/koneksi.php';
require_once __DIR__ . '/../assets/component/fungsi.php';

// kalau sudah login, tidak perlu login lagi
if (isset($_SESSION['admin_id'])) {
    pindah('index.php?page=dashboard');
}

$error = '';

// kode ini jalan ketika tombol "Masuk" ditekan
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = bersih($koneksi, ambil_post('username'));
    $password = ambil_post('password');

    // cari admin dengan username tersebut
    $admin = ambil_satu($koneksi, "SELECT * FROM admin WHERE username = '$username'");

    if (!$admin || !password_verify($password, $admin['password'])) {
        $error = 'Username atau kata sandi salah.';
    } elseif ($admin['status'] != 'Aktif') {
        $error = 'Akun ini nonaktif. Hubungi admin lain.';
    } else {
        // login berhasil: simpan id admin di session
        session_regenerate_id(true);
        $_SESSION['admin_id'] = $admin['id'];
        pindah('index.php?page=dashboard');
    }
}
?>

<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">

    <title>Login - KSOP Tanjung Wangi</title>

    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap">

    <link rel="stylesheet" href="assets/css/dashboard.css">
</head>

<body>

<body>

<div class="login-page">

    <!-- BAGIAN KIRI -->
    <section class="login-visual">
        <svg class="login-waves" viewBox="0 0 760 1024" preserveAspectRatio="xMinYMin slice" aria-hidden="true">
            <path d="M0 0H720C600 34 470 58 340 66C200 75 90 92 0 128Z" fill="rgba(160,205,252,.7)"/>
            <path d="M0 250C80 262 150 306 144 366C138 426 62 452 0 474Z" fill="rgba(178,214,252,.6)"/>
            <path d="M0 480C110 340 300 208 480 176C610 152 695 96 745 0H610C560 64 450 108 320 146C180 188 70 276 0 360Z" fill="rgba(200,226,252,.5)"/>
        </svg>
        <div class="login-header">
            <img src="assets/gambar/logo-perhubungan.png" alt="Logo Kementerian Perhubungan" class="login-emblem">
            <div class="login-org">
                <span>Kementerian Perhubungan</span>
                <span>Direktorat Jenderal Perhubungan Laut</span>
                <span>Kantor Kesyahbandaran dan Otoritas Pelabuhan</span>
                <span>Kelas III Tanjung Wangi</span>
            </div>
        </div>

        <img src="assets/gambar/kapal.png" alt="Ilustrasi kapal" class="login-ship">

    </section>

    <!-- BAGIAN KANAN -->
    <section class="login-panel">

    <svg class="login-deco" viewBox="0 0 781 1024" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
    <linearGradient id="gGold" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0"   stop-color="#f6a823" stop-opacity="0"/>
        <stop offset=".55" stop-color="#f6a823" stop-opacity=".55"/>
        <stop offset="1"   stop-color="#ffc247" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="gSoft" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0"   stop-color="#9db4ff" stop-opacity="0"/>
        <stop offset="1"   stop-color="#d2dcff" stop-opacity=".9"/>
    </linearGradient>
    </defs>

    <!-- bentuk transparan -->
    <ellipse cx="650" cy="120" rx="200" ry="125" transform="rotate(-35 650 120)" fill="rgba(45,100,230,.32)"/>
    <ellipse cx="640" cy="960" rx="320" ry="140" transform="rotate(-30 640 960)" fill="rgba(35,90,215,.28)"/>
    <ellipse cx="170" cy="720" rx="390" ry="115" transform="rotate(-40 170 720)" fill="rgba(2,18,90,.32)"/>

    <!-- garis diagonal emas -->
    <g fill="none" stroke-linecap="round">
        <line x1="230" y1="180" x2="395" y2="30"  stroke="url(#gGold)" stroke-width="3"/>
        <line x1="53"  y1="322" x2="205" y2="175" stroke="url(#gGold)" stroke-width="2" opacity=".6"/>
        <line x1="622" y1="240" x2="781" y2="90"  stroke="url(#gGold)" stroke-width="3"/>
        <line x1="645" y1="465" x2="765" y2="345" stroke="url(#gSoft)" stroke-width="2"/>
        <line x1="675" y1="498" x2="781" y2="420" stroke="url(#gSoft)" stroke-width="2"/>
        <line x1="507" y1="608" x2="582" y2="540" stroke="url(#gGold)" stroke-width="2.5"/>
        <line x1="685" y1="698" x2="781" y2="610" stroke="url(#gGold)" stroke-width="2.5"/>
        <line x1="32"  y1="840" x2="173" y2="705" stroke="url(#gGold)" stroke-width="3"/>
        <line x1="585" y1="1024" x2="723" y2="895" stroke="url(#gGold)" stroke-width="3"/>
    </g>
    </svg>

        <form method="post" id="lf" class="login-form">

            <div id="lerr" role="alert"><?= e($error) ?></div>

            <!-- USERNAME -->
            <div class="login-input-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                    <circle cx="12" cy="8" r="4.5"></circle>
                    <path d="M3.5 21c0-4.4 3.8-7 8.5-7s8.5 2.6 8.5 7z"></path>
                </svg>
                <input
                    id="l-user"
                    name="username"
                    type="text"
                    autocomplete="username"
                    placeholder="Nama Pengguna"
                    value="<?= e(ambil_post('username')) ?>"
                    required
                >
            </div>

            <!-- PASSWORD -->
            <div class="login-input-wrap">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                    <path d="M7 10V7a5 5 0 0 1 10 0v3h1.5a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 20.5v-9A1.5 1.5 0 0 1 5.5 10zm2 0h6V7a3 3 0 0 0-6 0z"></path>
                </svg>
                <input
                    id="l-pass"
                    name="password"
                    type="password"
                    autocomplete="current-password"
                    placeholder="Kata Sandi"
                    required
                >
                <button type="button" class="login-toggle" id="toggle-password" aria-label="Tampilkan kata sandi">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                        <path class="eye-slash" d="M3 3l18 18"></path>
                    </svg>
                </button>
            </div>

            <!-- <label class="login-remember">
                <input type="checkbox" name="remember" value="1">
                <span>Remember Me</span>
            </label> -->

            <button class="login-submit" type="submit">MASUK</button>

            <button type="button" class="login-forgot" id="btn-lupa">Lupa Kata Sandi</button>

        </form>

    </section>

</div>
<div class="lupa-back" id="lupa-modal" hidden>
    <div class="lupa-box" role="dialog" aria-modal="true" aria-labelledby="lupa-judul">
        <button type="button" class="lupa-x" id="lupa-tutup" aria-label="Tutup">&times;</button>

        <h2 id="lupa-judul">Lupa Kata Sandi?</h2>
        <p>Pengaturan ulang kata sandi dilakukan oleh admin yang aktif. Ikuti langkah berikut:</p>

        <ol>
            <li>Hubungi admin lain atau petugas IT KSOP Tanjung Wangi.</li>
            <li>Sebutkan <b>nama pengguna</b> Anda.</li>
            <li>Admin akan mengatur ulang kata sandi dari menu pengelolaan akun.</li>
            <li>Masuk dengan kata sandi baru, lalu segera ganti kata sandi Anda.</li>
        </ol>

        <button type="button" class="lupa-ok" id="lupa-ok">Mengerti</button>
    </div>
</div>
<script src="assets/js/login.js"></script>

</body>
</body>
</html>
