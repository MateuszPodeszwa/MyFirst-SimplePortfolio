<script>
    export let title = "Empty Element";
    export let description;
    export let image = "https://placehold.co/600x1200";
    export let type;

    let theType;
    let badgeText;

    const serviceTypes = {
        service: "bg-warning",
        product: "bg-danger",
        subscription: "bg-info",
        default: "bg-success",
    };

    $: {
        switch ( type ) {
            case "service":
                theType = serviceTypes.service;
                badgeText = type;
                break;
            case "product":
                theType = serviceTypes.product;
                badgeText = type;
                break;
            case "subscription":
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
