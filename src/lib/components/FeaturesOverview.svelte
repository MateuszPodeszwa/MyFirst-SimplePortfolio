<script>
    import { getSections } from "../utils/utils.js";
    import ErrorBlock from "./ErrorBlock.svelte";

    export let dataobject;
    let hasError = false;
    let errorMessage = '';

    function validateDataObject(obj) {
        if ( obj.error && obj.message ) {
            return 'Error: ' + obj.error + ' - ' + obj.message;
        }
        if ( obj === undefined ) {
            return "Data object is undefined or null.";
        }
        if ( !obj ) {
            return "Data object is empty.";
        }
        if ( typeof obj !== 'object' ) {
            return "Data object is not an object.";
        }
        if ( !obj.SectionTitle ) {
            return "SectionTitle is missing.";
        }
        if ( !Array.isArray(obj.Sections) ) {
            return "Sections is not an array.";
        }
        return null;
    }

    $: {
        const validationError = validateDataObject(dataobject);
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
    @use '../../css/Variables' as *;

    section {
        color         : $text-primary-color;
        border-radius : 6px;
        background    : $background-secondary-color;
    }
</style>

<slot/>

{#if hasError}
    <ErrorBlock message={errorMessage}></ErrorBlock>
{:else}
    <section class="features">
        <header>
            <h1 class="display-4 mt-2" style="position: relative; left: -5px; bottom: -25px;">
                {dataobject.SectionTitle}
            </h1>
        </header>
        <div class="grid row g-4 py-5 row-cols-1 row-cols-lg-3">
            {#each dataobject.Sections as section}
                <article class="feature col">
                    <header>
                        <h2 class="fs-2">{section.SectionTitle}</h2>
                    </header>
                    <p>{@html section.SectionContent}</p>
                    {#if section.CallToAction && section.CallToAction.Visible}
                        <a
                                class="icon-link"
                                href={section.CallToAction.Link}
                                target={section.CallToAction.Target}
                                aria-label={section.CallToAction.Title}
                        >
                            {section.CallToAction.Title}
                            <svg class="bi" aria-hidden="true">
                                <use xlink:href="#chevron-right"/>
                            </svg>
                        </a>
                    {/if}
                </article>
            {/each}
        </div>
    </section>
{/if}
