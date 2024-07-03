import {auth, googleProvider} from "../lib/firebase";
import {signInWithPopup} from "firebase/auth";
import {writable} from "svelte/store";
import {goto} from "$app/navigation";

export const authStore = writable({
    user: null
});

export const authHandlers = {
    logout: async () => {
        await auth.signOut();
        goto('/');
    },
    loginWithGoogle: async () => {
        await signInWithPopup(auth, googleProvider);
        goto('/aboutme');
    }
};

