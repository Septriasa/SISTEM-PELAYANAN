
<?php

// Halaman default
$page = $_GET['page'] ?? 'beranda';

// =============================================
// 1. HALAMAN LOGIN
// =============================================
if ($page === 'login') {
    include __DIR__ . '/../pages/login.php';
    exit;
}

// =============================================
// 2. PROSES LOGOUT
// =============================================
if ($page === 'logout') {
    include __DIR__ . '/../pages/logout.php';
    exit;
}

// =============================================
// 3. HALAMAN USER (TANPA LOGIN ADMIN)
// =============================================
$halaman_user = [
    'beranda' => __DIR__ . '/../pages/user/user-page/beranda.php',
    'antrean-online' => __DIR__ . '/../pages/user/user-page/antrean-online.php'
];

if (isset($halaman_user[$page])) {
    include $halaman_user[$page];
    exit;
}

// =============================================
// 4. PERIKSA LOGIN ADMIN
// =============================================
if (!isset($_SESSION['admin_id'])) {
    header("Location: index.php?page=login");
    exit;
}

// =============================================
// 5. HALAMAN ADMIN
// =============================================
include __DIR__ . '/../pages/admin/index.php';

?>
