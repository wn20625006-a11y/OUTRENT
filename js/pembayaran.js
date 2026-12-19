
const checkoutData = JSON.parse(
    localStorage.getItem("outrent_checkout") || "null"
);

const paymentForm = document.getElementById("payment-form");

function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
}

// Periksa data checkout
if (
    !checkoutData ||
    !checkoutData.booking ||
    !checkoutData.booking.items ||
    checkoutData.booking.items.length === 0
) {
    alert("Data checkout tidak ditemukan.");

    window.location.href = "katalog.html";

} else {

    document.getElementById("payment-total").textContent =
        formatRupiah(checkoutData.booking.total);

}

// Proses simulasi pembayaran
paymentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!checkoutData) return;

    const selectedMethod = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    if (!selectedMethod) {
        alert("Silakan pilih metode pembayaran.");
        return;
    }

    const confirmPayment = confirm(
        "Apakah kamu yakin ingin menyelesaikan simulasi pembayaran?"
    );

    if (!confirmPayment) return;

    // Membuat nomor transaksi
    const orderId =
        "OUT-" +
        Date.now().toString().slice(-10);

    // Membuat data transaksi
    const transaction = {
        orderId: orderId,

        customer: checkoutData.customer,

        booking: checkoutData.booking,

        payment: {
            method: selectedMethod.value,
            status: "Berhasil (Simulasi)",
            paidAt: new Date().toISOString()
        },

        orderStatus: "Menunggu Pengambilan",

        createdAt: new Date().toISOString()
    };

    // Mengambil riwayat transaksi
    const orders = JSON.parse(
        localStorage.getItem("outrent_orders") || "[]"
    );

    // Menyimpan transaksi baru
    orders.push(transaction);

    localStorage.setItem(
        "outrent_orders",
        JSON.stringify(orders)
    );

    // Simpan transaksi terakhir
    localStorage.setItem(
        "outrent_last_order",
        JSON.stringify(transaction)
    );

    // Kosongkan keranjang setelah pembayaran
    localStorage.removeItem("outrent_cart");

    localStorage.removeItem("outrent_booking");

    localStorage.removeItem("outrent_checkout");

    // Menuju bukti transaksi
    window.location.href = "bukti-pesanan.html";

});
