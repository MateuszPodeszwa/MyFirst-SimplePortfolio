<script>
	import {page} from '$app/stores';
	// Import components
	import NavigationHero from '$lib/components/NavigationHero.svelte';
	import TextImageRight from "$lib/components/TextImageRight.svelte";
	import ProfilePicture from "$lib/img/profile-picture.jpeg";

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

	<style lang="sass">
		@use "../css/Variables.scss" as var
		body
			background: var.$background-primary-color

	</style>
</svelte:head>

<main id="animation_enabled">
	<NavigationHero
			ButtonData={{
				ButtonSrc_1: "#",
				ButtonSrc_2: "#",
				ButtonText_1: "Purchase Me!",
				ButtonText_2: "Purchase Me!"
			}}
			Description="Example text, this is an example text, you can describe here, what are you doing. Example text, this is an example text, you can describe here, what are you doing."
			Subtitle=""
			Title="Mateusz <strong>Podeszwa</strong>"
	>
	</NavigationHero>
	<!-- 	Removes the top navbar -->
	<span id="remove__top__navbar"></span>
	<svg preserveAspectRatio="none"
	     style="margin-top: -5px !important;"
	     viewBox="0 0 1440 320"
	     xmlns="http://www.w3.org/2000/svg">
		<path d="M0,96L80,90.7C160,85,320,75,480,80C640,85,800,107,960,112C1120,117,1280,107,1360,101.3L1440,96L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"
		      fill="#050c14"
		      fill-opacity="1">
		</path>
	</svg>
	<main class="d-flex justify-content-center align-items-center flex-column web-content">
		<TextImageRight {ProfilePicture} Title="About Me">
			<span slot="description">
				I'm Mateusz Podeszwa, a passionate computer geek based in the UK. I love
				exploring new technologies and developing software solutions to solve real-world
				problems. With a background in <b>programming</b> and <b>graphic design</b>, I bring a
				unique perspective to every project I work on.
				<strong>YouTube</strong>.
			</span>
			<span slot="underline">
				When I'm not coding, you can find me on my <strong>Patreon</strong> and <strong>Gumroad</strong> as well as on
			</span>
		</TextImageRight>
	</main>


</main>

