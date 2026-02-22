<?php
require_once 'config.php';

$action = $_GET['action'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if ($action === 'register') {
        $name = $data['name'] ?? '';
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';

        if (!$name || !$email || !$password) {
            response(false, 'Data tidak lengkap');
        }

        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

        try {
            $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
            $stmt->execute([$name, $email, $hashedPassword]);
            response(true, 'Pendaftaran berhasil');
        }
        catch (PDOException $e) {
            if ($e->getCode() == 23000) {
                response(false, 'Email sudah terdaftar');
            }
            response(false, 'Gagal mendaftar: ' . $e->getMessage());
        }
    }

    if ($action === 'login') {
        $email = $data['email'] ?? '';
        $password = $data['password'] ?? '';

        if (!$email || !$password) {
            response(false, 'Email dan password harus diisi');
        }

        $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password'])) {
            unset($user['password']); // Jangan kirim password
            response(true, 'Login berhasil', $user);
        }
        else {
            response(false, 'Email atau password salah');
        }
    }
}

response(false, 'Aksi tidak valid');
?>
