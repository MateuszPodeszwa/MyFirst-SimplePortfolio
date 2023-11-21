<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);
session_start();

// Check if the user is not logged in, then redirect to the login page
if (!isset($_SESSION["logged_in"]) || !$_SESSION["logged_in"]) {
    header("Location: login.php");
    exit;
}

// Check if the logout button is clicked
if (isset($_POST["logout"])) {
    // Unset and destroy the session
    session_unset();
    session_destroy();

    // Redirect to the login page after logout
    header("Location: login.php");
    exit;
}

// Read JSON data from the file
$jsonData = file_get_contents('elements/website_data.json');
$data = json_decode($jsonData, true);
//Loop through the JSON/websites data
foreach ($data['websites']['cms'] as $website) {
    $url = $website['url'];
    $title = $website['title'];
    $author = $website['meta']['author'];
    $description = $website['meta']['description'];
    $descriptionTitle = $website['content']['descriptionTitle'];
    $DescriptionText = $website['content']['DescriptionText'];
    $keywords = implode(', ', $website['meta']['keywords']);
}
//Loop through the JSON/root data
foreach ($data['root'] as $root) {
    $rootDirectory = $root['rootDirectory'];
    // Now, $rootDirectory contains the value "/simpleportfoliotemplate/"
}
?>

<!DOCTYPE html>
<html lang="en-GB">
<head>

    <!-- META TAGS -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- EDIT ==> website_data.json -->
    <meta name="author" content="<?php echo $author; ?>">
    <meta name="description" content="<?php echo $description; ?>">
    <meta name="keywords" content="<?php echo $keywords; ?>">

    <!-- EXTERNAL CSS -->
    <link rel="stylesheet" href="css/layout_design.css" type="text/css"> <!--Global layout file-->
    <link rel="stylesheet" href="css/"  type="text/css"> <!--layout file-->

    <!-- YOUR WEBSITE TITLE ==> website_data.json -->
    <title><?php echo $title; ?></title>

    <!-- WEBSITE ICON -->
    <link rel="shortcut icon" href="<?php echo $rootDirectory; ?>images/img_avatar.png"/>

</head>
<body>
<!-- NAVIGATION ==> ELEMENTS/ -->
<div class="tittle-nav"><p><?php echo $title; ?></p></div>
<?php // EDIT IN /ELEMENTS FOLDER
include 'elements/main-navigation.html'; ?>

<!-- PAGE CONTENT -->
<div class="content">
    <!-- LEFT SIDE --> <div class="content-main-left"></div>
    <!-- MIDDLE SECTION -->
    <div class="content-main">

        <!-- LOGIN, SECTION -->
        <!-- TITLE    --><p class="h1 free-space-1"><?php /* website_data.json */ echo $descriptionTitle; ?></p>
        <!-- SUBTITLE --><p class="sub-tittle"><strong>Simple Portfolio by Mandleaf</strong><br/>
        <!-- DESCRIPTION --><span class="light-font"><?php /* website_data.json */ echo $DescriptionText; ?></span></p>

<?php

// Function to get a list of files in the "elements" folder
function getFilesInElementsFolder($folder) {
    $files = [];
    if (is_dir($folder)) {
        $fileList = scandir($folder);
        foreach ($fileList as $file) {
            if ($file !== "." && $file !== "..") {
                $files[] = $file;
            }
        }
    }
    return $files;
}

$elementsFolder = "elements/";
$filesInElements = getFilesInElementsFolder($elementsFolder);

// Check if a file is selected for editing
if (isset($_GET['edit'])) {
    $fileName = $_GET['edit'];
    $filePath = $elementsFolder . $fileName;

    // Check if the file exists
    if (file_exists($filePath)) {
        // Check if the form is submitted to save changes
        if (isset($_POST['content'])) {
            $content = $_POST['content'];

            // Save changes to the file
            file_put_contents($filePath, $content);

            // Redirect to the edited page
            header("Location: index.php");
            exit;
        }

        // Load and display the file for editing
        $fileContent = file_get_contents($filePath);

        // Create a form for editing
        echo "<form method='post'>";
        echo "<textarea name='content' rows='10' cols='80'>$fileContent</textarea><br>";
        echo "<input type='submit' value='Save'>";
        // Add a back button to return to the list of files
        echo "<a href='cms.php' class='back-button'>Back</a>";
        echo "</form>";
    } else {
        echo "File not found.";
    }
} else {
    // Display a list of files for editing
    echo "<h1>Choose a file to edit:</h1>";
    echo "<ul>";
    foreach ($filesInElements as $file) {
        echo "<li><a href='cms.php?edit=$file'>$file</a></li>";
    }
    echo "</ul>";
    // Add a form for changing username and password

    if ($_SERVER["REQUEST_METHOD"] === "POST") {
        $newPassword = $_POST["new_password"];

        // Validate the new password (you can add validation rules here)

        // Hash the new password
        $hashedPassword = password_hash($newPassword, PASSWORD_BCRYPT);

        // Update the credentials in the credentials.php file
        include("generate_password_hash.php"); // Include the script to generate the hash

        // Redirect to a success page or the CMS page
        header("Location: cms.php");
        exit;
    }

    echo "<h1>Change Password</h1>";
    echo "<form method='post'>";
    echo "<label for='new_password'>New Password:</label>";
    echo "<input type='password' id='new_password' name='new_password' required>";
    echo "<button type='submit'>Change Password</button>";
    echo "</form>";
    echo "<a href='index.php' class='back-button'>Back to Homepage</a>";
    // Check if there's a referring URL and create a back button to go back to it
    if (isset($_SERVER['HTTP_REFERER'])) {
        $referringPage = $_SERVER['HTTP_REFERER'];
        echo "<a href='$referringPage' class='back-button'>Back to Previous Page</a>";
    }
}
?>
<a href="logout.php">Logout</a>
    </div>

    <!-- RIGHT SIDE -->
    <div class="content-main-right"></div>
</div>
<br><br><br><br>
<!-- FOOTER ==> elements/main-footer.html -->
<?php include 'elements/main-footer.html'; ?>
</body>
</html>
