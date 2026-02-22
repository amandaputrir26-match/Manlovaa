document.addEventListener('DOMContentLoaded', () => {
    loadPaymentData();
    startTimer();
});

function loadPaymentData() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('id');

    if (!orderId) {
        window.location.href = 'index.html';
        return;
    }

    const orders = JSON.parse(localStorage.getItem('manlova_orders')) || [];
    const order = orders.find(o => o.id === orderId);

    if (!order) {
        window.location.href = 'index.html';
        return;
    }

    document.getElementById('paymentTotal').textContent = `Rp ${order.totalPrice.toLocaleString('id-ID')}`;

    const instructionsContainer = document.getElementById('paymentInstructions');

    if (order.paymentMethod === 'qris') {
        instructionsContainer.innerHTML = `
            <p>Silakan scan kode QRIS di bawah ini menggunakan aplikasi pembayaran pilihan Anda:</p>
            <div class="qris-image">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=MANLOVA-PAYMENT-${order.id}" alt="QRIS Code">
            </div>
            <p style="font-size: 0.9rem; color: var(--text-light);">Pastikan nominal transfer sesuai dengan total belanja Anda.</p>
        `;
    } else {
        const bankName = order.paymentMethod.toUpperCase();
        instructionsContainer.innerHTML = `
            <p>Silakan lakukan transfer ke rekening berikut:</p>
            <div class="bank-details">
                <div class="bank-item">
                    <h4>Bank</h4>
                    <p>${bankName}</p>
                </div>
                <div class="bank-item">
                    <h4>Nomor Rekening</h4>
                    <p>123 4567 890</p>
                </div>
                <div class="bank-item">
                    <h4>Nama Pemilik</h4>
                    <p>MANLOVA PREMIUM CAKES</p>
                </div>
            </div>
            <p style="font-size: 0.9rem; color: var(--text-light);">Transfer tepat hingga 3 digit terakhir jika tersedia.</p>
        `;
    }
}

function startTimer() {
    let timeLeft = 24 * 60 * 60; // 24 hours
    const timerElement = document.getElementById('paymentTimer');

    const interval = setInterval(() => {
        const hours = Math.floor(timeLeft / 3600);
        const minutes = Math.floor((timeLeft % 3600) / 60);
        const seconds = timeLeft % 60;

        timerElement.textContent =
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        if (timeLeft <= 0) {
            clearInterval(interval);
            timerElement.textContent = "EXPIRED";
        }
        timeLeft--;
    }, 1000);
}

function simulateAutoVerification(orderId) {
    // Simulasi deteksi pembayaran otomatis antara 5-10 detik
    const randomDelay = Math.floor(Math.random() * (10000 - 5000 + 1)) + 5000;

    setTimeout(() => {
        const orders = JSON.parse(localStorage.getItem('manlova_orders')) || [];
        const orderIndex = orders.findIndex(o => o.id === orderId);

        if (orderIndex !== -1) {
            orders[orderIndex].status = 'Paid';
            localStorage.setItem('manlova_orders', JSON.stringify(orders));

            // Tampilkan animasi sukses
            const loader = document.getElementById('scanningLoader');
            if (loader) loader.style.display = 'none';
            const status = document.getElementById('verificationStatus');
            if (status) status.style.display = 'block';

            // Redirect ke beranda setelah 2.5 detik
            setTimeout(() => {
                window.location.href = 'index.html?success=true&orderId=' + orderId;
            }, 2500);
        }
    }, randomDelay);
}

// Initialize payment
document.addEventListener('DOMContentLoaded', () => {
    loadPaymentData();
    startTimer();

    // Trigger simulation if order ID is present
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('id');
    if (orderId) {
        simulateAutoVerification(orderId);
    }
});
