CREATE DATABASE IF NOT EXISTS ksop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE ksop_db;

-- Hapus tabel lama (kalau ada) supaya data kembali ke data contoh
DROP TABLE IF EXISTS aktivitas;
DROP TABLE IF EXISTS laporan;
DROP TABLE IF EXISTS antrean;
DROP TABLE IF EXISTS permohonan;
DROP TABLE IF EXISTS pendaftaran;
DROP TABLE IF EXISTS admin;

-- Tabel admin (akun yang boleh login)
CREATE TABLE admin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100),
  password VARCHAR(255) NOT NULL,
  peran VARCHAR(20) NOT NULL DEFAULT 'Operator',
  status VARCHAR(20) NOT NULL DEFAULT 'Aktif'
);

-- Tabel pendaftaran pengguna jasa
CREATE TABLE pendaftaran (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  Jenis_Layanan VARCHAR(50) NOT NULL,          -- Sign On/Off, Masa Layar, Perpanjang, Buku Baru (diisi pengguna)
  email VARCHAR(100),
  telepon VARCHAR(30),
  alamat VARCHAR(255) NULL DEFAULT NULL,
  tanggal_lahir DATE NULL DEFAULT NULL,
  tanggal DATE NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Menunggu Verifikasi',
  Nomor_Antrian VARCHAR(10) NULL DEFAULT NULL, -- 4 digit, mulai lagi dari 0001 setiap ganti hari
  keterangan VARCHAR(50) NULL DEFAULT NULL     -- "Lewat waktu" bila ditolak otomatis karena lewat hari
);

-- Tabel permohonan layanan kapal
CREATE TABLE permohonan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomor VARCHAR(20) NOT NULL,
  pemohon VARCHAR(100) NOT NULL,
  layanan VARCHAR(100) NOT NULL,
  kapal VARCHAR(100) NOT NULL,
  gt INT,
  tanggal DATE NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Diproses',
  keterangan TEXT
);

-- Tabel nomor antrean
-- nomor memakai format yang SAMA dengan pendaftaran.Nomor_Antrian (contoh: 0003),
-- status: Menunggu -> Dipanggil -> Selesai
CREATE TABLE antrean (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nomor VARCHAR(10) NOT NULL,
  nama VARCHAR(100) NOT NULL,
  layanan VARCHAR(100) NOT NULL,
  tanggal DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Menunggu',
  INDEX idx_antrean_hari (tanggal, status)
);

-- Tabel laporan yang disimpan (arsip)
CREATE TABLE laporan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(150) NOT NULL,
  dari DATE NOT NULL,
  sampai DATE NOT NULL,
  catatan TEXT,
  dibuat DATETIME NOT NULL,
  oleh VARCHAR(100) NOT NULL,
  jml_pendaftaran INT NOT NULL DEFAULT 0,
  jml_permohonan INT NOT NULL DEFAULT 0,
  jml_disetujui INT NOT NULL DEFAULT 0,
  jml_ditolak INT NOT NULL DEFAULT 0,
  jml_antrean INT NOT NULL DEFAULT 0
);

-- Tabel catatan aktivitas (muncul di dashboard)
CREATE TABLE aktivitas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ikon VARCHAR(20) NOT NULL,
  teks VARCHAR(255) NOT NULL,
  waktu DATETIME NOT NULL
);

-- ---------- DATA CONTOH ----------
-- Password admin  : admin123
-- Password operator: operator123 (disimpan dalam bentuk hash, bukan teks asli)
INSERT INTO admin (nama, username, email, password, peran, status) VALUES
('Admin', 'admin', 'admin@ksop.co.id', '$2y$10$k8O.Mx/sN9O32trbGGBSn.pGS5Z8Fi85cZje7x7P622FIoPopaN7e', 'Super Admin', 'Aktif'),
('Rina Kartika', 'operator', 'rina.kartika@ksop.co.id', '$2y$10$HzZlrCIRO/ZFNmEnTpmCaOC5nRo54wcA87mAmcHgLiutXhZFwM23W', 'Operator', 'Aktif');

