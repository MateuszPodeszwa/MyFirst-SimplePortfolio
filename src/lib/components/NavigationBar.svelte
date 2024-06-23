<script>
	import {onMount} from 'svelte';
	import {page} from '$app/stores';
	// Import styles
	import "/src/css/variables.css";
	import "/src/css/NavigationBar.sass";
	// Import images
	import NavbarLogo from "$lib/img/brand/upscaler-logotext.light-2x-white.png"
	// Import JSON Data
	import navigationData from '$lib/data/navigation_data.json';

	let email = "xxx@gmail.com";
	let current;
	let topNavbar, bottomNavbar, navbarLogo;

	// Reactive declaration to set the current page based on the URL path
	$: {
		const path = $page.url.pathname;
		if (path === '/') current = 'Home';
		else if (path === '/aboutme') current = 'About';
		else if (path === '/services') current = 'services';
		else if (path === '/contact') current = 'contact';
		else current = ''; // fallback if none match
	}

	const checkScroll = () => {
		if (window.scrollY > 50) {
			topNavbar.style.height = '50px';
			navbarLogo.classList.replace('pt-3', 'pt-2');
			navbarLogo.classList.replace('pb-3', 'pb-2');
		} else {
			topNavbar.style.height = '100px';
			navbarLogo.classList.replace('pt-2', 'pt-3');
			navbarLogo.classList.replace('pb-2', 'pb-3');
		}

		const hasPassedTopOfViewport = ( elementId ) => {
			const element = document.getElementById(elementId);
			if (element) {
				const rect = element.getBoundingClientRect();
				return rect.top < 0;
			}
			return false;
		};

		const hasPassedTop = hasPassedTopOfViewport('remove__top__navbar');
		topNavbar.style.maxHeight = hasPassedTop ? "0" : "100px";
	};

	onMount(() => {
		topNavbar = document.getElementById('topNavbar');
		bottomNavbar = document.getElementById('bottomNavbar');
		navbarLogo = document.getElementById('navbar-logo');

		window.addEventListener('scroll', checkScroll);

		return () => {
			window.removeEventListener('scroll', checkScroll);
		};
	});
</script>

<header class="sticky__top">
	<div class="top__navbar" id="topNavbar">
		<div class="d-flex justify-content-between align-items-center h-100 px-3">
			<img alt="Logo" class="logo pt-3 pb-3" id="navbar-logo"
			     src="{NavbarLogo}">
			<div class="contact-info d-flex align-items-center">
				<a class="email d-flex align-items-center text-decoration-none" href="mailto:your_email@example.com">
					<span>{email}</span>
					<i class="email__icon fas fa-envelope ms-2"></i>
				</a>
			</div>
		</div>
	</div>
	<nav class="navbar navbar-expand-lg navbar-dark bottom__navbar" id="bottomNavbar">
		<div class="container-fluid">
			<button aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation"
			        class="navbar-toggler m-3 p-2"
			        data-bs-target="#navbarNav" data-bs-toggle="collapse" type="button">
				<span class="navbar-toggler-icon"></span>
			</button>
			<div class="collapse navbar-collapse" id="navbarNav">
				<nav class="navbar-nav">

					<!-- <a class="nav-link" class:active={current === 'homepage'} href="/">Home</a> -->
					<!-- <a class="nav-link" class:active={current === 'portfolio'} href="/aboutme">Portfolio</a> -->
					<!-- <a class="nav-link" class:active={current === 'services'} chref="/services">Services</a> -->
					<!-- <a class="nav-link" class:active={current === 'contact'} href="/contact">Contact</a> -->

					{#each navigationData.navigation as item}
						{#if item.text && item.link && item.altText}
							<a aria-description="{item.altText}"
							   class="nav-link"
							   class:disabled={!item.isActive}
							   class:active={current === item.text}
							   href={item.link}
							   {...item.nextPage && item.isActive ? {target: "_blank"} : {}}
							>{item.text}
								{#if item.nextPage && item.isActive}
									<sup>></sup>
								{/if}
							</a>
						{/if}
					{/each}
				</nav>
			</div>
		</div>
	</nav>
</header>
