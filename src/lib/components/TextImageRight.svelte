<script>
    import ErrorBlock from "./ErrorBlock.svelte";

    export let ProfilePicture, Title, Content, SectionData;

    let hasError = false;
    let errorMessage = '';

    function validateDataObject(obj) {
        if ( obj.error && obj.message ) {
            return 'Error: ' + obj.error + ' - ' + obj.message;
        }
        if ( !obj.SectionTitle ) {
            return "SectionTitle is missing.";
        }
        if ( !obj.SectionContent ) {
            return "SectionTitle is missing.";
        }
        if ( obj === undefined ) {
            return "Data object is undefined or null.";
        }
        if ( obj === '' ) {
            return "Data object is empty.";
        }
        if ( !obj ) {
            return "Data object is undefined or null.";
        }
        return null;
    }

    $: {
        const validationError =
            validateDataObject(SectionData)
        if ( validationError ) {
            hasError = true;
            errorMessage = validationError;
        } else {
            hasError = false;
            errorMessage = '';
        }
    }
</script>

<style lang="scss">
    @use '../../css/Variables.scss' as var;

    img { background-color : var.$background-secondary-color; }

    section { color : var.$text-primary-color;}

    section figure /* Container for image */
    {
        overflow      : hidden;
        width         : max-content;
        max-width     : 250px;
        height        : 100%;
        margin        : 0;
        border-radius : 6px;
        aspect-ratio  : 1/1; /* Ensure it is a square */
        @media (width < 992px) {
            max-width       : fit-content;
            aspect-ratio    : 2/1;
            object-position : top;
            object-fit      : fill;
        }
    }

    section figure img /* IMG Element */
    {
        width      : 100%;
        height     : 100%;
        object-fit : cover;
    }

    figcaption {
        color    : #ffffff;
        position : absolute;
        margin   : 0;
        padding  : 0;

        &:before {
            content : '@';
        }
    }

    @media (max-width : 992px) {
        section figure {
            width  : 70%;
            margin : 15px auto;
        }

        section h1, h2, h3, h4, h5, p, a {
            text-align : justify;
        }

    }


    @media (max-width : 680px) {
        section figure {
            width  : 100%;
            margin : 15px auto;
        }

    }
</style>


{#if !hasError}
    <section class="d-flex justify-content-end container">
        <article class="row align-items-center">
            <main class="col-lg-8 order-lg-2 about-text">
                <h1 class="display-4 mb-4">{@html SectionData.SectionTitle}</h1>
                <!-- Changed h2 to h1 for better heading structure -->
                <p>{@html SectionData.SectionContent}</p>
                <p>
                    <slot>No content loaded</slot>
                </p>
            </main>

            <aside class="col-lg-4 order-lg-2 d-flex justify-content-end">
                <figure>
                    <img alt="Profile Picture of [Description]" class="img-fluid not-allowed" src={ProfilePicture}>
                    <figcaption class="px-2 py-1 mt-2 rounded text-bg-dark">Mateusz Podeszwa</figcaption>
                </figure>
            </aside>

        </article>
    </section>
{:else}
    <ErrorBlock message={errorMessage}></ErrorBlock>
{/if}

