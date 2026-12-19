
const transaction = JSON.parse(
    localStorage.getItem("outrent_last_order") || "null"
);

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

if (!transaction) {

    alert("Bukti penyewaan tidak ditemukan.");

    window.location.href = "index.html";

} else {

    document.getElementById("receipt-id").textContent =
        transaction.orderId;

    document.getElementById("receipt-name").textContent =
        transaction.customer.name;

    document.getElementById("receipt-email").textContent =
        transaction.customer.email;

    document.getElementById("receipt-method").textContent =
        transaction.payment.method;

    document.getElementById("receipt-status").textContent =
        transaction.payment.status;

    document.getElementById("receipt-start").textContent =
        formatDate(transaction.booking.startDate);

    document.getElementById("receipt-end").textContent =
        formatDate(transaction.booking.endDate);

    document.getElementById("receipt-total").textContent =
        rupiah(transaction.booking.total);

    const itemsContainer =
        document.getElementById("receipt-items");

    transaction.booking.items.forEach(item => {

        const row = document.createElement("div");

        row.className = "receipt-product";

        const name = document.createElement("span");

        name.textContent =
            `${item.name} × ${item.quantity}`;

        const price = document.createElement("strong");

        price.textContent = rupiah(
            item.price *
            item.quantity *
            transaction.booking.days
        );

        row.append(name, price);

        itemsContainer.appendChild(row);

    });

}
