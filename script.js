// ============================================
// Portfolio Website - JavaScript
// ============================================

// Menunggu hingga DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');
    
    // Inisialisasi semua fungsi
    initSmoothScroll();
    initNavHighlight();
});

/**
 * Smooth scroll untuk navigasi
 * Membuat scrolling lebih halus saat klik menu
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Cek apakah link mengarah ke section di halaman yang sama
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Scroll ke section dengan smooth behavior
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Update URL tanpa reload
                    history.pushState(null, null, href);
                }
            }
        });
    });
}

/**
 * Highlight menu navigasi sesuai section yang aktif
 * Memberikan visual feedback posisi scroll user
 */
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Fungsi untuk update active state
    function updateActiveNav() {
        let currentSection = '';
        
        // Cari section mana yang sedang terlihat
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Jika scroll position berada di section ini
            if (window.scrollY >= (sectionTop - 100)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        // Update class active pada nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Jalankan saat scroll
    window.addEventListener('scroll', updateActiveNav);
    
    // Jalankan saat pertama kali load
    updateActiveNav();
}

/**
 * Optional: Animasi fade-in saat scroll
 * Uncomment jika ingin menggunakan
 */
/*
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe semua project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => observer.observe(card));
}
*/

/**
 * Optional: Form validation untuk contact form
 * Gunakan jika menambahkan form di masa depan
 */
/*
function initFormValidation() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Ambil data form
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Validasi sederhana
            if (!name || !email || !message) {
                alert('Mohon isi semua field!');
                return;
            }
            
            // Email validation regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Email tidak valid!');
                return;
            }
            
            // Jika valid, proses form (kirim ke backend, dll)
            console.log('Form submitted:', { name, email, message });
            alert('Pesan berhasil dikirim!');
            contactForm.reset();
        });
    }
}
*/
