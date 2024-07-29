import { firstnameOnly, lastnameOnly, middlenameOnly } from './firestoreUtils.js';
import { removeQuotesFromObject } from './utils.js';
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "$lib/firebase.js";
import { authStore, currentUserStore } from "../../store/store.js";

export async function newUserUpdate(user) {
    const userData = {
        uid: user.uid,
        email: user.email,
        firstName: firstnameOnly(user.displayName),
        lastName: lastnameOnly(user.displayName),
        middleName: middlenameOnly(user.displayName),
        emailVerified: user.emailVerified,
        photoURL: user.photoURL,
        isAnonymous: user.isAnonymous,
        metadata: user.metadata,
        creationDate: user.metadata.creationTime
    }

    // TODO It is not working correctly
    const cleanedUserData = removeQuotesFromObject(userData);

    if ( user.uid ) {
        const currentUser = await checkUserDocumentExistsAndCreate(user.uid, cleanedUserData);
        // console.log("Document data:", JSON.stringify(currentUser, null, 4));

        if ( currentUser ) {
            updateUserStore(currentUser);
        }

        // currentUserStore.update((store) => {
        //     store.user = currentUser;
        //     return store;
        // })
    }
}

async function checkUserDocumentExistsAndCreate(userId, userData) {
    const docRef = doc(db, "users", userId);

    try {
        const docSnap = await getDoc(docRef);

        if ( docSnap.exists() ) {
            return docSnap.data();
        } else {
            console.log("No such document! Creating one...");
            try {
                // Create document with uid as a name
                await setDoc(doc(db, "users", userId), {
                    UID: userId,
                    userLocation: null,
                    creationDate: userData.creationDate,
                    email: userData.email,
                    firstName: userData.firstName,
                    isAdmin: false,
                    isMember: false,
                    lastLogin: userData.metadata.lastSignInTime,
                    lastName: userData.lastName,
                    middleName: userData.middleName,
                    profileBanner: 0,
                    profileDescription: "",
                    profilePicture: userData.photoURL,
                    public: false,
                    title: "unknown",
                });
            } catch ( error ) {
                console.error("Error creating the document:", error);
            }

            console.log("Document created!");
        }
    } catch ( error ) {
        console.error("Error accessing the document:", error);
    }
}

function updateUserStore(currentUser) {
    // authStore.update((store) => {
    //     store.user = {
    //         ...store.user,
    //         authUserFirebase: { ...currentUser }
    //     };
    //     return store;
    // });

    currentUserStore.update((store) => {
        store.user = currentUser;
        return store;
    });
}