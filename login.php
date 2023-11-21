<?php
session_start();

// Include the file with login credentials
include('credentials.php');

// Check if the user is already logged in, then redirect to another page (e.g., index.php)
if (isset($_SESSION["logged_in"]) && $_SESSION["logged_in"]) {
    header("Location: cms.php");
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $username = $_POST["username"];
    $password = $_POST["password"];

    // Check if the entered username and password match the valid ones from credentials.php
    if ($username === $validUsername && password_verify($password, $validPassword)) {
        // Set a session variable to indicate that the user is logged in
        $_SESSION["logged_in"] = true;

        // Redirect the user to the protected content page (e.g., index.php)
        header("Location: cms.php");
        exit;
    } else {
        $errorMessage = "Invalid username or password";
    }
}

// Read JSON data from the file
$jsonData = file_get_contents('elements/website_data.json');
$data = json_decode($jsonData, true);
//Loop through the JSON/websites data
foreach ($data['websites']['loginpage'] as $website) {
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
<html>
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
    <link rel="stylesheet" href="css/contact-us_content.css"  type="text/css"> <!--layout file-->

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
            <!-- SUBTITLE --><p class="sub-tittle"><strong>---</strong><br/>
            <!-- DESCRIPTION --><span class="light-font"><?php /* website_data.json */ echo $DescriptionText; ?></span></p>
            <span class="contact-form-1"><form method="post" action="login.php">
                <label for="username">Enter your credentials:</label>
                <input type="text" id="username" name="username" placeholder="Username" required><br><br>
                <input type="password" id="password" name="password" placeholder="Password" required><br><br>
                <input class="ccl13" type="submit" value="Login">
                <label class="ccl12">Problem with login in? <a href="contact-us.php">Contact Administrator</a></label></form>
                <!-- ERROR MESSAGES -->
                <?php if (isset($errorMessage)) { ?>
                    <p style="color: red;"><?php echo $errorMessage; ?></p>
                <?php } ?>
            </span>
        </div>

        <!-- RIGHT SIDE -->
        <div class="content-main-right"></div>
    </div>

    <!-- FOOTER ==> elements/main-footer.html -->
    <?php include 'elements/main-footer.html'; ?>
</body>
</html>