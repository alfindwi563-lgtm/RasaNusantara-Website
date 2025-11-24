// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
// ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
    navbarNav.classList.toggle('active');
};

// Toggle class active untuk search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
    searchForm.classList.toggle('active');
    searchBox.focus();
    e.preventDefault();
};

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
    shoppingCart.classList.toggle('active');
    e.preventDefault();
};

// Klik di luar elemen
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
    if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
        navbarNav.classList.remove('active');
    }

    if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
        searchForm.classList.remove('active');
    }

    if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
        shoppingCart.classList.remove('active');
    }
});

// Modal Box
// Data produk (bisa juga dari API/database)
const productsData = {
    1: {
        name: "Pie Susu",
        image: "img/products/1.jpg",
        description: "Pie Susu Bali adalah camilan khas Pulau Dewata yang terkenal dengan kulit tipis dan renyah serta isian fla manis yang lembut.",
        stars: 4,
        price: "IDR 20K"
    },
    2: {
        name: "Abon Sapi",
        image: "img/products/2.jpg", 
        description: "Abon sapi pilihan dengan tekstur yang lembut dan rasa gurih yang pas, cocok untuk lauk sehari-hari.",
        stars: 5,
        price: "IDR 30K"
    },
    3: {
        name: "Bakpia",
        image: "img/products/3.jpg",
        description: "Bakpia khas Jogja dengan isian kacang hijau yang manis dan kulit yang tipis berlapis-lapis.",
        stars: 3,
        price: "IDR 30K"
    },
    4: {
        name: "Kripik Pisang",
        image: "img/products/4.jpg",
        description: "Keripik pisang bali yang renyah dengan rasa manis alami, tanpa pengawet dan bahan kimia.",
        stars: 4,
        price: "IDR 20K"
    },
    5: {
        name: "Kripik Tempe",
        image: "img/products/5.jpg", 
        description: "Keripik tempe dengan bumbu rempah khas, gurih dan renyah cocok untuk camilan keluarga.",
        stars: 4,
        price: "IDR 30K"
    },
    6: {
        name: "Kripik Singkong",
        image: "img/products/6.jpg",
        description: "Keripik singkong balado dengan rasa pedas manis yang menggugah selera, tekstur sangat renyah.",
        stars: 4,
        price: "IDR 30K"
    }
};

// Fungsi untuk membuat bintang
function createStars(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHTML += '<i data-feather="star" class="star-full"></i>';
        } else {
            starsHTML += '<i data-feather="star"></i>';
        }
    }
    return starsHTML;
}

// Fungsi untuk membuka modal
function openProductModal(productId) {
    const product = productsData[productId];
    if (!product) return;
    
    const modal = document.getElementById('item-detail-modal');
    const modalImage = modal.querySelector('.modal-product-image');
    const modalName = modal.querySelector('.modal-product-name');
    const modalDescription = modal.querySelector('.modal-product-description');
    const modalStars = modal.querySelector('.modal-product-stars');
    const modalPrice = modal.querySelector('.modal-product-price');
    
    // Isi data produk ke modal
    modalImage.src = product.image;
    modalImage.alt = product.name;
    modalName.textContent = product.name;
    modalDescription.textContent = product.description;
    modalStars.innerHTML = createStars(product.stars);
    modalPrice.textContent = product.price;
    
    // Tampilkan modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent scroll
    
    // Re-init feather icons untuk bintang baru
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
}

