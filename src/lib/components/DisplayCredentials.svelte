<script lang="ts">
    import type {User} from 'firebase/auth';
    import {authStore, authHandlers} from "../../store/store.js";
    import {onDestroy, onMount} from "svelte";

    let currentUser: User | null
    const unsubscribe = authStore.subscribe((value) => {
        currentUser = value.user;
    });
    onDestroy(() => {
        unsubscribe();
    })


</script>

<main class="flex flex-col items-center justify-center bg-danger">
    <h1 class="text-2xl text-white font-bold">Hello, {currentUser?.displayName}!</h1>
    <img src={currentUser?.photoURL}/>
    <h1 class="text-2xl text-white font-bold">Email: {currentUser?.email}</h1>
    <h1 class="text-2xl text-white font-bold">ID: {currentUser?.uid}</h1>
    <h1 class="text-2xl text-white font-bold">Email Verified: {currentUser?.emailVerified}</h1>
    <h1 class="text-2xl text-white font-bold">Anonymous: {currentUser?.isAnonymous}</h1>
    <button class="btn btn-primary" on:click={authHandlers.logout}>Logout</button>
</main>