-- Data pendaftaran Juli - Desember 2026 (untuk filter bulan di halaman Data Pendaftaran).
-- Nomor antrean MULAI LAGI dari 0001 di setiap tanggal (beda hari = antrean baru).
INSERT INTO pendaftaran (nama, Jenis_Layanan, email, telepon, tanggal, status, Nomor_Antrian) VALUES
-- Juli 2026
('Budi Santoso', 'Perpanjang', 'budi.santoso@contoh.co.id', '0812-6000-0001', '2026-07-03', 'Disetujui', '0001'),
('Siti Rahmawati', 'Sign On/Off', 'siti.rahmawati@contoh.co.id', '0812-6000-0002', '2026-07-10', 'Disetujui', '0001'),
('Agus Prasetyo', 'Masa Layar', 'agus.prasetyo@contoh.co.id', '0812-6000-0003', '2026-07-17', 'Ditolak', '0001'),
('Rina Marlina', 'Buku Baru', 'rina.marlina@contoh.co.id', '0812-6000-0004', '2026-07-24', 'Disetujui', '0001'),
-- Agustus 2026
('Dedi Kurniawan', 'Perpanjang', 'dedi.kurniawan@contoh.co.id', '0812-6000-0005', '2026-08-04', 'Disetujui', '0001'),
('Maya Puspita', 'Masa Layar', 'maya.puspita@contoh.co.id', '0812-6000-0006', '2026-08-12', 'Disetujui', '0001'),
('Hasan Basri', 'Sign On/Off', 'hasan.basri@contoh.co.id', '0812-6000-0007', '2026-08-19', 'Ditolak', '0001'),
('Lestari Dewi', 'Buku Baru', 'lestari.dewi@contoh.co.id', '0812-6000-0008', '2026-08-26', 'Disetujui', '0001'),
-- September 2026
('Joko Susilo', 'Buku Baru', 'joko.susilo@contoh.co.id', '0812-6000-0009', '2026-09-03', 'Ditolak', '0001'),
('Lia Anggraini', 'Perpanjang', 'lia.anggraini@contoh.co.id', '0812-6000-0010', '2026-09-09', 'Disetujui', '0001'),
('Made Wirawan', 'Masa Layar', 'made.wirawan@contoh.co.id', '0812-6000-0011', '2026-09-15', 'Disetujui', '0001'),
('Nur Hidayat', 'Sign On/Off', 'nur.hidayat@contoh.co.id', '0812-6000-0012', '2026-09-21', 'Disetujui', '0001'),
-- Oktober 2026
('Rudi Hartono', 'Perpanjang', 'rudi.hartono@contoh.co.id', '0812-6000-0013', '2026-10-05', 'Disetujui', '0001'),
('Sari Indah', 'Buku Baru', 'sari.indah@contoh.co.id', '0812-6000-0014', '2026-10-13', 'Disetujui', '0001'),
('Bambang Sutrisno', 'Masa Layar', 'bambang.sutrisno@contoh.co.id', '0812-6000-0015', '2026-10-20', 'Ditolak', '0001'),
('Wati Susanti', 'Sign On/Off', 'wati.susanti@contoh.co.id', '0812-6000-0016', '2026-10-27', 'Disetujui', '0001'),
-- November 2026
('Maya Sari', 'Buku Baru', 'maya.sari@contoh.co.id', '0812-3785-6755', '2026-11-27', 'Disetujui', '0001'),
('Agus Salim', 'Masa Layar', 'agus.salim@contoh.co.id', '0812-4196-7688', '2026-11-27', 'Disetujui', '0002'),
('Nurul Hidayah', 'Sign On/Off', 'nurul.hidayah@contoh.co.id', '0812-4607-8621', '2026-11-27', 'Disetujui', '0003'),
('Eko Prasetyo', 'Masa Layar', 'eko.prasetyo@contoh.co.id', '0812-5018-9554', '2026-11-27', 'Disetujui', '0004'),
('Fajar Nugroho', 'Sign On/Off', 'fajar.nugroho@contoh.co.id', '0812-5429-0487', '2026-11-27', 'Disetujui', '0005'),
('Andi Pratama', 'Perpanjang', 'andi.pratama@contoh.co.id', '0812-3100-5200', '2026-11-27', 'Disetujui', '0006'),
('Dewi Lestari', 'Buku Baru', 'dewi.lestari@contoh.co.id', '0812-3511-6133', '2026-11-27', 'Disetujui', '0007'),
('Hendra Wijaya', 'Masa Layar', 'hendra.wijaya@contoh.co.id', '0812-3922-7066', '2026-11-27', 'Disetujui', '0008'),
('Putri Ayu', 'Sign On/Off', 'putri.ayu@contoh.co.id', '0812-4333-7999', '2026-11-27', 'Disetujui', '0009'),
('Dimas Anggara', 'Masa Layar', 'dimas.anggara@contoh.co.id', '0812-4744-8932', '2026-11-27', 'Disetujui', '0010'),
('Yusuf Maulana', 'Sign On/Off', 'yusuf.maulana@contoh.co.id', '0812-5155-9865', '2026-11-27', 'Ditolak', '0011'),
('Wulan Sari', 'Perpanjang', 'wulan.sari@contoh.co.id', '0812-5566-0798', '2026-11-27', 'Disetujui', '0012'),
-- Desember 2026
('Taufik Hidayat', 'Perpanjang', 'taufik.hidayat@contoh.co.id', '0812-7000-0001', '2026-12-01', 'Disetujui', '0001'),
('Ratna Sari', 'Buku Baru', 'ratna.sari@contoh.co.id', '0812-7000-0002', '2026-12-01', 'Disetujui', '0002'),
('Gunawan Setiadi', 'Masa Layar', 'gunawan.setiadi@contoh.co.id', '0812-7000-0003', '2026-12-02', 'Ditolak', '0001'),
('Anisa Putri', 'Sign On/Off', 'anisa.putri@contoh.co.id', '0812-7000-0004', '2026-12-02', 'Menunggu Verifikasi', NULL);

