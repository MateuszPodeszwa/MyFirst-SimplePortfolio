<script>
    import ErrorBlock from "$lib/components/ErrorBlock.svelte";
    import { page } from "$app/stores";
    import { onMount } from "svelte";

    export let data;
    let currentPage;

    $: {
        page.subscribe(p => {
            currentPage = p.url;
        });
    }

    function trimDomainName(url) {
        return url.split("//")[ 1 ].split("/")[ 0 ];
    }


</script>

<svelte:head>
    <style>
        body {
            display        : flex;
            flex-direction : column;
            min-height     : 100vh;
            background     : #0f161e;
            color          : white;
        }
    </style>
</svelte:head>
<span id="remove__top__navbar"></span>

<main style="width: 100%">
    <!-- Main content of your page goes here -->
    {#if true}
        <slot>
            <ErrorBlock message="Page not found: url={currentPage}"/>
        </slot>
    {/if}
</main>

<nav class="navbar-custom p-2 px-5">
    <ul class="d-flex m-0 p-0 justify-content-center gap-2">
        <li><a href="#home">A</a></li>
        <li><a href="#services">S</a></li>
        <li><a href="#about">G</a></li>
    </ul>
</nav>


<style lang="css">
    .navbar-custom {
        position        : fixed;
        bottom          : 30px;
        left            : 50%;
        transform       : translateX(-50%);
        width           : max-content;
        max-width       : 400px;
        height          : auto;
        max-height      : 80px;
        background      : linear-gradient(to right, rgba(51, 51, 51, 0.8), rgba(51, 51, 51, 0.5));
        border-radius   : 30px;
        backdrop-filter : blur(5px);
        z-index         : 1000;
        overflow        : hidden;
    }

    .navbar-custom ul {
        list-style-type : none;
    }


    .navbar-custom a {
        display         : block;
        padding         : 8px 25px;
        margin          : 0;
        text-decoration : none;
        color           : white;
        border-radius   : 20px;
    }

    .navbar-custom a:hover {
        background-color : rgba(87, 87, 87, 0.7);
    }
</style>