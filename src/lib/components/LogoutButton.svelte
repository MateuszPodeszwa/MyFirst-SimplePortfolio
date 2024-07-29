<script lang="ts">
    import {getAuth, signOut} from 'firebase/auth';
    import {goto} from '$app/navigation';

    const auth = getAuth();

    const logout = async () => {
        try {
            await signOut(auth);
            goto('/'); // Redirect to the login page after successful logout
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };
</script>

<span on:click={logout}>Logout</span>
