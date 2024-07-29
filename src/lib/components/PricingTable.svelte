<script>
    import { onMount } from "svelte";
    import PricingData from "./PricingData.svelte";
    import ErrorBlock from "./ErrorBlock.svelte";

    export let pricingTable;
    onMount(async () => {
        await LoadPricingTable()
    })

    async function LoadPricingTable() {
        if ( pricingTable.length > 3 ) {
            pricingTable = pricingTable.slice(0, 3)
        }
    }


</script>

<div class="pricing-plans container-fluid">
    {#if pricingTable}
        {#each pricingTable as pricing, i (pricing)}
            <PricingData {...pricing}/>
        {/each}
    {/if}
</div>
{#if !pricingTable}
    <ErrorBlock message="Could not load pricing table, please check your database connection"/>
{/if}

<style lang="scss">

    .section {
        display    : grid;
        list-style : none; place-items : center;
    }

    .pricing-plans {
        display               : grid;
        align-items           : stretch !important; /* This ensures all items stretch to the same height */
        max-width             : var(--page-max-width);
        margin                : 0;
        padding               : 0;
        text-wrap             : pretty;
        gap                   : 20px;
        grid-column           : 1 / 1 / 1;
        grid-template-columns : 1fr 1fr 1fr;

        @media (width < 1400px) {
            padding-right         : 10px;
            padding-left          : 10px;
            grid-template-columns : 1fr 1fr;

            .pricing-card:last-child {
                width       : 100%;
                grid-column : 1 / -1; /* Stretching the third item across all columns */
            }
        }

        @media (width < 1200px) {
            grid-template-columns : 1fr;
            .pricing-card {
                width : 100%;
            }
        }
    }

</style>

