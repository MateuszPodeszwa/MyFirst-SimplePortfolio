<script>
    import PortfolioImage from "$lib/components/HoverImage.svelte";
    import { socialMediaLooper, shuffleArray } from "$lib/utils/utils.js";
    import Data from "$lib/data/portfolio.data.json";
    import ErrorBlock from "./ErrorBlock.svelte";

    // In the future the portfolioData will be executed once and saved inside the web storage, and then retrieved here.
    
    let imageUrls = $$props;

    let portfolioData = []
    let noContentError = false;
    portfolioGrid(Data)

    // Throws each portfolio Content object into an array (any category)
    function portfolioGrid(object) {
        for ( const [key, value] of Object.entries(object) ) {
            if ( value.hasOwnProperty('Content') ) {
                for ( let i = 0 ; i < value.Content.length ; i++ ) {
                    // value.Content[ i ].Image = imageUrls[ i ];
                    // console.log('key:', key, 'value:', value.Content[ i ].Title);
                    portfolioData.push(value.Content[ i ]);
                    // shuffleArray(portfolioData)
                }
            } else {
                noContentError = 'The ' + key + ' section does not contain any content.';
            }
        }
    }

    // TOOD: The image is not associated with the content in db, an id is needed to connect image and content.
    // It can be done e.g., by naming the image with the id of the content and then checking if id === content.id
    // Or fetch images with the content
    // I can fetch the content and for each I can save the id inside array, and export it with both image object and content objects

</script>

<style>
    section {
        width   : 100%;
        margin  : 0 auto;
        padding : 0;
    }
</style>

<section id="portfolio-grid" class="container-fluid p-0">
    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
        <!-- Column 1 -->
        {#if !noContentError}
            {#each portfolioData as portfolio, i}
                <PortfolioImage
                        description={portfolio.Description}
                        image={portfolio.Image}
                        title={portfolio.Title}
                        type={portfolio.BadgeType}
                ></PortfolioImage>
            {/each}
        {:else}
            <ErrorBlock message={noContentError}></ErrorBlock>
        {/if}

    </div>
    <!-- Repeat for other columns -->

</section>