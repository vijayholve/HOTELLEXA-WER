// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simple Console Log to confirm site health
console.log("Hotellexa SEO Infrastructure Loaded Successfully.");

// (Optional) Add a mobile menu toggle here if needed later