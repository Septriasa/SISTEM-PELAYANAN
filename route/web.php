
<?php

$page = $_GET['page'] ?? 'dashboard';

// Halaman login
if ($page === 'login') {
    include __DIR__ . '/../pages/login.php';
    exit;
}

// Proses logout
if ($page === 'logout') {
    include __DIR__ . '/../pages/logout.php';
    exit;
}

// Periksa status login admin
if (!isset($_SESSION['admin_id'])) {
    header("Location: index.php?page=login");
    exit;
}

// Halaman utama admin
include __DIR__ . '/../pages/admin/index.php';

?>
