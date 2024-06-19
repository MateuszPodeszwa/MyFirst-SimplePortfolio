<script>
    import {page} from '$app/stores';

    // Subscribe to the page store
    let currentUrl;
    $: {
        page.subscribe(p => {
            currentUrl = p.url;
        });
    }

    let pageData = {
        pageAuthor: "Mateusz Podeszwa",
        pageDescription: "SvelteKit + Bootstrap 5 - Simple Portfolio Template",
        pageKeywords: "SvelteKit, Portfolio, Template",
        pageTitle: "SP | Home",
    }

</script>

<style>
</style>

<svelte:head>
    <title>{pageData.pageTitle}</title>
    <!-- Importing BOOTSTRAP 5 CSS - DO NOT DELETE!! -->
    <link crossorigin="anonymous"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          rel="stylesheet">

    <!-- SEO Tags -->
    <meta content="{pageData.pageDescription}" name="description">
    <meta content="{pageData.pageKeywords}" name="keywords">
    <meta content="{pageData.pageAuthor}" name="author">

    <meta content="{pageData.pageTitle}" property="og:title">
    <meta content="website" property="og:type">
    <meta content="https://{currentUrl}" property="og:url">
    <meta content="https://sveltekit-portfolio.netlify.app/og-image.png" property="og:image">
    <meta content="{pageData.pageDescription}" property="og:description">

    <meta content="summary_large_image" name="twitter:card">
    <meta content="{pageData.pageTitle}" name="twitter:title">
    <meta content="{pageData.pageDescription}" name="twitter:description">
    <meta content="https://sveltekit-portfolio.netlify.app/og-image.png" name="twitter:image">

    <style>
        body {
            background: inherit;
        }
    </style>
</svelte:head>

<main id="animation_enabled">
    <p>I am the page</p>
</main>

