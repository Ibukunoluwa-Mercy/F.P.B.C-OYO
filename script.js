// Clear forms on pageshow (e.g., when the user navigates back to the page)
window.addEventListener('pageshow', function (event) {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.reset();
    }
});


const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled')
    }
})
