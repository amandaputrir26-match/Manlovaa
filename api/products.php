<?php
require_once 'config.php';

try {
    $stmt = $pdo->query("SELECT * FROM products");
    $products = $stmt->fetchAll();
    response(true, 'Berhasil mengambil produk', $products);
}
catch (PDOException $e) {
    response(false, 'Gagal mengambil produk: ' . $e->getMessage());
}
?>
