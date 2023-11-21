<?php
// Read JSON data from the file
$jsonData = file_get_contents('elements/website_data.json');
$data = json_decode($jsonData, true);
//Loop through the JSON/websites data
foreach ($data['websites']['contactus'] as $website) {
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
include("process-form.php");
?>
<!doctype html>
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
    <link rel="stylesheet" href="css/contact-us_content.css"  type="text/css"> <!--Contact me layout file-->

    <!-- YOUR WEBSITE TITLE ==> website_data.json -->
    <title><?php echo $title; ?></title>

    <!-- WEBSITE ICON -->
    <link rel="shortcut icon" href="<?php echo $rootDirectory; ?>images/img_avatar.png"/>

</head>
<body>
    <!-- NAVIGATION ==> ELEMENTS/ -->
    <div class="tittle-nav"><p><?php echo $title; ?></p></div>
    <?php // EDIT IN /ELEMENTS FOLDER
    include 'elements/main-hero.html';
    include 'elements/main-navigation.html'; ?>

    <!--=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=

         THE MAIN LAYOUT ==> layout_design.css
         THE CONTACT ME LAYOUT ==> contact-us_content.css.css
         Place all website content within the "content" class div.

         SEARCH FORM:
             <form method="post" action="search.php">
             <input type="text" name="search_query" placeholder="Enter your search query">
             <input type="submit" value="Search">
             </form>

    -=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-->

    <!-- PAGE CONTENT -->
    <div class="content">
        <!-- LEFT SIDE --> <div class="content-main-left"></div>
        <!-- MIDDLE SECTION -->
        <div class="content-main">

            <!-- ABOUT ME, SECTION -->
            <!-- TITLE    --><p class="h1 free-space-1"><?php /* website_data.json */ echo $descriptionTitle; ?></p>
            <!-- SUBTITLE --><p class="sub-tittle"><strong>Simple Portfolio by Mandleaf</strong><br/>
            <!-- DESCRIPTION --><span class="light-font"><?php /* website_data.json */ echo $DescriptionText; ?></span></p>

            <span class="contact-form-1"><form action="process-form.php" method="POST" id="contact-form">
                <label for="name">Name:</label><input type="text" id="name" name="name" placeholder="e.g Michael Jackson" required/>
                <label for="email">Email:</label><input type="email" id="email" name="email" placeholder="e.g example@domain.com" required/>
                <label for="message">Message:</label><textarea id="message" name="message" rows="4" placeholder="Describe your issue (max 700 characters)" maxlength="700"></textarea>
                <input type="submit" value="Submit"/>
            </form></span>

        </div>

        <!-- RIGHT SIDE -->
        <div class="content-main-right"></div>
    </div>

    <br/><br/>
    <hr width="200px">
    <br/><br/>

    <!-- FOOTER ==> elements/main-footer.html -->
    <?php include 'elements/main-footer.html'; ?>

    <!--JavaScripts-->
    <script src="js/currentdate.js"></script>
    <script type="text/javascript" src="js/navigation-load.js"></script>
</body>
</html>