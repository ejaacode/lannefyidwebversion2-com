// ================= LOADING 1 DETIK =================
setTimeout(() => {
    document.getElementById("loading").style.display = "none";
    document.getElementById("content").style.display = "block";

    loadOrderData(); // tampilkan data setelah loading
}, 5000);


// ================= AMBIL DATA PESANAN =================
function loadOrderData() {
    const orderData = JSON.parse(localStorage.getItem("orderData"));
    if (!orderData) return;

    document.getElementById("vPlatform").innerText = orderData.platform;
    document.getElementById("vCategory").innerText = orderData.category;
    document.getElementById("vService").innerText = orderData.service;
    document.getElementById("vUsername").innerText = orderData.username;
    document.getElementById("vQuantity").innerText = orderData.quantity;
    document.getElementById("vTotal").innerText = orderData.total;

    document.getElementById("payTotal").innerText = orderData.total;
}


// ================= QRIS LINK =================
document.getElementById("qrisLink").addEventListener("click", () => {

    const orderData = JSON.parse(localStorage.getItem("orderData"));
    if (!orderData) return;

    const message = `Hallo admin Lannefy ! minta QRIS dong buat pembayaran.
platform = ${orderData.platform}
kategori layanan = ${orderData.category}
layanan = ${orderData.service}
username = ${orderData.username}
jumlah = ${orderData.quantity}
total harga = ${orderData.total}

Terimakasih.`;

    const phone = "6283894934396";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});


// ================= CEK STATUS PESANAN VIA WHATSAPP =================
document.getElementById("checkStatusBtn").addEventListener("click", () => {
    const orderData = JSON.parse(localStorage.getItem("orderData"));
    if (!orderData) return;

    const message = `Hallo admin Lannefy ! Mau cek status pesanan nih.
- Detail pesanan
Username = ${orderData.username}
Platform = ${orderData.platform}
Kategori layanan = ${orderData.category}
Layanan = ${orderData.service}
Kuantitas = ${orderData.quantity}
Total harga = ${orderData.total}

Terimakasih.`;

    const phone = "6283894934396";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
});

// ================= FORCE LIGHT MODE =================
function forceLightMode() {

    // paksa browser menganggap website ini light mode
    document.documentElement.style.colorScheme = "light";

    // ubah meta theme color agar tidak ikut dark mode
    let meta = document.querySelector("meta[name='color-scheme']");
    if (!meta) {
        meta = document.createElement("meta");
        meta.name = "color-scheme";
        document.head.appendChild(meta);
    }

    meta.content = "light";

    // hilangkan efek dark mode bawaan browser
    document.body.style.backgroundColor = "#ffffff";
}


// ================= FORCE MOBILE VIEW =================
function forceMobileView() {

    const mobileWidth = 420; // ukuran layar HP

    if (window.innerWidth > mobileWidth) {

        document.body.style.maxWidth = mobileWidth + "px";
        document.body.style.margin = "0 auto";
        document.body.style.borderLeft = "1px solid #ddd";
        document.body.style.borderRight = "1px solid #ddd";
        document.body.style.minHeight = "100vh";
        document.body.style.background = "#ffffff";

    }
}


// ================= RUN SCRIPT =================
document.addEventListener("DOMContentLoaded", () => {

    forceLightMode();
    forceMobileView();

});


// ================= RESIZE FIX =================
window.addEventListener("resize", () => {

    forceMobileView();

});