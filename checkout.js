document.addEventListener('DOMContentLoaded', () => {
    loadCheckoutData();
    setupPaymentOptions();
    handleCheckoutForm();
});

function loadCheckoutData() {
    const checkoutItems = JSON.parse(localStorage.getItem('manlova_checkout_items')) || [];
    const container = document.getElementById('orderItemsList');
    const subtotalText = document.getElementById('subtotalText');
    const grandTotalText = document.getElementById('grandTotalText');

    if (checkoutItems.length === 0) {
        window.location.href = 'index.html';
        return;
    }

    let subtotal = 0;
    container.innerHTML = '';

    checkoutItems.forEach(item => {
        const itemTotal = item.numericPrice * item.qty;
        subtotal += itemTotal;
        const div = document.createElement('div');
        div.className = 'order-item-checkout';
        div.innerHTML = `
            <span class="item-name">${item.title} (${item.size}) x${item.qty}</span>
            <span class="item-price">Rp ${itemTotal.toLocaleString('id-ID')}</span>
        `;
        container.appendChild(div);
    });

    const fee = 5000;
    subtotalText.textContent = 'Rp ' + subtotal.toLocaleString('id-ID');
    grandTotalText.textContent = 'Rp ' + (subtotal + fee).toLocaleString('id-ID');
}

function setupPaymentOptions() {
    const pOptions = document.querySelectorAll('.payment-option');
    pOptions.forEach(opt => {
        opt.addEventListener('click', function () {
            pOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            this.querySelector('input').checked = true;
        });
    });

    const dOptions = document.querySelectorAll('.delivery-option');
    dOptions.forEach(opt => {
        opt.addEventListener('click', function () {
            dOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            this.querySelector('input[type="radio"]').checked = true;
            toggleDeliveryFields();
        });
    });
}

function toggleDeliveryFields() {
    const deliveryRadio = document.querySelector('input[name="deliveryMethod"]:checked');
    if (!deliveryRadio) return;

    const deliveryMethod = deliveryRadio.value;
    const addressField = document.getElementById('addressField');
    if (deliveryMethod === 'delivery') {
        addressField.classList.remove('hidden');
        document.getElementById('userAddress').required = true;
    } else {
        addressField.classList.add('hidden');
        document.getElementById('userAddress').required = false;
    }
}

function handleCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('userName').value;
        const phone = document.getElementById('userPhone').value;
        const notes = document.getElementById('orderNotes').value;
        const paymentMethod = document.querySelector('input[name="paymentType"]:checked').value;
        const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked').value;
        const address = document.getElementById('userAddress').value;

        const checkoutItems = JSON.parse(localStorage.getItem('manlova_checkout_items')) || [];
        let subtotal = 0;
        checkoutItems.forEach(item => subtotal += (item.numericPrice * item.qty));

        const finalTotal = subtotal + 5000;

        // Simpan ke localStorage (Static Version)
        const orderId = 'ORD-' + Date.now();
        const user = JSON.parse(localStorage.getItem('manlova_user')) || {};

        const newOrder = {
            id: orderId,
            user_id: user.id || null,
            customerName: name,
            customerPhone: phone,
            items: checkoutItems.map(item => ({ ...item })),
            totalPrice: finalTotal,
            paymentMethod: paymentMethod,
            deliveryMethod: deliveryMethod,
            address: deliveryMethod === 'delivery' ? address : 'Ambil di Toko',
            notes: notes,
            status: 'Pending',
            createdAt: new Date().toISOString()
        };

        // Get existing orders
        let orders = JSON.parse(localStorage.getItem('manlova_orders')) || [];
        orders.push(newOrder);
        localStorage.setItem('manlova_orders', JSON.stringify(orders));

        // Hapus barang yang sudah dibayar dari keranjang utama
        const mainCart = JSON.parse(localStorage.getItem('manlova_cart')) || [];
        const remainingCart = mainCart.filter(item => {
            return !checkoutItems.some(checkoutItem => checkoutItem.id === item.id);
        });
        localStorage.setItem('manlova_cart', JSON.stringify(remainingCart));
        localStorage.removeItem('manlova_checkout_items');

        // Redirect ke Halaman Pembayaran
        window.location.href = `payment.html?id=${orderId}`;
    });
}

function showSuccessState(orderId, total) {
    const mainContent = document.querySelector('.checkout-grid');
    mainContent.innerHTML = `
        <div class="success-card card-premium fade-in" style="grid-column: 1 / -1; text-align: center; padding: 4rem;">
            <div class="success-icon" style="font-size: 5rem; margin-bottom: 2rem;">✅</div>
            <h2 style="color: #2D6A4F; border: none;">Pesanan Berhasil!</h2>
            <p style="font-size: 1.2rem; margin-bottom: 2rem;">
                Terima kasih, pesanan Anda <strong>${orderId}</strong> telah terinput di sistem kami.<br>
                Total Pembayaran: <strong>Rp ${total.toLocaleString('id-ID')}</strong>
            </p>
            <div class="payment-instructions" style="background: var(--cream-light); padding: 2rem; border-radius: 20px; margin-bottom: 2rem; text-align: left; max-width: 500px; margin-left: auto; margin-right: auto;">
                <h4 style="margin-bottom: 1rem;">Langkah Selanjutnya:</h4>
                <ol style="margin-left: 1.5rem; line-height: 1.8;">
                    <li>Lakukan transfer sesuai metode yang Anda pilih.</li>
                    <li>Sistem kami akan memverifikasi pembayaran Anda secara otomatis.</li>
                    <li>Status pengiriman dapat dilihat di akun Anda (Fitur segera hadir).</li>
                </ol>
            </div>
            <button class="btn-primary" onclick="window.location.href='index.html'" style="padding: 1rem 3rem;">Kembali ke Beranda</button>
            <p style="margin-top: 2rem; font-size: 0.9rem; color: var(--text-light);">
                Butuh bantuan? <a href="https://wa.me/6287757259614" target="_blank" style="color: var(--brown-medium); font-weight: 600;">Hubungi via WhatsApp</a>
            </p>
        </div>
    `;
}
