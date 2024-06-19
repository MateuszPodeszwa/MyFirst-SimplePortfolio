<script>
    export let loading = false;
    import "/src/css/variables.css";
</script>

<style>
    /*THIS CSS CONTAINS STYLES FOR ONLY THE SPINNING ANIMATION*/

    #loading {
        position: fixed;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        background: var(--color-bg-bottom-navbar);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999; /* High z-index to cover everything else */
    }

    .spinner {
        border: 5px solid rgba(0, 0, 0, 0.1);
        border-radius: 50%;
        border-top: 5px solid var(--color-nav-link-underline);
        width: 50px;
        height: 50px;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        0% {
            transform: rotate(0deg);
        }
        100% {
            transform: rotate(360deg);
        }
    }
</style>

{#if loading}
    <div id="loading">
        <div class="spinner"></div>
    </div>
{/if}
