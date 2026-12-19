
// ====================================
// DATA LOCAL STORAGE
// ====================================

function getOrders() {
    return JSON.parse(
        localStorage.getItem("outrent_orders") || "[]"
    );
}

function getProducts() {
    return products;
}

// ====================================
// FORMAT RUPIAH
// ====================================

function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(value);
}

// ====================================
// FORMAT TANGGAL
// ====================================

function formatDate(date) {

    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString(
        "id-ID",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}

// ====================================
// DASHBOARD STATISTIK
// ====================================

function loadStatistics() {

    const orders = getOrders();
    const productList = getProducts();

    const totalProducts = productList.length;

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(order =>
        order.orderStatus === "Menunggu Pengambilan"
    ).length;

    // Hanya transaksi simulasi berhasil
    const totalRevenue = orders.reduce((total, order) => {

        if (
            order.payment &&
            order.payment.status === "Berhasil (Simulasi)"
        ) {
            return total + Number(order.booking.total || 0);
        }

        return total;

    }, 0);

    document.getElementById("total-products").textContent =
        totalProducts;

    document.getElementById("total-orders").textContent =
        totalOrders;

    document.getElementById("pending-orders").textContent =
        pendingOrders;

    document.getElementById("total-revenue").textContent =
        formatRupiah(totalRevenue);

}

// ====================================
// TRANSAKSI TERBARU
// ====================================

function loadRecentTransactions() {

    const orders = getOrders();

    const table = document.getElementById("transaction-table");

    const empty = document.getElementById("empty-transactions");

    table.innerHTML = "";

    if (orders.length === 0) {

        empty.style.display = "block";

        return;

    }

    empty.style.display = "none";

    // Urutkan transaksi terbaru
    const recentOrders = [...orders]
        .sort((a, b) =>
            new Date(b.createdAt) - new Date(a.createdAt)
        )
        .slice(0, 5);

    recentOrders.forEach(order => {

        const row = document.createElement("tr");

        const cells = [
            order.orderId,
            order.customer.name,
            formatDate(order.booking.startDate),
            formatRupiah(order.booking.total)
        ];

        cells.forEach(value => {

            const td = document.createElement("td");

            td.textContent = value;

            row.appendChild(td);

        });

        // Status transaksi
        const statusCell = document.createElement("td");

        const status = document.createElement("span");

        status.className = "status";

        status.textContent = order.orderStatus || "Belum diketahui";

        if (order.orderStatus === "Menunggu Pengambilan") {
            status.classList.add("pending");
        } else if (order.orderStatus === "Selesai") {
            status.classList.add("success");
        } else {
            status.classList.add("other");
        }

        statusCell.appendChild(status);

        row.appendChild(statusCell);

        table.appendChild(row);

    });

}

// ====================================
// GRAFIK PENDAPATAN BULANAN
// ====================================

function loadRevenueChart() {

    const orders = getOrders();

    const chart = document.getElementById("revenue-chart");

    const year = new Date().getFullYear();

    document.getElementById("chart-year").textContent = year;

    const months = [
        "Jan", "Feb", "Mar", "Apr",
        "Mei", "Jun", "Jul", "Agu",
        "Sep", "Okt", "Nov", "Des"
    ];

    const revenue = Array(12).fill(0);

    orders.forEach(order => {

        if (
            !order.payment ||
            order.payment.status !== "Berhasil (Simulasi)"
        ) {
            return;
        }

        const date = new Date(order.payment.paidAt);

        if (Number.isNaN(date.getTime())) return;

        if (date.getFullYear() !== year) return;

        const month = date.getMonth();

        revenue[month] += Number(order.booking.total || 0);

    });

    const maxRevenue = Math.max(...revenue, 1);

    chart.innerHTML = "";

    months.forEach((month, index) => {

        const column = document.createElement("div");

        column.className = "chart-column";

        const bar = document.createElement("div");

        bar.className = "chart-bar";

        if (index === new Date().getMonth()) {
            bar.classList.add("current");
        }

        const height = revenue[index] > 0
            ? (revenue[index] / maxRevenue) * 100
            : 2;

        bar.style.height = height + "%";

        bar.title = formatRupiah(revenue[index]);

        const label = document.createElement("span");

        label.textContent = month;

        column.append(bar, label);

        chart.appendChild(column);

    });

}

// ====================================
// INFORMASI STOK PRODUK
// ====================================

function loadStockOverview() {

    const productList = getProducts();

    const container = document.getElementById("stock-overview");

    container.innerHTML = "";

    productList.slice(0, 6).forEach(product => {

        const item = document.createElement("div");

        item.className = "stock-item";

        const name = document.createElement("strong");

        name.textContent = product.name;

        const stock = document.createElement("span");

        stock.textContent = "Stok tersedia: " + product.stock;

        if (product.stock <= 3) {
            stock.classList.add("stock-low");
        }

        item.append(name, stock);

        container.appendChild(item);

    });

}

// ====================================
// JALANKAN DASHBOARD
// ====================================

function initializeDashboard() {

    loadStatistics();

    loadRecentTransactions();

    loadRevenueChart();

    loadStockOverview();

}

initializeDashboard();
