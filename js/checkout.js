
const booking = JSON.parse(
    localStorage.getItem("outrent_booking") || "null"
);

const checkoutForm = document.getElementById("checkout-form");

const checkoutItems = document.getElementById("checkout-items");

function rupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
}

function formatDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}

// Periksa data pemesanan
if (
    !booking ||
    !Array.isArray(booking.items) ||
    booking.items.length === 0 ||
    !booking.startDate ||
    !booking.endDate ||
    booking.days <= 0
) {
    alert("Data penyewaan tidak ditemukan. Silakan ulangi pemesanan.");
    window.location.href = "katalog.html";
} else {

    const subtotal = booking.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const total = subtotal * booking.days;

    // Menampilkan produk
    booking.items.forEach(item => {

        const row = document.createElement("div");
        row.className = "checkout-product";

        const name = document.createElement("span");
        name.textContent = `${item.name} × ${item.quantity}`;

        const price = document.createElement("strong");
        price.textContent = rupiah(
            item.price * item.quantity * booking.days
        );

        row.append(name, price);

        checkoutItems.appendChild(row);

    });

    document.getElementById("booking-start").textContent =
        formatDate(booking.startDate);

    document.getElementById("booking-end").textContent =
        formatDate(booking.endDate);

    document.getElementById("booking-days").textContent =
        booking.days + " Hari";

    document.getElementById("checkout-total").textContent =
        rupiah(total);

    // Simpan total pada data pemesanan
    booking.total = total;

    localStorage.setItem(
        "outrent_booking",
        JSON.stringify(booking)
    );

}

// Proses formulir checkout
checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!booking || !booking.items.length) return;

    const customer = {
        name: document.getElementById("customer-name").value.trim(),
        email: document.getElementById("customer-email").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        address: document.getElementById("customer-address").value.trim(),
        note: document.getElementById("customer-note").value.trim()
    };

    if (
        !customer.name ||
        !customer.email ||
        !customer.phone ||
        !customer.address
    ) {
        alert("Silakan lengkapi informasi penyewa.");
        return;
    }

    const checkoutData = {
        customer: customer,
        booking: booking,
        createdAt: new Date().toISOString()
    };

    localStorage.setItem(
        "outrent_checkout",
        JSON.stringify(checkoutData)
    );

    window.location.href = "pembayaran.html";

});
