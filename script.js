// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Simple cart functionality (for demonstration)
let cart = [];

function addToCart(productName, price) {
    cart.push({ name: productName, price: parseFloat(price.replace('$', '')) });
    updateCartDisplay();
    alert(`${productName} added to cart!`);
}

function updateCartDisplay() {
    // For a real app, you'd update a cart UI element
    console.log('Cart items:', cart);
    console.log('Total:', cart.reduce((sum, item) => sum + item.price, 0));
}

// Add event listeners to buy buttons
document.querySelectorAll('.buy-button').forEach(button => {
    button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const price = productCard.querySelector('.price').textContent;
        addToCart(productName, price);
    });
});

// Newsletter subscription (basic simulation)
document.querySelector('input[type="email"]').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const email = this.value;
        if (email) {
            alert(`Thank you for subscribing with ${email}!`);
            this.value = '';
        }
    }
});

document.querySelector('.footer-section button').addEventListener('click', function() {
    const emailInput = document.querySelector('input[type="email"]');
    const email = emailInput.value;
    if (email) {
        alert(`Thank you for subscribing with ${email}!`);
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
    }
});

// Hero CTA button scroll to products
document.querySelector('.cta-button').addEventListener('click', function(e) {
    e.preventDefault();
    const productsSection = document.querySelector('#products');
    productsSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// Add some basic animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.product-card, .testimonial, .about-content').forEach(el => {
    observer.observe(el);
});

// Add CSS for animation (this would be better in CSS, but for simplicity)
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
    }
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);