class singleImageService extends HTMLElement {
    constructor() {
        super();
        this.title = (this.getAttribute('title') === "") ? "Empty Element" : this.title;
        this.description = this.getAttribute('description');
        this.image = this.getAttribute('imagesrc');
        this.type = this.getAttribute('type');
        this.badgeText = null;

        this.serviceTypes = {
            service: "bg-warning",
            product: "bg-danger",
            subscription: "bg-info",
            default: "bg-success"
        }

        this.theType = null;
    }

    connectedCallback() {

        switch (this.type) {
            case "service":
                this.theType = this.serviceTypes.service;
                this.badgeText = this.type;
                break;
            case "product":
                this.theType = this.serviceTypes.product;
                this.badgeText = this.type;
                break;
            case "subscription":
                this.theType = this.serviceTypes.subscription;
                this.badgeText = this.type;
                break;
            default:
                this.theType = this.serviceTypes.default;
                this.badgeText = "";
                break;
        }

        this.innerHTML = `
            <div class="col portfolio-image">
                <div class="position-relative">
                    <img src="${this.image}" class="img-fluid rounded-4" alt="Profile Picture">
                    <div class="overlay text-center">
                        <h5 class="mt-2">${this.title}</h5>
                        <p class="description">${this.description}</p>
                    </div>
                    <span class="badge ${this.theType}">${this.badgeText}</span> <!-- Add the badge -->
                </div>
            </div>
        `;
    }
}

customElements.define('portfolio-image', singleImageService);
