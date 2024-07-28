import { auth, db, googleProvider } from "../lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { writable } from "svelte/store";
import { goto } from "$app/navigation";
import { collection, getDocs, query, where } from "firebase/firestore";

let currentUser;
export const authStore = writable({
    user: null
});

export const currentUserStore = writable({
    user: null
});

export const authHandlers = {
    logout: async () => {
        await auth.signOut();
    },
    loginWithGoogle: async () => {
        await signInWithPopup(auth, googleProvider);
        authStore.subscribe((value) => {
            currentUser = value.user
        })
    }
};

// const querySnapshot = await getDocs(collection(db, "navigationData"));
// querySnapshot.forEach((doc) => {
//     console.log(`This is it: ${doc.id} => ${doc.data()}`);
//     console.log(doc.data());
// })

