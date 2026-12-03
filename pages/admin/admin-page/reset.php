<?php
// 1. Sesuaikan path koneksi & fungsi (mundur 3 folder ke root, lalu masuk ke assets/)
include_once __DIR__ . '/../../../assets/config/koneksi.php';
include_once __DIR__ . '/../../../assets/component/fungsi.php';

$admin_login = cek_login($koneksi);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // 2. Perbaiki lokasi & nama file SQL (di folder database/ namanya ksop_db.sql, bukan ksop.sql)
    $file_sql = __DIR__ . '/../../../database/ksop_db.sql';

    if (!file_exists($file_sql)) {
        die("Error: File database/ksop_db.sql tidak ditemukan.");
    }

    $sql = file_get_contents($file_sql);

    if ($sql === false || trim($sql) === '') {
        die("Error: File SQL kosong atau tidak dapat dibaca.");
    }

    if (mysqli_multi_query($koneksi, $sql)) {

        do {
            $hasil = mysqli_store_result($koneksi);

            if ($hasil) {
                mysqli_free_result($hasil);
            }

            if (mysqli_more_results($koneksi)) {
                if (!mysqli_next_result($koneksi)) {
                    die("Gagal menjalankan SQL: " . mysqli_error($koneksi));
                }
            } else {
                break;
            }

        } while (true);

        set_pesan('Data contoh berhasil dikembalikan.');

    } else {
        die("Gagal menjalankan SQL: " . mysqli_error($koneksi));
    }
}

// 3. Arahkan kembali melalui route index.php
pindah('index.php?page=dashboard');
