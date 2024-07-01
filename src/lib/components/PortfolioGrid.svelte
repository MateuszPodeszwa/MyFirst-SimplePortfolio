<script>
    import PortfolioImage from "$lib/components/HoverImage.svelte";
    import { socialMediaLooper } from "$lib/utils/utils.js";
    import Data from "$lib/data/portfolio.data.json";

    let portfolioData = []
    portfolioGrid(Data)

    function portfolioGrid(object) {
        for ( const [key, value] of Object.entries(object) ) {
            if ( value.hasOwnProperty('Content') ) {
                for ( let i = 0 ; i < value.Content.length ; i++ ) {
                    console.log('key:', key, 'value:', value.Content[ i ].Title);
                    portfolioData.push(value.Content[ i ]);
                    shuffleArray(portfolioData)
                }
            }
        }
    }

    function shuffleArray(array) {
        for ( let i = array.length - 1 ; i > 0 ; i-- ) {
            // Generate random index
            const j = Math.floor(Math.random() * (i + 1));
            // Swap elements at indices i and j
            [array[ i ], array[ j ]] = [array[ j ], array[ i ]];
        }
        return array;
    }

    // Example usage
    const myArray = [1, 2, 3, 4, 5];
    console.log(shuffleArray(myArray));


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
        {#each portfolioData as portfolio}
            <PortfolioImage
                    description={portfolio.Description}
                    image={portfolio.Image}
                    title={portfolio.Title}
                    type={portfolio.Type}
            ></PortfolioImage>
        {/each}
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/1920/1080"
                title="Web Design"
                type="service"
        ></PortfolioImage>
        <!-- Column 2 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/821/1080"
                title="Graphic Design"
                type="subscription"
        ></PortfolioImage>
        <!-- Column 3 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/811/1080"
                title="Digital Marketing"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1004"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1104"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/934/1000"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/960/1000"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1090"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1097"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1010"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1200"
                title="Photography"
                type="product"
        ></PortfolioImage>
        <!-- Column 4 -->
        <PortfolioImage
                description="This is an example component, you can edit the image, title and description."
                image="https://picsum.photos/930/1005"
                title="Photography"
                type="product"
        ></PortfolioImage>

    </div>
    <!-- Repeat for other columns -->

</section>