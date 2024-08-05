<script>
    // Import Props
    export let Description, Subtitle, Title;
    export let ButtonData = {
        ButtonSrc_1: "",
        ButtonSrc_2: "",
        ButtonText_1: "",
        ButtonText_2: ""
    };

    // Import styles
    import "/src/css/NavigationHero.sass"; // Main Style

    // Import images
    import HeroAvatar from '$lib/img/profaqua.png';
</script>

<!-- This is where the HTML goes -->
<section class="hero-section NavigationHero">
    <div class="hero-image"></div>
    <div class="hero-text row">
        <div class="col-md-7 text-left-section">
            <h1 class="shiftJumpIn-onLoad">{@html Title}</h1>
            <h2 class="shiftJumpIn-onLoad h3">{Subtitle}</h2>
            <p class="shiftJumpIn-onLoad">{@html Description}</p>
            {#if ButtonData}
                {#if ButtonData.ButtonText_1}
                    <button class="btn-hero shiftJumpIn-onLoad mt-4">
                        <a style="color: white; text-decoration: none;"
                           href="${ButtonData.ButtonSrc_1}">{ButtonData.ButtonText_1}</a>
                    </button>
                {/if}
                {#if ButtonData.ButtonText_2}
                    <button class="btn-hero shiftJumpIn-onLoad mt-4">
                        <a style="color: white; text-decoration: none;"
                           href="${ButtonData.ButtonSrc_2}">{ButtonData.ButtonText_2}</a>
                    </button>
                {/if}
            {/if}
        </div>
        <div class="col-md-5 overlay">
            <img class="image-right fadeIn-onLoad" src={HeroAvatar} alt="Image">
        </div>
    </div>
</section>

<!-- END OF HTML -->