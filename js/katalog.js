
// ========================================
// OUTRENT - SISTEM KATALOG PRODUK
// ========================================


// ========================================
// MENGAMBIL ELEMEN HTML
// ========================================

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

const cartCount =
    document.getElementById("cart-count");


// ========================================
// FORMAT RUPIAH
// ========================================

function formatRupiah(number) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(Number(number) || 0);

}


// ========================================
// MEMUAT DATA PRODUK TERBARU
// ========================================

function refreshProducts() {

    products = getProducts();

}


// ========================================
// MENGAMBIL DATA KERANJANG
// ========================================

function getCart() {

    try {

        const cart = JSON.parse(
            localStorage.getItem("outrent_cart") || "[]"
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        console.error("Gagal membaca keranjang:", error);

        return [];

    }

}


// ========================================
// MEMPERBARUI JUMLAH KERANJANG
// ========================================

function updateCartCount() {

    const cart = getCart();

    const total = cart.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
    );

    if (cartCount) {

        cartCount.textContent = total;

    }

}


// ========================================
// MENAMPILKAN PRODUK
// ========================================

function displayProducts(data) {

    if (!productContainer) return;

    productContainer.innerHTML = "";

    if (productCount) {

        productCount.textContent =
            `Menampilkan ${data.length} produk`;

    }

    // Jika produk kosong
    if (data.length === 0) {

        const emptyState = document.createElement("div");

        emptyState.className = "empty-state";

        emptyState.innerHTML = `
            <h3>Produk tidak ditemukan</h3>
            <p>Coba gunakan kata kunci lainnya.</p>
        `;

        productContainer.appendChild(emptyState);

        return;

    }


    // Membuat kartu produk
    data.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";


        // Area gambar
        const imageWrapper = document.createElement("div");

        imageWrapper.className = "product-image";


        const image = document.createElement("img");

        image.src = product.image ||
            "https://placehold.co/600x400/e9dfc9/285a39?text=OUTRENT";

        image.alt = product.name;

        image.onerror = function() {

            this.onerror = null;

            this.src =
                "https://placehold.co/600x400/e9dfc9/285a39?text=OUTRENT";

        };


        const categoryBadge = document.createElement("span");

        categoryBadge.className = "category-badge";

        categoryBadge.textContent = product.category;


        imageWrapper.append(image, categoryBadge);


        // Area informasi produk
        const content = document.createElement("div");

        content.className = "product-content";


        const name = document.createElement("h3");

        name.textContent = product.name;


        const description = document.createElement("p");

        description.className = "product-description";

        description.textContent = product.description || "";


        const stock = document.createElement("p");

        stock.className = "product-stock";

        stock.textContent =
            `Stok tersedia: ${product.stock}`;


        const price = document.createElement("div");

        price.className = "product-price";

        price.textContent = formatRupiah(product.price);


        const priceUnit = document.createElement("span");

        priceUnit.textContent = " / hari";

        price.appendChild(priceUnit);


        // Tombol keranjang
        const button = document.createElement("button");

        button.className = "btn-rent";

        button.dataset.productId = product.id;

        button.type = "button";


        if (Number(product.stock) <= 0) {

            button.textContent = "Stok Habis";

            button.disabled = true;

        } else {

            button.textContent = "Tambah ke Keranjang";

        }


        // Gabungkan elemen
        content.append(
            name,
            description,
            stock,
            price,
            button
        );

        card.append(imageWrapper, content);

        productContainer.appendChild(card);

    });

}


// ========================================
// PENCARIAN DAN FILTER PRODUK
// ========================================

function filterProducts() {

    refreshProducts();

    const keyword = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const category = categoryFilter
        ? categoryFilter.value
        : "";

    const sort = sortFilter
        ? sortFilter.value
        : "";


    // Filter berdasarkan nama dan kategori
    let filtered = products.filter(product => {

        const matchesName =
            product.name.toLowerCase().includes(keyword);

        const matchesCategory =
            category === "" ||
            category === "Semua" ||
            product.category === category;

        return matchesName && matchesCategory;

    });


    // Urutkan harga termurah
    if (sort === "low") {

        filtered.sort(
            (a, b) => a.price - b.price
        );

    }


    // Urutkan harga termahal
    if (sort === "high") {

        filtered.sort(
            (a, b) => b.price - a.price
        );

    }


    // Urutkan berdasarkan nama
    if (sort === "name") {

        filtered.sort(
            (a, b) => a.name.localeCompare(b.name)
        );

    }


    displayProducts(filtered);

}


// ========================================
// NOTIFIKASI
// ========================================

function showToast(message) {

    const toast = document.getElementById("toast");

    if (!toast) {

        alert(message);

        return;

    }

    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


// ========================================
// MENAMBAHKAN PRODUK KE KERANJANG
// ========================================

function addToCart(productId) {

    // Ambil data produk terbaru
    refreshProducts();

    const product = products.find(
        item => Number(item.id) === Number(productId)
    );


    if (!product) {

        showToast("Produk tidak ditemukan!");

        return;

    }


    if (Number(product.stock) <= 0) {

        showToast("Stok produk habis!");

        return;

    }


    let cart = getCart();


    const existingItem = cart.find(
        item => Number(item.id) === Number(productId)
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


    // Simpan keranjang
    localStorage.setItem(
        "outrent_cart",
        JSON.stringify(cart)
    );


    updateCartCount();

    showToast("Produk berhasil ditambahkan!");

}


// ========================================
// EVENT TOMBOL TAMBAH KERANJANG
// ========================================

if (productContainer) {

    productContainer.addEventListener("click", function(event) {

        const button = event.target.closest("[data-product-id]");

        if (!button || button.disabled) return;

        const productId = Number(button.dataset.productId);

        addToCart(productId);

    });

}


// ========================================
// EVENT PENCARIAN
// ========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterProducts
    );

}


// ========================================
// EVENT FILTER KATEGORI
// ========================================

if (categoryFilter) {

    categoryFilter.addEventListener(
        "change",
        filterProducts
    );

}


// ========================================
// EVENT PENGURUTAN
// ========================================

if (sortFilter) {

    sortFilter.addEventListener(
        "change",
        filterProducts
    );

}


// ========================================
// MEMPERBARUI KATALOG SAAT KEMBALI
// KE TAB BROWSER
// ========================================

window.addEventListener("focus", function() {

    filterProducts();

    updateCartCount();

});


// ========================================
// MENJALANKAN KATALOG
// ========================================

refreshProducts();

displayProducts(products);

updateCartCount();
