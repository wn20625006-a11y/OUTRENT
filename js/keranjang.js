
// Mengambil elemen HTML
const cartItems = document.getElementById("cart-items");

const startDate = document.getElementById("start-date");
const endDate = document.getElementById("end-date");

const rentalDays = document.getElementById("rental-days");
const totalProducts = document.getElementById("total-products");
const subtotalElement = document.getElementById("subtotal");
const grandTotal = document.getElementById("grand-total");

const checkoutButton = document.getElementById("checkout-button");

// Mengambil data keranjang
function getCart() {
    return JSON.parse(
        localStorage.getItem("outrent_cart") || "[]"
    );
}

// Menyimpan keranjang
function saveCart(cart) {
    localStorage.setItem(
        "outrent_cart",
        JSON.stringify(cart)
    );
}

// Format rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// Menghitung jumlah hari
function calculateDays() {

    if (!startDate.value || !endDate.value) {
        return 0;
    }

    const start = new Date(startDate.value + "T00:00:00");
    const end = new Date(endDate.value + "T00:00:00");

    const difference = end - start;

    const days = difference / (1000 * 60 * 60 * 24);

    return days > 0 ? days : 0;
}

// Mengatur tanggal minimum
function setDateMinimum() {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    startDate.min = localToday;
    endDate.min = startDate.value || localToday;
}

setDateMinimum();

// Memperbarui tanggal pengembalian
startDate.addEventListener("change", function() {

    endDate.min = startDate.value;

    if (endDate.value && endDate.value <= startDate.value) {
        endDate.value = "";
    }

    renderCart();

});

endDate.addEventListener("change", renderCart);

// Menampilkan keranjang
function renderCart() {

    const cart = getCart();

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Keranjang Masih Kosong</h3>

                <p>
                    Yuk, temukan perlengkapan
                    outdoor favoritmu!
                </p>

                <a href="katalog.html">
                    Jelajahi Produk
                </a>
            </div>
        `;

        updateSummary(0, 0, 0);
        updateCartCount();

        return;
    }

    cart.forEach(item => {

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = formatRupiah(item.price) + " / hari";

        const quantity = document.createElement("div");
        quantity.className = "quantity-control";

        const decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.addEventListener("click", () => changeQuantity(item.id, -1));

        const quantityText = document.createElement("span");
        quantityText.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.addEventListener("click", () => changeQuantity(item.id, 1));

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "Hapus";
        remove.addEventListener("click", () => removeItem(item.id));

        quantity.append(decrease, quantityText, increase);

        details.append(title, price, quantity, remove);

        itemElement.append(image, details);

        cartItems.appendChild(itemElement);

    });

    calculateTotal();
    updateCartCount();

}

// Mengubah jumlah barang
function changeQuantity(id, change) {

    let cart = getCart();

    const item = cart.find(product => product.id === id);

    if (!item) return;

    const newQuantity = item.quantity + change;

    if (newQuantity < 1) return;

    // Validasi terhadap stok katalog
    const product = products.find(product => product.id === id);

    if (!product || newQuantity > product.stock) {
        alert("Jumlah barang melebihi stok tersedia.");
        return;
    }

    item.quantity = newQuantity;

    saveCart(cart);

    renderCart();

}

// Menghapus produk
function removeItem(id) {

    let cart = getCart();

    cart = cart.filter(item => item.id !== id);

    saveCart(cart);

    renderCart();

}

// Menghitung total
function calculateTotal() {

    const cart = getCart();

    const days = calculateDays();

    const quantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const total = days > 0 ? subtotal * days : 0;

    updateSummary(days, quantity, total);

}

// Memperbarui ringkasan
function updateSummary(days, quantity, total) {

    rentalDays.textContent = days + " Hari";

    totalProducts.textContent = quantity;

    subtotalElement.textContent = formatRupiah(total);

    grandTotal.textContent = formatRupiah(total);

    checkoutButton.disabled =
        quantity === 0 || days <= 0;

}

// Menghitung jumlah keranjang
function updateCartCount() {

    const cart = getCart();

    const total = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = total;

}

// Tombol checkout
function goToCheckout() {

    const cart = getCart();

    const days = calculateDays();

    if (cart.length === 0) {
        alert("Keranjang masih kosong.");
        return;
    }

    if (days <= 0) {
        alert("Silakan tentukan tanggal penyewaan.");
        return;
    }

    const booking = {
        items: cart,
        startDate: startDate.value,
        endDate: endDate.value,
        days: days
    };

    localStorage.setItem(
        "outrent_booking",
        JSON.stringify(booking)
    );

    window.location.href = "checkout.html";

}

// Jalankan halaman
renderCart();
