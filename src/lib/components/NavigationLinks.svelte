<script>
    import DataLoader from "$lib/components/DataLoader.svelte";

    export let current, data;
</script>
{#if data.navigationData.isLoading}
    <DataLoader/>
{:else}
    {#each data.navigationData.navigation as item}
        {#if item.text && item.link && item.altText}
            <a title="{item.altText}"
               class="nav-link"
               class:disabled={!item.isActive}
               class:active={current === item.text}
               href={item.link}
               {...item.nextPage && item.isActive ? { target: "_blank" } : {}}
            >{item.text}
                {#if item.nextPage && item.isActive}
                    <sup>></sup>
                {/if}
            </a>
        {/if}
    {/each}
{/if}

