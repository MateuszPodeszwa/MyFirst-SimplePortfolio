class NavigationHero
    extends HTMLElement {
    constructor() {
        super();
        // It's generally a good practice to initialize properties in the constructor
        this.title = this.getAttribute('title');
        this.subtitle = this.getAttribute('subtitle');
        this.description = this.getAttribute('description');
        this.buttonText = this.getAttribute('buttonText');
        this.buttonSrc = this.getAttribute('buttonSrc');
    }

    connectedCallback() {
        // Conditionally render the button element content or not
        let buttonElement = this.buttonText;

        if (this.buttonText === '') {
            buttonElement = 'Text is Undefined';
        }

        if (this.buttonSrc === '') {
            buttonElement = 'SRC is Undefined';
        }

        this.innerHTML = `
            <section class="hero-section NavigationHero">
                <div class="hero-image"></div>
                    <div class="hero-text row">
                        <div class="col-md-7 text-left-section">
                            <h1 class="shiftJumpIn-onLoad">${this.title}</h1>
                            <h2 class="shiftJumpIn-onLoad h3">${this.subtitle}</h2>
                            <p class="shiftJumpIn-onLoad">${this.description}</p>
                            <button class="btn-hero shiftJumpIn-onLoad mt-4">
                                <a style="color: white; text-decoration: none;" href="${this.buttonSrc}">${buttonElement}</a>
                            </button>
                            <button class="btn-hero shiftJumpIn-onLoad mt-4">
                                <a style="color: white; text-decoration: none;" href="${this.buttonSrc}">${buttonElement}</a>
                            </button>
                        </div>
                    <div class="col-md-5 overlay">
                       <img class="image-right fadeIn-onLoad" src="/img/prof-background-removed.png" alt="Image">
                    </div>
                    </div>
            </section>
        `;
    }
}

customElements.define('navigation-hero', NavigationHero);
