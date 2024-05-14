// fetchTextFiles.js

const folderPath = "/content/";

// Define an array of file paths and corresponding custom HTML tag names
const fileMappings = [
    { filePath: `${folderPath}about-me.txt`, tagName: 'about-me-1' },
    { filePath: `${folderPath}about-me-sub.txt`, tagName: 'about-me-sub-1' },
    { filePath: `${folderPath}feature-1.txt`, tagName: 'feature-1' },
    { filePath: `${folderPath}feature-2.txt`, tagName: 'feature-2' },
    { filePath: `${folderPath}feature-3.txt`, tagName: 'feature-3' },
    // Add more file paths and custom HTML tag names as needed
];

// Function to fetch and parse text files
function fetchAndParseTextFiles() {
    fileMappings.forEach(mapping => {
        fetch(mapping.filePath)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to fetch ${mapping.filePath}: ${response.status} ${response.statusText}`);
                }
                return response.text();
            })
            .then(data => {
                // Create a custom HTML tag with a shadow DOM
                customTagWithShadowDOM(mapping.tagName, data);
            })
            .catch(error => {
                console.error(`Error fetching or parsing ${mapping.filePath}:`, error);
            });
    });
}

// Function to create a custom HTML tag with shadow DOM
function customTagWithShadowDOM(tagName, content) {
    // Create a new custom element with the specified tag name
    customElements.define(tagName, class extends HTMLElement {
        constructor() {
            super();
            // Create shadow DOM for the custom element
            // Uncomment the code if you don't want the page code to affect this file
            const shadow = this.attachShadow({ mode: 'open' });

            // Create a container element inside the shadow DOM
            const container = document.createElement('div');
            container.innerHTML = content;
            /*
            * If you wish to don't parse HTML tags use the following code:
            * container.textContent = content;
            * */

            // Add styling to the container element if needed
            /* container.style.padding = '10px';
            container.style.border = '1px solid #ccc'; */

            // Append the container element to the shadow DOM
            // Instead of this. apply shadow. for shadow DOM
            shadow.appendChild(container);
        }
    });
}

// Call the function to fetch and parse text files
fetchAndParseTextFiles();
