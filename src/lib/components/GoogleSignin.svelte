<script>
    import { authHandlers } from "../../store/store";
</script>
<main class="flex flex-col items-center justify-center">
    <div class="mt-12">
        <h1 class="text-2xl text-white font-bold">Login</h1>
        <button class="btn btn-primary" on:click={authHandlers.loginWithGoogle}>Sign in with Google</button>
    </div>
</main>