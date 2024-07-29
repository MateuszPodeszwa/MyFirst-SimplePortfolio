<script>
    export let title = "Empty Element";
    export let description;
    export let image = "https://placehold.co/600x1200";
    export let type;
    export let badgeText;

    let theType, errorMessage;

    const serviceTypes = {
        service: "bg-warning",
        product: "bg-danger",
        subscription: "bg-info",
        default: "bg-success",
    };

    // Check if all properties are defined, error handler
    $: {
        // _names and names must match perfectly, names is used in the switch statement, and _names is used in the for loop
        let names = [title, description, image, type]; // if you want to add more properties, add them here
        let _names = { ...names }; // exact copy of names but as object
        let values = names.map((name) => name);

        values.forEach((value, index) => {
            for ( const [key, value] of Object.entries(_names) ) {
                if ( value === undefined || value === null || value === '' ) {
                    errorMessage = 'The ' + key + ' property is undefined or null.';
                }
            }
        });
    }

    $: {
        switch ( type ) {
            case "service" || "Service":
                theType = serviceTypes.service;
                badgeText = type;
                break;
            case "product" || "Product":
                theType = serviceTypes.product;
                badgeText = type;
                break;
            case "subscription" || "Subscription":
                theType = serviceTypes.subscription;
                badgeText = type;
                break;
            default:
                theType = serviceTypes.default;
                badgeText = "";
                break;
        }
    }
</script>
{#if !errorMessage}
    <article class="portfolio-image">
        <figure class="position-relative">
            <img src={image} class="img-fluid rounded-4" alt="Profile Picture"/>
            <figcaption class="overlay text-center">
                <h2 class="mt-2">{title}</h2>
                <p class="description">{description}</p>
            </figcaption>
            {#if badgeText}
            <span aria-description="Badges" class="badge-container gap-2">
                <span class="badge {theType}" aria-label={badgeText}>{badgeText}</span>
            </span>
            {/if}
        </figure>
    </article>
{:else}
    <article class="error mb-5">
        <div class="position-relative text-justify p-4 text-warning d-flex align-items-center justify-content-center">
            <h1 class="description h5">The content could not be rendered because of: <br> {errorMessage}</h1>
        </div>
    </article>
{/if}


<style>
    .overlay {
        position   : absolute;
        right      : 0;
        bottom     : -15px;
        left       : 0;
        width      : 100%;
        padding    : 20px;
        transition : all 1s ease;
        text-align : center;
        opacity    : 0;
        color      : var(--text-contrast-color) !important;
    }

    .position-relative {
        overflow      : hidden;
        transition    : all 1s ease;
        border-radius : 15px;
    }

    .position-relative:hover .overlay {
        bottom     : 0;
        cursor     : pointer;
        transition : all 1s ease;
        opacity    : 1;
    }

    .position-relative:hover img {
        cursor     : pointer;
        transition : all 1s ease;
        filter     : blur(2.5px) grayscale(50%) sepia(10%) brightness(80%); /* Apply blur filter only to the image */
    }

    .position-relative img {
        transition : all 1s ease;
        filter     : blur(0); /* Apply blur filter only to the image */
    }

    .position-relative img, .position-relative {
        width            : 100%;
        height           : auto;
        background-color : #2b3035;
        aspect-ratio     : 6/7;
        image-rendering  : pixelated;
        object-fit       : cover;
        object-position  : center;
    }

    .badge {
        font-size        : 12px; /* Badge font size */
        padding          : 4px 8px; /* Badge padding */
        color            : #fff; /* Badge text color */
        border-radius    : 15px; /* Badge border radius */
        background-color : #007bff; /* Badge background color */
    }

    .badge-container {
        display         : flex;
        flex-direction  : row;
        position        : absolute;
        right           : 10px; /* Adjust the distance from the right */
        bottom          : 10px; /* Adjust the distance from the bottom */
        overflow        : hidden;
        max-width       : 93%;
        border-radius   : 15px;
        overflow-inline : hidden;
    }

    .position-relative:hover .badge {
        z-index    : -999;
        display    : none;
        visibility : hidden;
    }
</style>
