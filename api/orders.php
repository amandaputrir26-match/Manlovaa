<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    $orderId = $data['id'];
    $userId = $data['user_id'] ?? null;
    $customerName = $data['customerName'];
    $customerPhone = $data['customerPhone'];
    $totalPrice = $data['totalPrice'];
    $paymentMethod = $data['paymentMethod'];
    $deliveryMethod = $data['deliveryMethod'];
    $address = $data['address'];
    $notes = $data['notes'];
    $items = $data['items'];

    try {
        $pdo->beginTransaction();

        $stmt = $pdo->prepare("INSERT INTO orders (id, user_id, customer_name, customer_phone, total_price, payment_method, delivery_method, address, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$orderId, $userId, $customerName, $customerPhone, $totalPrice, $paymentMethod, $deliveryMethod, $address, $notes]);

        $itemStmt = $pdo->prepare("INSERT INTO order_items (order_id, product_id, product_title, size, price, qty) VALUES (?, ?, ?, ?, ?, ?)");
        foreach ($items as $item) {
            $itemStmt->execute([
                $orderId,
                $item['productId'] ?? null,
                $item['title'],
                $item['size'],
                $item['numericPrice'],
                $item['qty']
            ]);
        }

        $pdo->commit();
        response(true, 'Pesanan berhasil disimpan', ['orderId' => $orderId]);
    }
    catch (PDOException $e) {
        $pdo->rollBack();
        response(false, 'Gagal menyimpan pesanan: ' . $e->getMessage());
    }
}

response(false, 'Aksi tidak valid');
?>
