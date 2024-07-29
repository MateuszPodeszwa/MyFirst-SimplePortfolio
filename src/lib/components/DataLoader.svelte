<script>
    export let version = 1;
</script>

<style>
    /* HTML: <div class="loader"></div> */
    .loader-1 {
        width           : 40px;
        aspect-ratio    : 2;
        --_g            : no-repeat radial-gradient(circle closest-side, #bdbdbd 90%, #0000);
        background      : var(--_g) 0% 50%,
        var(--_g) 50% 50%,
        var(--_g) 100% 50%;
        background-size : calc(100% / 4) 50%;
        animation       : l3 1s infinite linear;
    }

    @keyframes l3 {
        20% {background-position : 0% 0%, 50% 50%, 100% 50%}
        40% {background-position : 0% 100%, 50% 0%, 100% 50%}
        60% {background-position : 0% 50%, 50% 100%, 100% 0%}
        80% {background-position : 0% 50%, 50% 50%, 100% 100%}
    }

    /*    Version 2*/
    /* HTML: <div class="loader"></div> */
    /* HTML: <div class="loader"></div> */
    .loader-2 {
        width           : 35px;
        aspect-ratio    : 1;
        scale           : 0.80;
        --c             : no-repeat linear-gradient(#dcdcdc 0 0);
        background      : var(--c) 0% 50%,
        var(--c) 50% 50%,
        var(--c) 100% 50%;
        background-size : 20% 100%;
        animation       : l1 1s infinite linear;
    }

    @keyframes l1 {
        0% {background-size : 20% 100%, 20% 100%, 20% 100%}
        33% {background-size : 20% 10%, 20% 100%, 20% 100%}
        50% {background-size : 20% 100%, 20% 10%, 20% 100%}
        66% {background-size : 20% 100%, 20% 100%, 20% 10% }
        100% {background-size : 20% 100%, 20% 100%, 20% 100%}
    }

    /*** Version 3 */
    /* HTML: <div class="loader"></div> */
    .loader-3 {
        width      : calc(80px / cos(45deg));
        height     : 14px;
        background : repeating-linear-gradient(-45deg, #a19c9c 0 15px, #0000 0 20px) left/200% 100%;
        animation  : l33 2s infinite linear;
    }

    @keyframes l33 {
        100% {background-position : right}
    }

</style>
{#if version < 2 }
    <span class="loader-1"></span>
{/if}

{#if version > 1 && version <= 2 }
    <span class="loader-2"></span>
{/if}

{#if version > 2 && version <= 3 }
    <span class="loader-3"></span>
{/if}