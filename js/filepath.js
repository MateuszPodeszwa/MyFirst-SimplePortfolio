// Function to get the current URL
function getCurrentURL() {
    return window.location.href;
}

// Function to extract the path to the current post
function getCurrentPostPath() {
    // Get the current URL
    const currentURL = getCurrentURL();

    // Split the URL by '/' to get the individual parts
    const urlParts = currentURL.split('/');

    // Find the index of 'posts' in the URL
    const postsIndex = urlParts.indexOf('posts');

    // Check if 'posts' was found in the URL and if there's a part after it
    if (postsIndex !== -1 && postsIndex < urlParts.length - 1) {
        // Construct the path to the current post
        const postPath = urlParts.slice(postsIndex, urlParts.length).join('/');
        return postPath;
    }

    // If 'posts' was not found or there's no part after it, return a default message
    return "No post path found";
}

// Get the element where you want to display the post URL
const postURLBox = document.getElementById("post-url-box");

// Get the current post path
const currentPostPath = getCurrentPostPath();

// Set the content of the post URL box
postURLBox.textContent = '# ' + currentPostPath;
