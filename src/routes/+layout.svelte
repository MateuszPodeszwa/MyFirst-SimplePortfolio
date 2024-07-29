<script>
    import { onMount, tick } from 'svelte';
    import Loader from '$lib/components/Loader.svelte';
    import NavigationBar from "$lib/components/NavigationBar.svelte";
    import { page } from '$app/stores';
    import { afterNavigate, beforeNavigate } from '$app/navigation';
    import Footer from "../lib/components/Footer.svelte";
    import '../global.css'
    import { authStore } from "../store/store.js";
    import { auth } from "../lib/firebase";
    import { newUserUpdate } from "$lib/utils/newUserUpdate.js";

    // Because of the promise in +layout.server.js we need to copy data.userData to currentUser.
    // Otherwise, it will produce 500 error.
    export let data;

    let currentUser;
    authStore.subscribe((value) => {
        currentUser = value.user
    })

    let loading = false;

    beforeNavigate(() => {
        loading = true;
    });

    afterNavigate(async () => {
        await tick(); // Ensure DOM updates before hiding the loader
        loading = false;
    });

    $: $page, async () => {
        loading = true;
        await tick();
        loading = false;
    };

    // When the component is first rendered (mounted), set up a Firebase authentication state observer.
    // The observer will check if the user is logged in or not and update the authStore accordingly.
    onMount(() => {
        // Set up an observer for changes to the user's sign-in state.
        auth.onAuthStateChanged((user) => {
            if ( user ) {
                // If the user is signed in, update the authStore with the user's information.
                authStore.update((store) => {
                    store.user = user;
                    return store;
                });
                // Call the newUserUpdate function to update the user data in the database.
                newUserUpdate(user);

            } else {
                // If the user is not signed in, update the authStore to set the user property to null.
                authStore.update((store) => {
                    store.user = null;
                    return store;
                });
            }
        });
    });

    // data = {
    //     ...data,
    //     ...currentUser
    // }
    console.log(JSON.stringify(data, null, 2));
</script>

<svelte:head>
    <!-- Importing BOOTSTRAP 5 CSS, JS - DO NOT DELETE!! -->
    <link crossorigin="anonymous"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
          integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
          rel="stylesheet">
    <script crossorigin="anonymous"
            integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz"
            src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js">
    </script>
</svelte:head>

<Loader {loading}/>    <!-- Page Loader -->
<NavigationBar data={data}/>       <!-- Navigation Bar -->
<slot/>                <!-- User Content -->
<Footer/>              <!-- Footer -->



