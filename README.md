# 🍵 TryMatcha | Premium Japanese Tea

![TryMatcha Banner](https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&q=80&w=1200)

**TryMatcha** adalah aplikasi web modern yang dirancang untuk memberikan pengalaman berbelanja teh matcha premium asal Jepang secara online. Dengan desain yang elegan, transisi yang halus, dan sistem keranjang belanja yang intuitif, TryMatcha menghadirkan nuansa ketenangan "Farm to Cup" langsung ke layar Anda.

---

## ✨ Fitur Utama

-   **Catalog Produk Premium:** Menampilkan berbagai varian matcha mulai dari *Iced Matcha Latte* hingga *Ceremonial Grade*.
-   **Sistem Keranjang Interaktif:** Tambahkan produk ke keranjang dengan satu klik, lengkap dengan penyimpanan otomatis menggunakan `LocalStorage`.
-   **Pengalaman Checkout Mulus:** Form pesanan khusus untuk pelanggan *dine-in* dengan pilihan metode pembayaran (Kasir atau Online).
-   **Desain Responsif & Modern:** Tampilan yang optimal di perangkat mobile maupun desktop menggunakan CSS Grid dan Flexbox.
-   **Animasi Flow:** Transisi halaman dan elemen yang dinamis didukung oleh library **AOS (Animate On Scroll)**.
-   **Integrasi Lokasi:** Peta interaktif Google Maps untuk menemukan cabang café terdekat.

---

## 🛠️ Teknologi yang Digunakan

| Komponen | Teknologi |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Typography** | Google Fonts (DM Serif Display & Outfit) |
| **Icons** | Font Awesome 6.4.0 |
| **Animation** | AOS (Animate On Scroll) |
| **State Management** | Browser LocalStorage |

---

## 📐 Arsitektur & Alur Kerja

Berikut adalah alur interaksi pengguna dalam aplikasi TryMatcha:

```mermaid
graph TD
    A[Pengunjung Web] -->|Melihat Menu| B(Index Page)
    B -->|Tambah ke Keranjang| C{LocalStorage}
    C -->|Update UI| D[Ikon Keranjang]
    D -->|Klik Keranjang| E(Cart Page)
    E -->|Update Qty/Hapus| C
    E -->|Isi Data & Checkout| F[Konfirmasi Pesanan]
    F -->|Reset Keranjang| C
    F -->|Redirect| B
```

---

## 📂 Struktur Proyek

```text
TryMatcha/
├── images/             # Aset gambar lokal (produk & tim)
├── index.html          # Halaman utama & catalog
├── cart.html           # Halaman keranjang & checkout
├── style.css           # Styling utama & desain sistem
└── script.js           # Logika keranjang & interaksi UI
```

---

## 🚀 Cara Menjalankan Project

1.  **Clone atau Unduh** semua file dalam direktori ini.
2.  Buka file `index.html` menggunakan browser pilihan Anda (Chrome, Edge, Firefox).
3.  Untuk pengalaman terbaik saat pengembangan, gunakan ekstensi **Live Server** di VS Code.

---

## 📄 Lisensi

&copy; 2025 **TryMatcha**. Dikembangkan oleh **Tycami Tech**.
