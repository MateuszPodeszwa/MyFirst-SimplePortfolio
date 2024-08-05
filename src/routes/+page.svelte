<script>
    // Imports Components
    import NavigationHero from '$lib/components/NavigationHero.svelte';
    import TextImageRight from "$lib/components/TextImageRight.svelte";
    import FeaturesOverview from "$lib/components/FeaturesOverview.svelte";
    import ErrorBlock from "$lib/components/ErrorBlock.svelte";
    import PortfolioGrid from "$lib/components/PortfolioGrid.svelte";
    import PricingTable from "$lib/components/PricingTable.svelte";
    import DataLoader from "$lib/components/DataLoader.svelte";

    // Imports JSON Data
    import navigationHeroData from '$lib/data/navigationHero.data.json';
    import HomepageData from '$lib/data/homepage.data.json';

    // Imports Images
    import ProfilePicture from "$lib/img/profile-picture.jpeg";

    // Imports Utils
    import { socialMediaLooper, getSections } from '$lib/utils/utils.js';
    import { checkIfJSONExists } from "$lib/utils/isJSONexisting.js";

    // Imports Stores
    import { authStore, currentUserStore } from "../store/store.js";
    import { page } from '$app/stores';

    // Imports Libs and Functions
    import { onDestroy, onMount } from "svelte";
    import Lazy from 'svelte-lazy';

    // This will run when the component is first mounted
    onMount(() => {

    });

    // This will run when the component is destroyed
    onDestroy(() => {
        unsubscribePage();
        unsubscribeAuthStore();
    });

    export let data;

    let imageUrls = data.images.imageUrls;
    let errorMessage = data.images.errorMessage;

    let currentUrl, currentUser, currentUser2;

    export let pageData = {
        // This contains Page Data, for CEO and META attributes.
        pageAuthor: "Mateusz Podeszwa",
        pageDescription: "SvelteKit + Bootstrap 5 - Simple Portfolio Template",
        pageKeywords: "SvelteKit, Portfolio, Template",
        pageTitle: "SP | Home",
    };

    const unsubscribePage = page.subscribe(p => {
        // Gets current URL
        currentUrl = p.url;
    });

    const unsubscribeAuthStore = authStore.subscribe(value => {
        // Gets current user Google
        currentUser = value.user
    })

    function populateHeroData() {
        const dataNavHero = checkIfJSONExists(navigationHeroData);
        let errorNavHero;

        if ( dataNavHero.error ) {
            errorNavHero = dataNavHero;
            // console.error("Error: ", dataNavHero);
        } else if ( dataNavHero === null ) {
            errorNavHero = { error: "Invalid input", message: "Data is not a valid JSON or object." };
            // console.error("Error: ", 'JSON is not valid');
        }

        if ( errorNavHero ) {
            return {
                Title: errorNavHero.error,
                Description: errorNavHero.message,
                Subtitle: '',
                buttonData: [
                    {
                        href: "",
                        label: ""
                    },
                    {
                        href: "",
                        label: ""
                    }
                ],
            };
        } else {
            return dataNavHero;
        }
    }
</script>

<style>
</style>

<!-- This will be the head of the page. -->
<svelte:head>
    <!-- Page Title -->
    <title>{pageData.pageTitle}</title>

    <!-- SEO Tags -->
    <meta content="{pageData.pageDescription}" name="description">
    <meta content="{pageData.pageKeywords}" name="keywords">
    <meta content="{pageData.pageAuthor}" name="author">

    <!-- OG Tags -->
    <meta content="{pageData.pageTitle}" property="og:title">
    <meta content="website" property="og:type">
    <meta content="https://{currentUrl}" property="og:url">
    <meta content="https://sveltekit-portfolio.netlify.app/og-image.png" property="og:image">
    <meta content="{pageData.pageDescription}" property="og:description">

    <!-- Twitter Tags -->
    <meta content="summary_large_image" name="twitter:card">
    <meta content="{pageData.pageTitle}" name="twitter:title">
    <meta content="{pageData.pageDescription}" name="twitter:description">
    <meta content="https://sveltekit-portfolio.netlify.app/og-image.png" name="twitter:image">

    <!-- Global styles that affect only this page -->
    <style lang="sass">
        // Global Variables, change them in Variables.scss
        @use "../css/Variables.scss" as var
        body
            background: var.$background-primary-color

    </style>
</svelte:head>

<!-- Data is loaded from JSON -> src\lib\data\navigationHero.data.json -->
<!-- If you modify JSON file you could probably use spreading syntax-->
<NavigationHero
        ButtonData={{
				ButtonSrc_1: populateHeroData().buttonData[ 0 ].href,
				ButtonSrc_2: populateHeroData().buttonData[ 1 ].href,
				ButtonText_1: populateHeroData().buttonData[ 0 ].label,
				ButtonText_2: populateHeroData().buttonData[ 1 ].label
			}}
        Description={populateHeroData().Description}
        Subtitle={populateHeroData().Subtitle}
        Title={populateHeroData().Title}
/>

<!-- 	Removes the top navbar -->
<span id="remove__top__navbar"></span>

<!--If you are smart ass in css you can do it as a :after-->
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

    <TextImageRight {ProfilePicture}
                    SectionData={getSections(HomepageData, "aboutme")}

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

    <FeaturesOverview dataobject={getSections(HomepageData ,"features")}/>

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

