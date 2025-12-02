// Inisialisasi Library AOS (Animate On Scroll)
AOS.init({
    duration: 1500, // Durasi animasi dalam milidetik
    once: true,     // Animasi hanya terjadi sekali saat scroll ke bawah
    offset: 150     // Jarak scroll sebelum animasi mulai
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
        navbar.style.padding = "15px 5%";
    } else {
        navbar.style.boxShadow = "none";
        navbar.style.padding = "20px 5%";
    }
});

// Simple Cart Interaction
// Cart Interaction with LocalStorage
const addBtns = document.querySelectorAll('.add-btn');
const cartBtn = document.querySelector('.cart-btn');

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('matchaCart')) || [];

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBtn.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> Cart (${totalItems})`;
}

// Initialize count on load
updateCartCount();

addBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();

        // Animation
        btn.style.transform = "scale(0.8)";
        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 100);

        // Get Product Data
        const card = btn.closest('.product-card');
        const name = card.querySelector('h4').innerText;
        const priceText = card.querySelector('p').innerText;
        const price = parseInt(priceText.replace(/[^0-9]/g, ''));
        const image = card.querySelector('img').src;

        // Add to Cart
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });
        }

        // Save to LocalStorage
        localStorage.setItem('matchaCart', JSON.stringify(cart));
        updateCartCount();

        // Visual Feedback
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        setTimeout(() => {
            btn.innerHTML = originalText;
        }, 1000);
    });
});

// Navigate to cart page
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'cart.html';
});

// Mobile Menu Toggle (Sederhana)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
mobileMenuBtn.addEventListener('click', () => {
    alert("Menu Mobile akan muncul di sini (Anda bisa kembangkan fitur ini lebih lanjut!)");
});