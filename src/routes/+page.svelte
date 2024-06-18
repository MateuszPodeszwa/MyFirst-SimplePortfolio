<script>
    let pagetitle = 'home page'
    let boolean = true
</script>

<style>
    body {
        background: darkgrey;
    }
</style>

<svelte:head>
	<title>Hello world!</title>
	<meta name="description" content="This is where the description goes for SEO" />
</svelte:head>

    <h1>Welcome to SvelteKit</h1>
<p>This page is {pagetitle}</p>

{#if boolean}
    <h2>It is true</h2>
{:else}
    <h2>It is false</h2>
{/if}

