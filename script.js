// Show/hide scroll-to-top button and shrink navbar
window.onscroll = () => {
    const scrollTopBtn = document.querySelector('#scroll-top');
    const navbar = document.querySelector('.navbar'); // assuming .navbar exists
    const scrollProgress = document.querySelector('.scroll-progress');

    // Toggle scroll-to-top button
    if (window.scrollY > 60) {
        scrollTopBtn.classList.add('active');
        navbar && navbar.classList.add('shrink');
    } else {
        scrollTopBtn.classList.remove('active');
        navbar && navbar.classList.remove('shrink');
    }

    // Update scroll progress
    const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    if (scrollProgress) {
        scrollProgress.style.width = `${scrolled}%`;
    }
};

// Smooth scroll to top
document.querySelector('#scroll-top')?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Loader fade out
function loader() {
    document.querySelector('.loader-container')?.classList.add('fade-out');
}

function fadeOut() {
    // Wait for page to load fully, then fade out loader
    setTimeout(loader, 3000);
}

window.onload = fadeOut;
function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.name === name);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart`);
}
