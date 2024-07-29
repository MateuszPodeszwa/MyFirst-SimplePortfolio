import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "$lib/firebase.js";
import { getDownloadURL, list, ref } from "firebase/storage";
import { storage } from "$lib/firebase.js";

let imageUrls = [];
let errorMessage = '';

export async function load({ params }) {
    let loading = true;
    let pricingTable = []
    const querySnapshot = await query(collection(db, 'pricingTable')
    )
    await getDocs(querySnapshot).then(
        (querySnapshot) => {
            querySnapshot.forEach((doc) => {
                pricingTable.push(doc.data())
                loading = false;
            })
        }
    )

    const storageRef = ref(storage, 'portfolio_images/examples');

    try {
        const res = await list(storageRef, { maxResults: 8 });
        const promises = res.items.map(itemRef => getDownloadURL(itemRef));
        imageUrls = await Promise.all(promises);
    } catch ( error ) {
        errorMessage = 'Failed to fetch images.' + error.message;
    }

    return {
        pricingTable,
        loading,
        images: {
            imageUrls,
            errorMessage
        },
        sss: 'sss'
    }
}