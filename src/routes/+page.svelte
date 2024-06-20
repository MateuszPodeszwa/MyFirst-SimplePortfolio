<script>
	import {page} from '$app/stores';
	// Import components
	import NavigationHero from '../lib/components/NavigationHero.svelte';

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
			background : inherit;
		}
	</style>
</svelte:head>

<main id="animation_enabled">
	<NavigationHero
			ButtonSrc="#"
			ButtonText="Purchase Me!"
			Description="Example text, this is an example text, you can describe here, what are you doing. Example text, this is an example text, you can describe here, what are you doing."
			Subtitle=""
			Title="Mateusz <strong>Podeszwa</strong>"
	>
	</NavigationHero>


	<!-- REMOVE THIS	 -->
	<br>
	<br>
	<br>
	<br>
	<span id="remove__top__navbar"></span>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
	<br>
</main>

