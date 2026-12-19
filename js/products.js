
// ========================================
// DATA AWAL PRODUK OUTRENT
// ========================================

const defaultProducts = [
    {
        id: 1,
        name: "Tenda Naturehike Cloud Up 3",
        category: "Tenda",
        price: 75000,
        stock: 5,
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d",
        description: "Tenda camping kapasitas 3 orang."
    },
    {
        id: 2,
        name: "Carrier Consina 60L",
        category: "Carrier",
        price: 45000,
        stock: 8,
        image: "https://images.unsplash.com/photo-1622260614153-03223fb72052",
        description: "Tas carrier untuk pendakian."
    },
    {
        id: 3,
        name: "Sleeping Bag Outdoor",
        category: "Sleeping Bag",
        price: 25000,
        stock: 10,
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4",
        description: "Sleeping bag nyaman untuk camping."
    },
    {
        id: 4,
        name: "Kompor Portable Camping",
        category: "Peralatan Masak",
        price: 30000,
        stock: 6,
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d",
        description: "Kompor praktis untuk kegiatan outdoor."
    },
    {
        id: 5,
        name: "Meja Lipat Camping",
        category: "Peralatan Masak",
        price: 35000,
        stock: 4,
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d",
        description: "Meja portable untuk kebutuhan camping."
    },
    {
        id: 6,
        name: "Matras Camping",
        category: "Matras",
        price: 15000,
        stock: 12,
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4",
        description: "Matras nyaman untuk alas tidur."
    },
    {
        id: 7,
        name: "Headlamp Outdoor",
        category: "Aksesoris",
        price: 12000,
        stock: 15,
        image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d",
        description: "Lampu kepala untuk aktivitas malam."
    },
    {
        id: 8,
        name: "Trekking Pole",
        category: "Aksesoris",
        price: 20000,
        stock: 7,
        image: "https://images.unsplash.com/photo-1551632811-561732d1e306",
        description: "Tongkat pendakian untuk membantu perjalanan."
    }
];

// ========================================
// INISIALISASI LOCAL STORAGE
// ========================================

function getProducts() {

    const savedProducts = localStorage.getItem("outrent_products");

    if (savedProducts === null) {

        localStorage.setItem(
            "outrent_products",
            JSON.stringify(defaultProducts)
        );

        return defaultProducts;

    }

    try {

        const parsedProducts = JSON.parse(savedProducts);

        return Array.isArray(parsedProducts)
            ? parsedProducts
            : defaultProducts;

    } catch (error) {

        console.error("Data produk tidak valid:", error);

        return defaultProducts;

    }

}

// ========================================
// DATA PRODUK UTAMA
// ========================================

let products = getProducts();

// ========================================
// MENYIMPAN PRODUK
// ========================================

function saveProducts(newProducts) {

    products = newProducts;

    localStorage.setItem(
        "outrent_products",
        JSON.stringify(products)
    );

}

// ========================================
// MENCARI PRODUK BERDASARKAN ID
// ========================================

function findProductById(id) {

    return products.find(
        product => Number(product.id) === Number(id)
    );

}
