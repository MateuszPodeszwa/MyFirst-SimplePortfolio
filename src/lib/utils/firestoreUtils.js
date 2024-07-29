import { collection, doc, getDocs, getDoc } from 'firebase/firestore';
import { db } from '$lib/firebase';
import { authStore } from "../../store/store.js";

/**
 * Asynchronously fetches data from Firestore based on the provided collectionName and documentId.
 *
 * @param {string} collectionName - The name of the Firestore collection to fetch data from.
 * @param {string} [documentId=null] - The optional document ID to fetch data for. Default is null.
 * @return {Promise<any>} The fetched data from Firestore.
 */
export async function fetchData(collectionName, documentId = null) {
    try {
        if ( documentId ) {
            const docRef = doc(db, collectionName, documentId);
            const docSnap = await getDoc(docRef);

            if ( docSnap.exists() ) {
                return docSnap.data();
            } else {
                console.error('No such document!');
                return null;
            }
        } else {
            const querySnapshot = await getDocs(collection(db, collectionName));
            const data = [];
            querySnapshot.forEach((doc) => {
                data.push({ id: doc.id, ...doc.data() });
            });
            return data;
        }
    } catch ( error ) {
        console.error('Error fetching data:', error);
        return null;
    }
}

/**
 * Asynchronously fetches data from Firestore based on the provided collectionName and query conditions.
 *
 * @param {string} collectionName - The name of the Firestore collection to fetch data from.
 * @param {Array} conditions - An array of query conditions to apply to the Firestore query.
 * @return {Promise<any>} The fetched data from Firestore.
 */
export async function fetchDataQ(collectionName, conditions = []) {
    try {
        const colRef = collection(db, collectionName);

        // Apply query conditions if any
        const q = conditions.length > 0 ? query(colRef, ...conditions) : colRef;

        const querySnapshot = await getDocs(q);
        const data = [];

        querySnapshot.forEach((doc) => {
            data.push({ id: doc.id, ...doc.data() });
        });

        return data;
    } catch ( error ) {
        console.error('Error fetching data:', error);
        return null;
    }
}

export function firstAndLastName(name) {
    const names = name.split(' ');
    return names[ 0 ] + ' ' + names[ names.length - 1 ];
}

export function firstnameOnly(name) {
    const names = name.split(' ');
    return names[ 0 ];
}

export function lastnameOnly(name) {
    const names = name.split(' ');
    return names[ names.length - 1 ];
}

export function middlenameOnly(name) {
    const names = name.split(' ');
    return removeQuotes(names[ names.length - 2 ]);

    function removeQuotes(name) {
        name = name.replace(/'/g, '');
        name = name.replace(/"/g, '');
        name = name.replace(/`/g, '');
        return name;
    }
}

export function emailOnly(email) {
    const names = email.split('@');
    return names[ 0 ];
}

export function domainOnly(email) {
    const names = email.split('@');
    return names[ 1 ];
}

export function fullnameOnly(name) {
    const names = name.split(' ');
    return names[ 0 ] + names[ names.length - 1 ];
}

