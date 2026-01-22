document.addEventListener('DOMContentLoaded', () => {
    // Initialize Simple Parallax
    const image = document.getElementsByClassName('hero-bg');
    new simpleParallax(image, {
        scale: 1.2,
        orientation: 'up'
    });


    // Initialize AOS (Animate On Scroll)
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: false,
        mirror: true,
        offset: 50, // Reduced offset to trigger sooner
        anchorPlacement: 'top-bottom', // Trigger when top of element hits bottom of viewport
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
