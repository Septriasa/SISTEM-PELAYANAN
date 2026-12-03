<?php

$page = $_GET['page'] ?? 'dashboard';

switch ($page) {
    case 'dashboard':
        include __DIR__ . '/../pages/admin/admin-page/dashboard.php';
        break;

    case 'pendaftaran':
        include __DIR__ . '/../pages/admin/admin-page/pendaftaran.php';
        break;

    case 'antrean':
        include __DIR__ . '/../pages/admin/admin-page/antrean.php';
        break;

    case 'laporan':
        include __DIR__ . '/../pages/admin/admin-page/laporan.php';
        break;

    case 'admin':
        include __DIR__ . '/../pages/admin/admin-page/admin.php';
        break;

    case 'reset':
        include __DIR__ . '/../pages/admin/admin-page/reset.php';
        break;

    default:
        include __DIR__ . '/../pages/admin/admin-page/dashboard.php';
        break;
}

?>