// Fungsi untuk menutup modal
function closeProductModal() {
    const modal = document.getElementById('item-detail-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore scroll
}

// Event listeners ketika DOM ready
document.addEventListener('DOMContentLoaded', function() {
    // Tambahkan event listener ke semua tombol detail
    const detailButtons = document.querySelectorAll('.item-detail-button');
    
    detailButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Ambil product ID dari data attribute atau cara lain
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            
            // Cari product ID berdasarkan nama (bisa disesuaikan)
            let productId = null;
            for (const id in productsData) {
                if (productsData[id].name === productName) {
                    productId = id;
                    break;
                }
            }
            
            if (productId) {
                openProductModal(productId);
            }
        });
    });
    
    // Event listener untuk tombol close
    const closeButton = document.querySelector('.close-icon');
    if (closeButton) {
        closeButton.addEventListener('click', function(e) {
            e.preventDefault();
            closeProductModal();
        });
    }
    
    // Tutup modal ketika klik di luar konten
    const modal = document.getElementById('item-detail-modal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeProductModal();
            }
        });
    }
    
    // Tutup modal dengan ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProductModal();
        }
    });
});

//Carousel
class ProductCarousel {
    constructor() {
        this.carousel = document.querySelector('.carousel');
        this.cards = document.querySelectorAll('.carousel .product-card');
        this.prevBtn = document.querySelector('.carousel-btn.prev');
        this.nextBtn = document.querySelector('.carousel-btn.next');
        this.indicatorsContainer = document.querySelector('.carousel-indicators');
        
        this.currentIndex = 0;
        this.totalCards = this.cards.length;
        this.isAnimating = false;
        this.autoSlideInterval = null;
        
        this.init();
    }

    init() {
        this.createIndicators();
        this.updateCarousel();
        this.addEventListeners();
        this.startAutoSlide();
        
        // Initialize Feather Icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }

    createIndicators() {
        if (!this.indicatorsContainer) return;
        
        this.indicatorsContainer.innerHTML = '';
        for (let i = 0; i < this.totalCards; i++) {
            const indicator = document.createElement('div');
            indicator.className = `indicator ${i === 0 ? 'active' : ''}`;
            indicator.addEventListener('click', () => this.goToSlide(i));
            this.indicatorsContainer.appendChild(indicator);
        }
    }

    updateCarousel() {
        if (this.isAnimating || this.cards.length === 0) return;
        
        this.isAnimating = true;
        
        const cardWidth = this.cards[0].offsetWidth + 32; // card width + gap
        const translateX = -this.currentIndex * cardWidth;
        
        this.carousel.style.transform = `translateX(${translateX}px)`;
        
        // Update indicators
        if (this.indicatorsContainer) {
            const indicators = this.indicatorsContainer.querySelectorAll('.indicator');
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === this.currentIndex);
            });
        }
        
        // Reset animation flag
        setTimeout(() => {
            this.isAnimating = false;
        }, 500);
    }

    nextSlide() {
        if (this.isAnimating) return;
        
        this.currentIndex = (this.currentIndex + 1) % this.totalCards;
        this.updateCarousel();
    }

    prevSlide() {
        if (this.isAnimating) return;
        
        this.currentIndex = (this.currentIndex - 1 + this.totalCards) % this.totalCards;
        this.updateCarousel();
    }

    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex) return;
        
        this.currentIndex = index;
        this.updateCarousel();
    }

    addEventListeners() {
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Pause auto-slide on hover
        this.carousel.addEventListener('mouseenter', () => this.stopAutoSlide());
        this.carousel.addEventListener('mouseleave', () => this.startAutoSlide());

        // Touch events for mobile
        this.addTouchEvents();
    }

    addTouchEvents() {
        let startX = 0;
        let endX = 0;

        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });

        this.carousel.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        });

        this.carousel.addEventListener('touchend', () => {
            const diff = startX - endX;
            const minSwipeDistance = 50;

            if (Math.abs(diff) > minSwipeDistance) {
                if (diff > 0) {
                    this.nextSlide();
                } else {
                    this.prevSlide();
                }
            }
        });
    }

    startAutoSlide() {
        this.stopAutoSlide();
        this.autoSlideInterval = setInterval(() => {
            this.nextSlide();
        }, 10000); // Ganti slide setiap 10 detik
    }

    stopAutoSlide() {
        if (this.autoSlideInterval) {
            clearInterval(this.autoSlideInterval);
        }
    }
}

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProductCarousel();
});