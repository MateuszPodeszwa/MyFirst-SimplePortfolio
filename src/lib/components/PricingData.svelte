<script>
    export let description, discount, features, premium, price, title;
    const currency = '£';
</script>

<div class="pricing-card" class:premium>
    <div class="pricing-card__header">
        <div class="pricing-card__title">{title}</div>
        <div class="pricing-card__desc">{description}</div>
    </div>
    <div class="pricing-card__meta">
        <div class="pricing-card__price">
            {#if (price === 0)}FREE <sub> FOREVER</sub>
            {:else}{currency}{price}{/if}
            {#if (discount >= 100)}<sub> FOREVER</sub>{/if}
            {#if (price !== 0 && discount < 100)}<sub>/ month</sub>{/if}
        </div>
        <ul class="pricing-card__ul">
            {#each features as feature}
                <li>{@html feature}</li>
            {/each}
        </ul>
    </div>
</div>

<style lang="css">
    .pricing-card {
        display          : grid;
        padding          : 40px;
        color            : var(--text-primary-color);
        border           : 1px solid var(--background-darker-color);
        border-radius    : 16px;
        background-color : var(--background-top-navagation);
        gap              : 24px;
        transition       : all 200ms ease-in;

        &:hover {
            cursor     : pointer;
            scale      : 1.025;
            box-shadow : 15px 15px 20px rgba(0, 0, 0, 0.2);
            filter     : brightness(150%);
        }
    }

    .pricing-card.premium {
        color                  : var(--text-primary-color);
        background-color       : var(--background-darker-color);
        -webkit-font-smoothing : antialiased;
    }

    .premium .pricing-card__ul li::before {
        color : #3399FF;
    }

    .pricing-card__meta {
        display : grid;
        gap     : 24px;
    }

    .pricing-card__title {
        font-size      : 24px;
        font-weight    : bold;
        margin-bottom  : 8px;
        text-transform : uppercase;
    }

    .pricing-card__desc {
        font-size   : 16px;
        line-height : 1.5;
    }

    .pricing-card__price {
        font-size   : 48px;
        font-weight : bold;
        display     : flex;
        align-items : baseline;
        gap         : 4px;
    }

    .pricing-card__price sub {
        font-size   : 14px;
        font-weight : 600;
    }

    .pricing-card__ul {
        list-style : none;
    }

    .pricing-card__ul li {
        font-size      : 16px;
        line-height    : 1.5;
        margin-left    : 36px;
        padding-bottom : 12px;
    }

    .pricing-card__ul li::before {
        font-size    : 20px;
        font-weight  : 600;
        margin-right : 10px;
        margin-left  : -32px;
        content      : '✓';
        color        : #007FFF;
    }
</style>
