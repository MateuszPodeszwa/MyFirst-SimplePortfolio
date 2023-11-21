<?php
// Read JSON data from the file
$jsonData = file_get_contents('elements/website_data.json');
$data = json_decode($jsonData, true);
//Loop through the JSON/websites data
foreach ($data['websites']['homepage'] as $website) {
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



//include ('search.php');
?>
<!doctype html>
<!-- YOUR LANGUAGE -->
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
    <link rel="stylesheet" href="css/homepage_content.css" type="text/css"> <!--Homepage layout file-->
    <link href="lib/lightbox2-2.11.4/dist/css/lightbox.css" rel="stylesheet" /> <!--Lightbox's library-->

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
         THE HOMEPAGE LAYOUT ==> homepage_content.css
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
            <!-- MOST IMPORTANT INFO, SECTION -->
            <!-- TITLE    --><p class="h1 free-space-1"><?php /* website_data.json */ echo $descriptionTitle; ?></p>
            <!-- SUBTITLE --><p class="sub-tittle"><strong>Simple Portfolio by Mandleaf</strong><br/>
            <!-- DESCRIPTION --><span class="light-font"><?php /* website_data.json */ echo $DescriptionText; ?></span></p>

            <!-- IMAGE GRID, SECTION
                 SINGLE IMAGE:
                 <a data-lightbox="image-1" href=""><img class="content-main-img-avatar" src="" alt="" /></a>

                 !!! HREF & SRC LINKS MUST BE THE SAME IMAGE !!!
            -->
            <!-- TITLE        --><p class="h1 free-space-1">Gallery</p>
            <!-- DELETE ME    <?php // for ($i = 0; $i < 8; $i++) { echo'<a data-lightbox="image-1" href="https://picsum.photos/' . ($i + 800) . '"><img class="content-main-img-avatar" src="https://picsum.photos/' . ($i + 800) . '" alt="" /></a>';}?> -->
            <!-- IN THE CASE     <a data-lightbox="image-1" href=""><img class="content-main-img-avatar" src="" alt="" /></a> -->
            <span class="image-gallery">
    <?php
    $imageDir = "images/index-images/";

    // Read the JSON file to get image data
    $jsonData = file_get_contents('images.json');
    $images = json_decode($jsonData, true);

    if (isset($images['images'])) {
        foreach ($images['images'] as $imageData) {
            $imageName = $imageData['filename'];
            $imageDescription = $imageData['description'];

            // Create image tags based on the data from the JSON file
            $imagePath = $imageDir . $imageName;

            echo '<a data-lightbox="' . $imageName . '" href="' . $imagePath . '">';
            echo '<img class="content-main-img-avatar" src="' . $imagePath . '" alt="' . $imageDescription . '" />';
            echo '</a>';
        }
    }
    ?>
</span>

            <!-- POST GRID, SECTION -->
            <a id="assignment-homepage"></a>
            <div class="grid-l free-space-1">

                <!-- TITLE    --><p class="h1">Responsive Grid</p>
                <!-- SUBTITLE --><p class="sub-tittle light-font">You can view this grid in different screen resolutions.</p><br /><ul class="grid-l-ul">

                    <!-- REMOVE ME -->
                    <?php
                    for ($i = 1; $i <= 8; $i++) {
                        $formattedNumber = ($i <= 9) ? '0' . $i : $i;
                        echo '<li class="grid-l-li"><a href="posts/sample-post.html"><span>
                            Post: ' . $formattedNumber . ' | Sample Text
                            </span></a></li>';
                    }
                    ?>

                    <!-- UNCOMMENT ME
                    <li class="grid-l-li"><a href="posts/sample-post.html"><span>
                    Post: 01 | Sample Text
                    </span></a></li>
                    -->


                </ul></div></div>

    <!-- RIGHT SIDE --><div class="content-main-right"></div></div>
    <!-- FOOTER ==>
         elements/main-footer.html
                    --><?php include 'elements/main-footer.html'; ?>

    <!-- JS -->
    <script src="lib/lightbox2-2.11.4/dist/js/lightbox-plus-jquery.js"></script>
    <script>
        // LIGHTBOX SETTINGS
        lightbox.option({
            'resizeDuration': 80,
            'wrapAround': true,
            'showImageNumberLabel': true,
            'positionFromTop': 100,
            'imageFadeDuration': 200,
            'fitImagesInViewport': true,
            'fadeDuration': 50,
            'disableScrolling': true,
            'alwaysShowNavOnTouchDevices': false
        })
    </script>
</body>

<!--
The _original_ lightbox script.
Lightbox is small javascript library used to overlay images on top of the current page. It's a snap to setup and works on all modern browsers.
- **Demos and usage instructions.** Visit the [Lightbox homepage](http://lokeshdhakar.com/projects/lightbox2/) to see examples, info on getting started, script options, how to get help, and more.
- **Releases and Changelog**. Viewable on the [Github Releases page](https://github.com/lokesh/lightbox2/releases)
- **Roadmap.** View the [Roadmap](https://github.com/lokesh/lightbox2/blob/master/ROADMAP.md) for a peek at what is being planned for future releases.
- **License.** Lightbox is licensed under the MIT License. [Learn more about the license.](http://lokeshdhakar.com/projects/lightbox2/#license)
by [Lokesh Dhakar](http://www.lokeshdhakar.com).
-->

</html>