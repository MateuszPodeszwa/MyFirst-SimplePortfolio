<script>
    import {tick} from 'svelte';
    import Loader from '$lib/components/Loader.svelte';
    import NavigationBar from "../lib/components/NavigationBar.svelte";
    import {page} from '$app/stores';
    import {afterNavigate, beforeNavigate} from '$app/navigation';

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
</script>

<Loader {loading}/>
<NavigationBar/>

<slot/>
