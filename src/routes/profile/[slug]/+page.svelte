<script>
    import { authStore } from "../../../store/store.js";
    import { onDestroy, onMount } from "svelte";
    import { goto } from "$app/navigation";
    import { redirect } from "@sveltejs/kit";
    import DataLoader from "../../../lib/components/DataLoader.svelte";
    import ErrorBlock from "../../../lib/components/ErrorBlock.svelte";
    import { onAuthStateChanged, getAuth } from "firebase/auth";

    export let data;
    let currentUser = null, userUid, loading = true, error = false;

    onMount(async () => {
        userUid = data.params.slug;

        const unsubscribe = authStore.subscribe((value) => {
            currentUser = value.user;
        });

        // Wait for the authStore to be updated
        while ( !currentUser ) {
            await new Promise(resolve => setTimeout(resolve, 100)); // small delay
            error = 'Logged account not found. Please login and try again.';
        }
        error = false;

        checkPrivileges();
    });

    function checkPrivileges() {
        if ( currentUser.uid !== userUid ) {
            unsubscribe(); // Clean up subscription
            loading = false;
            error = 'Profile not found. User ID does not match.';
            // goto('/', { replaceState: true });
        } else {
            loading = false;
        }
    }

    function onlyFirstAndLastName(names) {
        names = currentUser.displayName.split(' ');
        return names[ 0 ] + ' ' + names[ 2 ];
    }

    function onlyNickname(names) {
        names = currentUser.displayName.split(' ');
        return names[ 1 ];
    }
</script>
{#if loading}
    {#if error}
        <div class="d-flex justify-content-center align-items-center" style="height: 80vh; background: #0f161e">
            <div class="d-flex w-50 justify-content-center align-items-center">
                <div class="flex w-100 justify-center">
                    <ErrorBlock closeLink='/' message={error}/>
                </div>

            </div>
        </div>
    {:else}
        <div class="profile-header">
            <h1>
                <DataLoader varsion="1"/>
            </h1>
            <img src="https://media0.giphy.com/avatars/TigDesign/8evBwNri10JV.gif"
                 alt=""
                 class="profile-avatar bg-dark">
        </div>
        <br><br><br>
        <div class="d-flex flex-column justify-content-center mx-auto my-5 align-items-center rounded-5"
             style="width: 400px; height: 300px; background: #161f2b">
            <p class="h3 mb-4">Loading... Please wait.</p>
            <div class="flex rounded-pill px-5 pt-3 pb-2 mt-3 justify-center" style="background: #0f161e">
                <DataLoader version="1"/>
            </div>
        </div>
    {/if}

    <script src="bootstrap-5.3.2-dist/js/bootstrap.bundle.min.js"></script>
{:else if error}
    <div class="d-flex justify-content-center align-items-center" style="height: 80vh; background: #0f161e">
        <div class="d-flex w-50 justify-content-center align-items-center">
            <div class="flex w-100 justify-center">
                <ErrorBlock closeLink='/' message={error}/>
            </div>
        </div>
    </div>
{:else}
    <div class="profile-header">
        <h1>User Profile</h1>
        <img src={currentUser.photoURL} alt="" class="profile-avatar bg-dark">
    </div>

    <div class="profile-body container">
        <h3>{onlyFirstAndLastName(currentUser.displayName)}</h3>
        <p>Email: {currentUser.email}</p>
        <p class="bio">Bio: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros at urna.
            Suspendisse
            potenti. Etiam vel ex nisl. Nulla facilisi. Vivamus id purus et risus tincidunt ullamcorper. Pellentesque
            habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.</p>
        <div class="profile-details">
            <div class="detail">
                <h5>Location</h5>
                <p>London, UK</p>
            </div>
            <div class="detail">
                <h5>Joined</h5>
                <p>{currentUser.metadata.creationTime}</p>
            </div>
            <div class="detail">
                <h5>Last logged in</h5>
                <p>{currentUser.metadata.lastSignInTime}</p>
            </div>
            <div class="detail">
                <h5>Followers</h5>
                <p>1,234</p>
            </div>
        </div>
        <div class="profile-actions">
            <button class="btn btn-primary">Follow</button>
            <button class="btn btn-secondary">Message</button>
        </div>
    </div>
{/if}
<style>
    body {
        background-color : #f8f9fa;
        margin           : 0;
        padding          : 0;
    }

    .profile-header {
        position         : relative;
        width            : 100%;
        height           : 300px;
        background-color : #343a40;
        color            : white;
        display          : flex;
        align-items      : center;
        justify-content  : center;
    }

    .bio {
        max-width : 600px;
        margin    : 0 auto;
    }

    .profile-header h1 {
        margin : 0;
    }

    .profile-avatar {
        position      : absolute;
        bottom        : -75px;
        left          : 50%;
        transform     : translateX(-50%);
        width         : 150px;
        height        : 150px;
        border-radius : 50%;
        border        : 5px solid #fff;
    }

    .profile-body {
        padding    : 100px 20px 20px;
        text-align : center;
    }

    .profile-body h3 {
        margin-top : 15px;
    }

    .profile-body p {
        margin-bottom : 15px;
        color         : #666;
    }

    .profile-details {
        display         : flex;
        justify-content : center;
        margin-top      : 20px;
    }

    .profile-details .detail {
        margin     : 0 15px;
        text-align : left;
    }

    .profile-actions {
        margin-top : 20px;
    }
</style>

