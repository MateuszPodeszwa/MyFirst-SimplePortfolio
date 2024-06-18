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
	<meta name="description" content="About Me This is where the description goes for SEO" />
    <style lang="css">
        body {
            background: darkgray;
        }
        h1 { background: white; }
    </style>
</svelte:head>

<main>
    <h1>Welcome to SvelteKit</h1>
    <p>This page is {pageTitle}</p>
    <p>The current counter: {counter}</p>
    <p>Page is being rendered {isSSR ? 'server-side' : 'client-side'}</p>

    <!-- Lambda expression to increment counter += 1 (by 1 /each click) -->
    <button on:click={() => counter++}>add counter</button>

    <!-- If user pressed more than 5 notify user -->
    {#if !boolean}
        <!-- For convenience display 'zero' text if variable is null -->
        <h2>The counter value is {counter === null ? 'zero' : counter} it is far from the limit!</h2>
    {:else}
        <h2>Hi!Ho! Calm down! the counter is way above the limit!</h2>
    {/if}
</main>

<style lang="sass">
    main
      background: gray
    h1
      background: wheat

</style>
