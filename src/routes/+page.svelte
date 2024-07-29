<script>
    import { page } from '$app/stores';
    // Import components
    import NavigationHero from '$lib/components/NavigationHero.svelte';
    import TextImageRight from "$lib/components/TextImageRight.svelte";
    import ProfilePicture from "$lib/img/profile-picture.jpeg";
    import FeaturesOverview from "$lib/components/FeaturesOverview.svelte";
    import { getSections, socialMediaLooper } from "$lib/utils/utils.js";
    import HoverImage from "../lib/components/HoverImage.svelte";
    import ErrorBlock from "../lib/components/ErrorBlock.svelte";
    import PortfolioGrid from "../lib/components/PortfolioGrid.svelte";
    import PricingTable from "../lib/components/PricingTable.svelte";
    import Loader from "../lib/components/Loader.svelte";
    import DataLoader from "../lib/components/DataLoader.svelte";
    import { getStorage, ref, getDownloadURL, list } from "firebase/storage";
    import { onDestroy, onMount } from "svelte";
    import { storage } from "$lib/firebase.js";
    import Lazy from 'svelte-lazy';
    import { authStore, currentUserStore } from "../store/store.js";

    export let data;

    let imageUrls = data.images.imageUrls;
    let errorMessage = data.images.errorMessage;


    // Subscribe to the page store
    let currentUrl, currentUser, currentUser2;
    const unsubscribePage = page.subscribe(p => {
        currentUrl = p.url;
    });
    const unsubscribeAuthStore = authStore.subscribe(value => {
        currentUser = value.user
    })
    const unsubscribeCurrentUserStore = currentUserStore.subscribe(value => {
        currentUser2 = value.user
    })


    onDestroy(() => {
        unsubscribePage();
        unsubscribeAuthStore();
        unsubscribeCurrentUserStore();
    })


    export let pageData = {
        pageAuthor: "Mateusz Podeszwa",
        pageDescription: "SvelteKit + Bootstrap 5 - Simple Portfolio Template",
        pageKeywords: "SvelteKit, Portfolio, Template",
        pageTitle: "SP | Home",
    };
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
<pre class="bg-white p-4">{JSON.stringify(currentUser, null, 4)}
    Current Google: {currentUser?.displayName},
    Current Auth: {
        $currentUserStore?.user?.firstName +
        " " +
        $currentUserStore?.user?.middleName +
        " " +
        $currentUserStore?.user?.lastName
    }

    {JSON.stringify($currentUserStore, null, 4)}
</pre>

<NavigationHero
        ButtonData={{
				ButtonSrc_1: "#",
				ButtonSrc_2: "#",
				ButtonText_1: "About Me!",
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

<main id="animation_enabled">
    <main>
        <TextImageRight {ProfilePicture}
                        Title={getSections("aboutme", "SectionTitle")}
                        Content={getSections("aboutme", "SectionContent")}
        >
            When I'm not coding, you can find me on my <strong>{socialMediaLooper(['github']).Title}</strong> and
            <strong>
                <a href={socialMediaLooper(['gumroad']).Link}>
                    {socialMediaLooper(['gumroad']).Title}
                </a>
            </strong>
            as well as on
            <strong>
                <a href={socialMediaLooper(['youtube']).Link}>{socialMediaLooper(['youtube']).Title}</a>
            </strong>
        </TextImageRight>

        <FeaturesOverview dataobject={getSections("features")}/>

        <PortfolioGrid {...imageUrls}></PortfolioGrid>

        {#if data.loading}
            <div class="d-flex flex-column align-items-center justify-content-center my-5 w-100 bg-dark rounded-4 p-5 text-light">
                <p class="text-light fw-bold text-uppercase mb-5">The Pricing Table is still loading</p>
                <DataLoader></DataLoader>
            </div>

        {:else}
            <br>
            <PricingTable pricingTable={data.pricingTable}></PricingTable>
            <br>
        {/if}

        {#if errorMessage}
            <ErrorBlock message={errorMessage}/>
        {:else}

            <div class="image-gallery">
                {#each imageUrls as url}
                    <Lazy height={0} offset={0} keep="true" placeholder="Loading...">
                        <div class="image-item">
                            <img src={url} alt="Firebase Storage Image"/>
                        </div>
                    </Lazy>
                {/each}
            </div>

        {/if}

    </main>

</main>

