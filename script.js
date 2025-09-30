// script.js
// Adds interactive features to the Amazon clone

document.addEventListener('DOMContentLoaded', function() {
    // Example: Toggle mobile navigation menu
    const menuButton = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (menuButton && navMenu) {
        menuButton.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Example: Add to cart button functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            alert('Item added to cart!');
        });
    });

    // Example: Scroll to top button
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
