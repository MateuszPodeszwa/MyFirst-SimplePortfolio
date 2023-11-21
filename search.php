<?php
// Define the directory path where your HTML files are located
$directory = 'posts/';

// Initialize an array to store search results
$search_results = array();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $search_query = $_POST["search_query"];

    // Open the directory
    if ($handle = opendir($directory)) {
        while (false !== ($entry = readdir($handle))) {
            // Check if the entry is a file and has a .html extension
            if (is_file($directory . $entry) && pathinfo($entry, PATHINFO_EXTENSION) === 'html') {
                // Read the content of the HTML file
                $file_content = file_get_contents($directory . $entry);

                // Check if the query is found in the file content or in the file name
                if (stripos($file_content, $search_query) !== false || stripos($entry, $search_query) !== false) {
                    // If the query is found, store the file name in the results array
                    $search_results[] = $entry;
                }
            }
        }
        closedir($handle);
    }
}

// Display search results
if (!empty($search_results)) {
    echo "<h2>Search Results:</h2>";
    foreach ($search_results as $result) {
        echo "<p><a href='posts/$result'>$result</a></p>";
    }
} else {
    echo "<p>No results found.</p>";
}
?>
