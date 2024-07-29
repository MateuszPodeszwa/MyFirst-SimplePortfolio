<script>
    import { onDestroy, onMount } from "svelte";
    import { fetchData } from "$lib/utils/firestoreUtils.js";
    import { page } from '$app/stores';
    // Import styles
    import "/src/css/variables.css";
    import "/src/css/NavigationBar.sass";
    // Import images
    import NavbarLogo from "$lib/img/brand/upscaler-logotext.light-2x-white.png"
    // Import JSON Data
    import navigationData from '$lib/data/navigation_data.json';
    import GoogleSignin from "./GoogleSignin.svelte";
    import { authStore, currentUserStore } from "../../store/store.js";
    import LogoutButton from "./LogoutButton.svelte";
    import NavigationLinks from "./NavigationLinks.svelte";
    import DataLoader from "./DataLoader.svelte";

    let email = "xxx@gmail.com";
    let current;
    let topNavbar, bottomNavbar, navbarLogo, textFields;
    export let data;

    // Reactive declaration to set the current page based on the URL path
    $: {
        const path = $page.url.pathname;
        if ( path === '/' ) current = 'Home';
        else if ( path === '/aboutme' ) current = 'About';
        else if ( path === '/services' ) current = 'services';
        else if ( path === '/contact' ) current = 'contact';
        else current = ''; // fallback if none match
    }

    let currentUser;
    const unsubscribe = authStore.subscribe((value) => {
        currentUser = value.user;
    });
    onDestroy(() => unsubscribe());

    const checkScroll = () => {
        if ( window.scrollY > 50 ) {
            topNavbar.style.height = '50px';
            navbarLogo.classList.replace('pt-3', 'pt-2');
            navbarLogo.classList.replace('pb-3', 'pb-2');
        } else {
            topNavbar.style.height = '100px';
            navbarLogo.classList.replace('pt-2', 'pt-3');
            navbarLogo.classList.replace('pb-2', 'pb-3');
        }

        const hasPassedTopOfViewport = (elementId) => {
            const element = document.getElementById(elementId);
            if ( element ) {
                const rect = element.getBoundingClientRect();
                return rect.top < 0;
            }
            return false;
        };

        const hasPassedTop = hasPassedTopOfViewport('remove__top__navbar');
        topNavbar.style.maxHeight = hasPassedTop ? "0" : "100px";
    };

    onMount(async () => {
        topNavbar = document.getElementById('topNavbar');
        bottomNavbar = document.getElementById('bottomNavbar');
        navbarLogo = document.getElementById('navbar-logo');

        window.addEventListener('scroll', checkScroll);

        return () => {
            window.removeEventListener('scroll', checkScroll);
        };

    });

    function firstAndLastName(name) {
        const names = name.split(' ');
        return names[ 0 ] + ' ' + names[ names.length - 1 ];
    }

    function firstnameOnly(name) {
        const names = name.split(' ');
        return names[ 0 ];
    }

    function lastnameOnly(name) {
        const names = name.split(' ');
        return names[ names.length - 1 ];
    }

    function emailOnly(email) {
        const names = email.split('@');
        return names[ 0 ];
    }

    function domainOnly(email) {
        const names = email.split('@');
        return names[ 1 ];
    }

    function fullnameOnly(name) {
        const names = name.split(' ');
        return names[ 0 ] + names[ names.length - 1 ];
    }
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
    <nav class="navbar navbar-expand-lg navbar-dark bottom__navbar overflow-x-hidden-hidden" id="bottomNavbar">
        <div class="container-fluid w-100">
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

                    <NavigationLinks current={current} data={data}/>
                </nav>
                <!--Display links on the very right side of the navigation bar-->
                <div class="login-details collapse navbar-collapse" style="position: absolute; right: 55px;">
                    <!--It will need to be changed later-->
                    {#if !currentUser}
                        <a class="nav-link" class:active={current === 'login'} href>
                            <GoogleSignin/>
                        </a>
                    {:else}
                        <a class="nav-link d-flex align-items-center gap-2" class:active={current === 'login'}>

                            <div class="dropdown">
                                <button class="btn dropdown-toggle text-light"
                                        type="button" id="dropdownMenuButton1"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                >
                                    {#if $currentUserStore.user?.firstName}
                                        <span>Hello, {$currentUserStore.user?.firstName} </span>
                                    {:else}
                                        <span>Hello, {firstnameOnly(currentUser.displayName)} </span>
                                    {/if}
                                    &nbsp;
                                </button>

                                <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                                    <li>
                                        <a class="dropdown-item"
                                           href="/profile/{$currentUserStore.user?.UID}">Profile</a>
                                    </li>
                                    <li>
                                        <a class="dropdown-item" href="/profile/settings">Settings</a>
                                    </li>
                                    <li>
                                        <a class="dropdown-item" href>
                                            <LogoutButton/>
                                        </a>
                                    </li>
                                </ul>

                            </div>
                            {#if $currentUserStore.user?.profilePicture}
                                <img src={$currentUserStore.user?.profilePicture}
                                     class="rounded-3 img-fluid d-block m-auto"
                                     style="height: auto; width: 35px; object-fit: cover;"
                                     alt=""/>
                            {:else}
                                <DataLoader version="2"/>
                            {/if}
                        </a>
                    {/if}
                </div>
            </div>
        </div>
    </nav>
</header>
