<script>
    import { authStore } from "../../store/store.js";
    import { getAuth, onAuthStateChanged } from "firebase/auth";
    import { goto } from "$app/navigation";
    import { browser } from "$app/environment";

    let currentUser;
    authStore.subscribe((value) => {
        currentUser = value.user
    })

    onAuthStateChanged(getAuth(), async (user) => {
        if ( user === null ) {
            if ( browser )
                await goto('/')
        }
        if ( !user ) {
            if ( browser )
                await goto('/')
        }
    })

    let pageTitle = 'SP | About Me' // Create the page title: although it can be changed inside <title> tag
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
