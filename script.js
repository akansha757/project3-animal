// 1. Change Navbar background on Scroll
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.9)'; // Darker when scrolling
        navbar.style.padding = '10px 0'; // Slimmer nav
    } else {
        navbar.style.backgroundColor = 'transparent';
        navbar.style.padding = '20px 0';
    }
});

// 2. Donation Button Interactivity
const donateBtn = document.getElementById('mainDonateBtn');

donateBtn.addEventListener('click', function () {
    alert("Redirecting to our secure donation page... Thank you for your support!");
});

// 3. Language Selector (Simple Toggle)
const langBtn = document.querySelector('.lang-btn');
langBtn.addEventListener('click', () => {
    alert("Language selection menu coming soon!");
});