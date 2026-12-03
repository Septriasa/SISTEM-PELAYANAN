<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

require_once __DIR__ . '/assets/config/koneksi.php';
require_once __DIR__ . '/assets/component/fungsi.php';
require_once __DIR__ . '/route/web.php';
?>