-- Antrean hari ini (tanggal = hari saat SQL ini dijalankan).
-- Nomor 4 digit, sama formatnya dengan pendaftaran.Nomor_Antrian.
-- 0009 berstatus Dipanggil -> inilah yang tampil di dashboard "Sedang dilayani".
INSERT INTO antrean (nomor, nama, layanan, tanggal, status) VALUES
('0001', 'Maya Sari', 'Buku Baru', CURDATE(), 'Selesai'),
('0002', 'Agus Salim', 'Masa Layar', CURDATE(), 'Selesai'),
('0003', 'Nurul Hidayah', 'Sign On/Off', CURDATE(), 'Selesai'),
('0004', 'Eko Prasetyo', 'Masa Layar', CURDATE(), 'Selesai'),
('0005', 'Fajar Nugroho', 'Sign On/Off', CURDATE(), 'Selesai'),
('0006', 'Andi Pratama', 'Perpanjang', CURDATE(), 'Selesai'),
('0007', 'Dewi Lestari', 'Buku Baru', CURDATE(), 'Selesai'),
('0008', 'Hendra Wijaya', 'Masa Layar', CURDATE(), 'Selesai'),
('0009', 'Putri Ayu', 'Sign On/Off', CURDATE(), 'Dipanggil'),
('0010', 'Dimas Anggara', 'Masa Layar', CURDATE(), 'Menunggu'),
('0011', 'Yusuf Maulana', 'Sign On/Off', CURDATE(), 'Menunggu'),
('0012', 'Wulan Sari', 'Perpanjang', CURDATE(), 'Menunggu');

INSERT INTO aktivitas (ikon, teks, waktu) VALUES
('users', 'Pengguna baru mendaftar sebagai Pengguna Jasa', DATE_SUB(NOW(), INTERVAL 2 HOUR)),
('check', 'Permohonan kapal telah disetujui', DATE_SUB(NOW(), INTERVAL 5 HOUR)),
('ticket', 'Nomor antrean 0009 sedang dipanggil', DATE_SUB(NOW(), INTERVAL 6 HOUR)),
('file', 'Permohonan surat menunggu verifikasi', DATE_SUB(NOW(), INTERVAL 26 HOUR));

-- Dua laporan contoh. Angkanya dihitung dari data di atas.
SET @d1 = DATE_FORMAT(DATE_SUB(CURDATE(), INTERVAL 1 MONTH), '%Y-%m-01');
SET @d2 = LAST_DAY(@d1);
INSERT INTO laporan (judul, dari, sampai, catatan, dibuat, oleh, jml_pendaftaran, jml_permohonan, jml_disetujui, jml_ditolak, jml_antrean)
SELECT 'Laporan Bulan Lalu', @d1, @d2, 'Rekap bulanan untuk arsip kantor.', DATE_SUB(NOW(), INTERVAL 1 DAY), 'Admin',
  (SELECT COUNT(*) FROM pendaftaran WHERE tanggal BETWEEN @d1 AND @d2),
  (SELECT COUNT(*) FROM permohonan WHERE tanggal BETWEEN @d1 AND @d2),
  (SELECT COUNT(*) FROM permohonan WHERE tanggal BETWEEN @d1 AND @d2 AND status = 'Disetujui'),
  (SELECT COUNT(*) FROM permohonan WHERE tanggal BETWEEN @d1 AND @d2 AND status = 'Ditolak'),
  (SELECT COUNT(*) FROM antrean WHERE tanggal BETWEEN @d1 AND @d2 AND status = 'Selesai');

SET @d3 = MAKEDATE(YEAR(CURDATE()), 1);
SET @d4 = CURDATE();
INSERT INTO laporan (judul, dari, sampai, catatan, dibuat, oleh, jml_pendaftaran, jml_permohonan, jml_disetujui, jml_ditolak, jml_antrean)
SELECT 'Laporan Tahun Berjalan', @d3, @d4, 'Akumulasi sejak awal tahun.', DATE_SUB(NOW(), INTERVAL 1 DAY), 'Admin',
  (SELECT COUNT(*) FROM pendaftaran WHERE tanggal BETWEEN @d3 AND @d4),
  (SELECT COUNT(*) FROM permohonan WHERE tanggal BETWEEN @d3 AND @d4),
  (SELECT COUNT(*) FROM permohonan WHERE tanggal BETWEEN @d3 AND @d4 AND status = 'Disetujui'),
  (SELECT COUNT(*) FROM permohonan WHERE tanggal BETWEEN @d3 AND @d4 AND status = 'Ditolak'),
  (SELECT COUNT(*) FROM antrean WHERE tanggal BETWEEN @d3 AND @d4 AND status = 'Selesai');