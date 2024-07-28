<script>
    import { page } from '$app/stores'

    const isSSR = $page.server
    let pageTitle = 'About Me' // Create the page title: although it can be changed inside <title> tag
    let counter = null // Initialize counter variable
    
    // Create a new reactive declaration with ternary operation statement, if counter > 5 then true
    $: boolean = counter > 5
    $: if (counter > 7) {
        counter = null;
    }
</script>

<svelte:head>
    <title>{pageTitle}</title>
    <meta name="description" content="About Me This is where the description goes for SEO"/>
    <style lang="css">
        body {
            background : darkgray;
        }

        h1 { background : white; }
    </style>
</svelte:head>

<main>
    <h1>Welcome to SvelteKit</h1>
    {#if currentUser}
        <p>{currentUser.displayName}</p>
    {/if}
</main>

<style lang="sass">
    main
        background: gray

    h1
        background: wheat

</style>
