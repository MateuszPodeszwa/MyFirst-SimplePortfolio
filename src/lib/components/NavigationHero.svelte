<script>
	// Import props
	export let ButtonSrc, ButtonText, Description, Subtitle, Title;

	// Import styles
	import "/src/css/NavigationHero.sass"; // Main Style
</script>


<div class="hero">
	<div class="hero__content">
		<h1 class="hero__title">{@html Title}</h1>
		<p class="hero__subtitle">{Subtitle}</p>
		<p class="hero__description">{Description}</p>
		<a class="hero__button" href={ButtonSrc}>{ButtonText}</a>
	</div>
</div>