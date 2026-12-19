
const productContainer =
    document.getElementById("product-container");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const sortFilter =
    document.getElementById("sortFilter");

const productCount =
    document.getElementById("product-count");

// Format rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// Mengambil keranjang dari LocalStorage
function getCart() {
    return JSON.parse(
        localStorage.getItem("outrent_cart") || "[]"
    );
}

// Memperbarui jumlah keranjang
function updateCartCount() {
    const cart = getCart();

    const total = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent = total;
}

// Menampilkan produk
function displayProducts(data) {

    productContainer.innerHTML = "";

    productCount.textContent =
        `Menampilkan ${data.length} produk`;

    if (data.length === 0) {
        productContainer.innerHTML = `
            <div class="empty-state">
                <h3>Produk tidak ditemukan</h3>
                <p>Coba gunakan kata kunci lainnya.</p>
            </div>
        `;
        return;
    }

    data.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.src='https://placehold.co/600x400/e9dfc9/285a39?text=OUTRENT'"
                >

                <span class="category-badge">
                    ${product.category}
                </span>

            </div>

            <div class="product-content">

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <p class="product-stock">
                    Stok tersedia: ${product.stock}
                </p>

                <div class="product-price">
                    ${formatRupiah(product.price)}
                    <span>/ hari</span>
                </div>

                <button
                    class="btn-rent"
                    data-product-id="${product.id}"
                    ${product.stock <= 0 ? "disabled" : ""}
                >
                    ${product.stock <= 0
                        ? "Stok Habis"
                        : "Tambah ke Keranjang"}
                </button>

            </div>
        `;

        productContainer.appendChild(card);

    });

}

// Filter dan pencarian
function filterProducts() {

    const keyword =
        searchInput.value.toLowerCase();

    const category =
        categoryFilter.value;

    const sort =
        sortFilter.value;

    let filtered = products.filter(product => {

        const matchesName =
            product.name.toLowerCase().includes(keyword);

        const matchesCategory =
            category === "Semua" ||
            product.category === category;

        return matchesName && matchesCategory;

    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    displayProducts(filtered);
}

// Notifikasi
function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}

// Menambahkan produk ke keranjang
function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product || product.stock <= 0) return;

    let cart = getCart();

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {

        if (existingItem.quantity >= product.stock) {
            showToast("Jumlah melebihi stok tersedia!");
            return;
        }

        existingItem.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });

    }

    localStorage.setItem(
        "outrent_cart",
        JSON.stringify(cart)
    );

    updateCartCount();

    showToast("Produk berhasil ditambahkan!");

}

// Event tombol produk
productContainer.addEventListener("click", function(event) {

    const button = event.target.closest("[data-product-id]");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    addToCart(productId);

});

// Event filter
searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

sortFilter.addEventListener("change", filterProducts);

// Jalankan saat halaman dibuka
displayProducts(products);

updateCartCount();
