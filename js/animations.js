document.addEventListener("DOMContentLoaded", function () {
    const observerOptions = {
        root: null, // Observing viewport
        rootMargin: "0px",
        threshold: 0.5 // Adjust this value based on when you want the animation to start
    };

    const fadeInElements = document.querySelectorAll('.fadeIn-onLoad, .shiftIn-onLoad, .shiftJumpIn-onLoad');
    const observer = new IntersectionObserver(( entries, observer ) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add delay of 0.5 seconds before triggering the animation
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Optional: Unobserve after animation
                }, 450); // 500 milliseconds = 0.5 seconds
            }
        });
    }, observerOptions);

    window.onbeforeunload = function () {
        window.scrollTo(0, 0);
    }

    fadeInElements.forEach(el => observer.observe(el));
});

// Disable dragging of images
document.addEventListener('dragstart', function ( e ) {
    if (e.target.nodeName === 'IMG') {
        e.preventDefault();
    }
}, false);
