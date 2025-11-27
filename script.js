// Smooth scroll for nav links
function scrollToSection(id) {
    const section = document.getElementById(id);
    if(section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if(window.scrollY > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top:0, behavior:'smooth' });
});

// Fade animation for sections on scroll
const faders = document.querySelectorAll('.fade');
const appearOptions = { threshold: 0.1 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Dummy Add to Cart
let cart = [];
const addCartButtons = document.querySelectorAll('.add-cart-btn');

addCartButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const productCard = btn.closest('.card');
        const productName = productCard.querySelector('.product-name').innerText;
        const productPrice = productCard.querySelector('.price').innerText;

        cart.push({ name: productName, price: productPrice });
        alert(`${productName} added to cart! Total items: ${cart.length}`);
        console.log('Cart:', cart);
    });
});

// Contact form dummy submit
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formMessage.style.color = 'green';
    formMessage.innerText = "Message sent! We'll get back to you soon.";
    contactForm.reset();
});
