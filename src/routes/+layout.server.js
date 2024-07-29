import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "$lib/firebase.js";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { authStore } from "../store/store.js";
import { newUserUpdate } from "$lib/utils/newUserUpdate.js";
import { auth } from "../lib/firebase.js";

export async function load({ params }) {

    // Get navigation data for NavigationLinks.svelte
    // TODO: Use cache to save the data

    let navigationData = [];
    let isLoading = true;

    const querySnapshot = await query(collection(db, 'navigationbarData'),
        where('isHidden', '==', false),
    )
    await getDocs(querySnapshot).then(
        (querySnapshot) => {
            querySnapshot.forEach((doc) => {
                navigationData.push(doc.data())
            })
        }
    )


    return {
        navigationData: {
            navigation: navigationData,
            isLoading: false,
        },
        params: {
            slug: params.slug
        }
    }
}