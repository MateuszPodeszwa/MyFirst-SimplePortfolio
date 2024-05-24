/*
 ********************************************************************
 * NAVIGATION BAR HTML
 ********************************************************************
 * IMPORTANT:
 * - This file should only contain HTML markup specific to the
 *   navigation bar.
 * - DO NOT embed JavaScript or CSS directly in this file. Instead,
 *   import any necessary styles and scripts into your main layout
 *   to ensure encapsulation and to prevent interference with other
 *   components.
 *
 * Consideration:
 * - Transitioning to a shadow DOM approach is an option, though it
 *   may lead to compatibility issues with libraries like Bootstrap.
 *
 ********************************************************************
 */

let email = "xxx@gmail.com";

class NavigationBar
    extends HTMLElement {
    constructor() {
        super();
        this.current = this.getAttribute('active');
    }

    connectedCallback() {
        this.innerHTML = `
            <header class="sticky-top">
                <div class="top-navbar" id="topNavbar">
                    <div class="d-flex justify-content-between align-items-center h-100 px-3">
                        <img src="../img/brand/upscaler-logotext.light-2x-white.png" alt="Logo" class="logo pt-3 pb-3" id="navbar-logo">
                        <div class="contact-info d-flex align-items-center">
                            <a href="mailto:your_email@example.com" class="email d-flex align-items-center text-decoration-none">
                                <span>${email}</span>
                                <i class="email-icon fas fa-envelope ms-2"></i> <!-- Use Font Awesome Icon -->
                            </a>
                        </div>
                    </div>
                </div>
                
                <nav class="navbar navbar-expand-lg navbar-dark bottom-navbar" id="bottomNavbar">
                    <div class="container-fluid">
                        <a class="navbar-toggler m-3 p-2" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon"></span>
                        </a>
                        <div class="collapse navbar-collapse" id="navbarNav">
                            <div class="navbar-nav">
                                <a href="home-page.html" class="nav-link ${this.current === 'homepage' ? 'active' : ''}">Home</a>
                                <a href="my-portfolio.html" class="nav-link ${this.current === 'portfolio' ? 'active' : ''}">Portfolio</a>
                                <a href="#services" class="nav-link ${this.current === 'services' ? 'active' : ''}">Services</a>
                                <a href="#contact" class="nav-link ${this.current === 'contact' ? 'active' : ''}">Contact</a>
<!--                            <a class="nav-link" href="#work">Work</a>
                                <a class="nav-link" href="#FAQ">FAQ</a>
                                <a class="nav-link" href="#Pricing">Pricing</a>
                                <a class="nav-link" href="#Products">Products</a>
                                <a class="nav-link" href="#Testimonials">Testimonials</a>-->
                            </div>
                        </div>
                    </div>
                </nav>

                
            </header>
        `;
    }
}

document.addEventListener("DOMContentLoaded", function () {

    var topNavbar = document.getElementById('topNavbar');
    var bottomNavbar = document.getElementById('bottomNavbar');
    var navbarLogo = document.getElementById('navbar-logo');

    window.addEventListener('scroll', function () {
        // When the scroll is more than 50px from the top of the document, reduce the top nav bar's height
        if (window.scrollY > 50) {
            topNavbar.style.height = '50px';
            navbarLogo.classList.remove('pt-3');
            navbarLogo.classList.remove('pb-3');
            navbarLogo.classList.add('pt-2');
            navbarLogo.classList.add('pb-2');
        } else {
            topNavbar.style.height = '100px';
            navbarLogo.classList.add('pt-3');
            navbarLogo.classList.add('pb-3');
            navbarLogo.classList.remove('pt-2');
            navbarLogo.classList.remove('pb-2');
        }

        // Make bottom nav bar sticky if it reaches the top
        var offsetTopNavbar = topNavbar.offsetTop + topNavbar.offsetHeight;
        if (window.scrollY >= offsetTopNavbar) {

        } else {

        }

        // ========================================

        // Function to check if the specified element has passed the top of the viewport
        function hasPassedTopOfViewport( elementId ) {
            // Get the element by ID
            var element = document.getElementById(elementId);

            // Check if the element exists
            if (element) {
                // Get the element's bounding rectangle
                var rect = element.getBoundingClientRect();

                // Check if the top of the element is above the viewport
                // Return true if the top of the element has passed the top of the viewport, false otherwise
                return rect.top < 0;
            } else {
                // Return false if the element does not exist
                return false;
            }
        }

        // Example usage:
        var hasPassedTop = hasPassedTopOfViewport('remove-topBar');
        console.log('Has the element passed the top of the viewport?', hasPassedTop);
        if (hasPassedTop) {
            topNavbar.style.maxHeight = "0";
        } else {
            topNavbar.style.maxHeight = "100px";
        }


    });
});

customElements.define('navigation-bar', NavigationBar);
