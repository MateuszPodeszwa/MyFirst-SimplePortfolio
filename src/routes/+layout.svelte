<script>
	import {tick} from 'svelte';
	import Loader from '$lib/components/Loader.svelte';
	import NavigationBar from "$lib/components/NavigationBar.svelte";
	import {page} from '$app/stores';
	import {afterNavigate, beforeNavigate} from '$app/navigation';
	import Footer from "../lib/components/Footer.svelte";
	import '../global.css'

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

<Loader {loading} />    <!-- Page Loader -->
<NavigationBar />       <!-- Navigation Bar -->
<slot />                <!-- User Content -->
<Footer />              <!-- Footer -->

