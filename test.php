<?php
// Read JSON data from the file
$jsonData = file_get_contents('elements/website_data.json');
$data = json_decode($jsonData, true);
//Loop through the JSON/websites data
foreach ($data['websites']['dashboard'] as $website) {
    $url = $website['url'];
    $title = $website['title'];
    $author = $website['meta']['author'];
    $description = $website['meta']['description'];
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
        <link rel="stylesheet" href="css/layout_design.css" type="text/css">
        <link rel="stylesheet" href="css/dashboard_design.css" type="text/css">
        <link href="lib/lightbox2-2.11.4/dist/css/lightbox.css" rel="stylesheet" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons">

        <!-- YOUR WEBSITE TITLE ==> website_data.json -->
        <title><?php echo $title; ?></title>

        <!-- WEBSITE ICON -->
        <link rel="shortcut icon" href="<?php echo $rootDirectory; ?>images/img_avatar.png"/>

    </head>
<body>
    <!-- NAVIGATION ==> ELEMENTS/ -->
    <div class="tittle-nav"><p><?php echo $title; ?></p></div>
<?php // EDIT IN /ELEMENTS FOLDER
include 'elements/main-navigation.html';
// Set the variable for menu functionality
// Check if the 'page' parameter is set, if not, set it to 'home' by default
$page = $_GET['page'] ?? 'home';

$writeMsg = 'writeMsg';
function writeMsg(): void { echo "active"; }?>

<div class="row">
    <div class="column">
        <a href="?page=home" class="menuItem <?php if ($page == 'home') $writeMsg(); ?>"><p><i style="font-size: 1rem" class="material-icons">house</i> Home Page</p></a>
        <a href="?page=about" class="menuItem <?php if ($page == 'about') $writeMsg(); ?>"><p><i style="font-size: 1rem" class="material-icons">question_mark</i> About Me</p></a>
        <a href="?page=contact" class="menuItem <?php if ($page == 'contact') $writeMsg(); ?>"><p><i style="font-size: 1rem" class="material-icons">alternate_email</i> Contact Us</p></a>
        <a href="?page=posts" class="menuItem <?php if ($page == 'posts') $writeMsg(); ?>"><p><i style="font-size: 1rem" class="material-icons">crop_landscape</i> Posts</p></a>
        <a href="?page=advanced" class="menuItem <?php if ($page == 'advanced') $writeMsg(); ?>"><p><i style="font-size: 1rem" class="material-icons">engineering</i> Advanced</p></a>
        <a href="?page=settings" class="menuItem <?php if ($page == 'settings') $writeMsg(); ?>"><p><i style="font-size: 1rem" class="material-icons">settings</i> Settings</p></a>
        <a href="logout.php" class="menuItem"><p><i style="font-size: 1rem" class="material-icons">logout</i> Log Out</p></a>
    </div>
    <div class="column">
<?php
// PHP logic to display content based on the selected link
switch ($page) {
    case 'home':
        echo '
                    <div class="info-box">
                        <div class="info-title">Home Page</div>
                        <div class="info-description">Home Page Content Management System</div>
                    </div>';
        echo '<div class="content-cms">';
        // There is a space where you should code HTML

        // Read JSON data from the file
        $jsonFilePath = 'elements/website_data.json';
        $jsonData = file_get_contents($jsonFilePath);
        $data = json_decode($jsonData, true);

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            // Handle form submission
            $data['websites']['homepage'][0] = $_POST['websites']['homepage'][0];

            // Encode the array back to JSON and save it to the file
            file_put_contents($jsonFilePath, json_encode($data, JSON_PRETTY_PRINT));
        }

        // Function to generate the form
        function generateForm($data)
        {
            echo '<form class="jsonEditer" method="post">';
            foreach ($data['websites']['homepage'][0] as $key => $value) {
                if (is_array($value)) {
                    if ($key === 'meta') {
                        echo '<div class="grid">';
                        foreach ($value as $metaKey => $metaValue) {
                            if (is_array($metaValue)) {
                                echo '<label>' . $metaKey . '</label><br>';
                                foreach ($metaValue as $keywordIndex => $keyword) {
                                    echo '<input type="text" name="websites[homepage][0][' . $key . '][' . $metaKey . '][' . $keywordIndex . ']" value="' . $keyword . '" />';
                                    echo '<button type="button" onclick="removeKeyword(\'websites[homepage][0][' . $key . '][' . $metaKey . ']\', ' . $keywordIndex . ')">Remove</button><br>';
                                }
                                echo '<button type="button" onclick="addKeyword(\'websites[homepage][0][' . $key . '][' . $metaKey . ']\')">Add Keyword</button><br>';
                            } else {
                                echo '<label>' . $metaKey . '</label>';
                                echo '<input type="text" name="websites[homepage][0][' . $key . '][' . $metaKey . ']" value="' . $metaValue . '" /><br>';
                            }
                        }
                        echo '</div>';
                    } else {
                        // Handle other nested arrays if needed
                    }
                    echo '<div>';
                    if ($key === 'content') {
                        foreach ($value as $metaKey => $metaValue) {
                            if (is_array($metaValue)) {
                                echo '<label>' . $metaKey . '</label><br>';
                                foreach ($metaValue as $keywordIndex => $keyword) {
                                    //echo '<input type="text" name="websites[homepage][0][' . $key . '][' . $metaKey . '][' . $keywordIndex . ']" value="' . $keyword . '" />';
                                    //echo '<button type="button" onclick="removeKeyword(\'websites[homepage][0][' . $key . '][' . $metaKey . ']\', ' . $keywordIndex . ')">Remove</button><br>';
                                }
                                //echo '<button type="button" onclick="addKeyword(\'websites[homepage][0][' . $key . '][' . $metaKey . ']\')">Add Keyword</button><br>';
                            } else {
                                echo '<label>' . $metaKey . '</label>';
                                echo '<input type="text" name="websites[homepage][0][' . $key . '][' . $metaKey . ']" value="' . $metaValue . '" /><br>';
                            }
                        }
                    } else {
                        // Handle other nested arrays if needed
                    }
                    echo '</div>';
                } else {
                    echo '<label>' . $key . '</label>';
                    echo '<input type="text" name="websites[homepage][0][' . $key . ']" value="' . $value . '" /><br>';
                }
            }
            echo '<button type="submit">Submit Changes</button>';
            echo '</form>';
        }
        generateForm($data);
        //END

        echo '<p>This is the place where the magic happens</p>';
        echo '<div class="content-cms-image">';
        echo '<p>This image management dashboard will target a image grid located on homepae.</p>';
        echo '<div>';
        echo '<h1>Image Management Dashboard</h1>';

        if (isset($_POST['action'])) {
            $action = $_POST['action'];

            if ($action === 'add') {
                if (isset($_FILES['file']) && isset($_POST['description'])) {
                    $file = $_FILES['file'];
                    $descriptionImage = $_POST['description']; // Store the description in the variable
                    $target_dir = "images/index-images/";
                    $target_file = $target_dir . basename($file['name']);
                    $imageSize = $file['size'];
                    $imageExtension = pathinfo($file['name'], PATHINFO_EXTENSION);

                    if (move_uploaded_file($file['tmp_name'], $target_file)) {
                        echo "Image uploaded successfully. Description: " . $descriptionImage;

                        // Create an array to store the image data
                        $imageData = [
                            "id" => uniqid(),  // Add a unique ID for each image
                            "filename" => $file['name'],
                            "extension" => $imageExtension,
                            "description" => $descriptionImage,
                            "size" => $imageSize
                        ];

                        // Read the existing JSON file
                        $jsonData = file_get_contents('images.json');
                        $images = json_decode($jsonData, true);

                        // Add the image data to the image array
                        $images['images'][] = $imageData;

                        // Encode the array back to JSON and save it to the file
                        file_put_contents('images.json', json_encode($images, JSON_PRETTY_PRINT));
                    } else {
                        echo "Image upload failed.";
                    }
                }
            } elseif ($action === 'edit') {
                if (isset($_POST['index']) && isset($_POST['description'])) {
                    $index = (int)$_POST['index'];
                    $descriptionImage = $_POST['description'];

                    // Read the existing JSON file
                    $jsonData = file_get_contents('images.json');
                    $images = json_decode($jsonData, true);

                    // Update the specific image data
                    $images['images'][$index]['description'] = $descriptionImage;

                    if ($_FILES['file']['error'] === UPLOAD_ERR_OK) {
                        $file = $_FILES['file'];
                        $target_dir = "images/index-images/";
                        $target_file = $target_dir . basename($file['name']);
                        $imageSize = $file['size'];
                        $imageExtension = pathinfo($file['name'], PATHINFO_EXTENSION);

                        if (move_uploaded_file($file['tmp_name'], $target_file)) {
                            // Update the image data with the new information
                            $imageData = [
                                "filename" => $file['name'],
                                "extension" => $imageExtension,
                                "description" => $descriptionImage,
                                "size" => $imageSize
                            ];

                            // Update the specific image data
                            $images['images'][$index] = $imageData;

                            // Encode the array back to JSON and save it to the file
                            file_put_contents('images.json', json_encode($images, JSON_PRETTY_PRINT));
                            echo "Image edited successfully. Description: " . $descriptionImage;
                        } else {
                            echo "Image edit failed.";
                        }
                    } else {
                        // Encode the array back to JSON and save it to the file
                        file_put_contents('images.json', json_encode($images, JSON_PRETTY_PRINT));
                        echo "Description edited successfully. Description: " . $descriptionImage;
                    }
                }
            } elseif ($action === 'remove') {
                if (isset($_POST['id'])) {
                    $id = $_POST['id'];

                    // Read the existing JSON file
                    $jsonData = file_get_contents('images.json');
                    $images = json_decode($jsonData, true);

                    // Find the image with the matching ID and remove it
                    foreach ($images['images'] as $index => $imageData) {
                        if ($imageData['id'] === $id) {
                            // Remove the image data at the specified index
                            array_splice($images['images'], $index, 1);

                            // Encode the array back to JSON and save it to the file
                            file_put_contents('images.json', json_encode($images, JSON_PRETTY_PRINT));

                            // Remove image file from the directory (optional)
                            $imageDir = "images/index-images/";
                            $filename = $imageData['filename'];
                            if (is_file($imageDir . $filename)) {
                                unlink($imageDir . $filename);
                            }

                            break;
                        }
                    }
                }
            }

        }
        echo '<div class="submit-img-form imgUploadFlex">';
        echo '<form method="post" enctype="multipart/form-data">';
        echo '<input type="hidden" name="action" value="add">';
        echo '<label class="customImgUpload" for="imageUpload2"> <p>Select .png</p>';
        echo '<input id="imageUpload2" type="file" name="file" accept="image/*">';
        echo '</label>';
        echo '<input type="text" name="description" placeholder="Description">';
        echo '<button type="submit">Upload Image</button>';
        echo '</form>';
        echo '</div>';
        echo '<input type="text" id="myInput" onkeyup="filterImages()" placeholder="Search for images...">';
        echo '<ul id="myUL">';

        $jsonData = file_get_contents('images.json');
        $images = json_decode($jsonData, true);

        if (isset($images['images'])) {
            foreach ($images['images'] as $index => $imageData) {
                $filename = $imageData['filename'];
                $extension = $imageData['extension'];
                $description = $imageData['description'];
                $sizeMB = round($imageData['size'] / (1024 * 1024), 2);
                $imagePath = 'images/index-images/' . $filename;
                echo '<div id="searchitem">';

                echo '<li>';
                echo '<div>';
                echo '<a data-lightbox="' . $filename . '" href="' . $imagePath . '"><img src="' . $imagePath . '" alt="' . $filename . '"></a>';
                echo '</div>';
                echo '<div>';
                echo '<p class="image-filename">Filename: ' . $filename . '</p>';
                // echo '<p>Extension: ' . $extension . '</p>';
                echo '<p class="text-limit-50 image-description">Description: ' . $description . '</p>';
                echo '<p class="image-size">Size: ' . $sizeMB . 'MB</p>';
                echo '</div>';

                // Edit button for each image
                echo '<div class="submit-img-form imgUploadFlex">';
                echo '<form method="post" enctype="multipart/form-data">';
                echo '<input type="hidden" name="action" value="edit">';
                echo '<input type="hidden" name="index" value="' . $index . '">';
                echo '<label class="customImgUpload" for="imageUpload"> <p>Select .png</p>';
                echo '<input id="imageUpload" type="file" name="file" accept="image/*">';
                echo '</label>';
                echo '<input type="text" name="description" maxlength="150" minlength="4" placeholder="Edit Description">';

                echo '<button type="submit">Edit Image</button>';
                echo '</form>';
                echo '</div>';

                // Remove button for each image
                echo '<div class=" BtnFullSize submit-img-form">';
                echo '<form method="post">';
                echo '<input type="hidden" name="action" value="remove">';
                echo '<input type="hidden" name="id" value="' . $imageData['id'] . '">';  // Add the image ID here
                echo '<button type="submit">Remove Image</button>';
                echo '</form>';

                echo '</div>';

                echo '</li>';

                echo '</div>';
            }
        }
        echo '</ul>';
        if (isset($_POST['action']) && $_POST['action'] === 'delete_all') {
            // Clear the images in the JSON file
            $images = ['images' => []];
            file_put_contents('images.json', json_encode($images, JSON_PRETTY_PRINT));

            // Remove image files from the directory (optional)
            $imageDir = "images/index-images/";
            if (is_dir($imageDir)) {
                $files = scandir($imageDir);
                foreach ($files as $file) {
                    if ($file != "." && $file != "..") {
                        unlink($imageDir . $file);
                    }
                }
            }
        }
        echo '<form method="post">';
        echo '<input type="hidden" name="action" value="delete_all">';
        echo '<button class="removeBtn" type="submit">DELETE ALL IMAGES</button>';
        echo '</form>';
        echo '<br/><br/><br/>';
        echo '</div>';
        echo '</div>';

        echo '</div>';

        break;
    case 'about':
        echo '<h2>About Us</h2>';
        echo '<p>Learn more about our company.</p>';
        break;
    case 'contact':
        echo '<h2>Contact Us</h2>';
        echo '<p>Contact information goes here.</p>';
        break;
    default:
        echo '<h2>Page Not Found</h2>';
        echo '<p>The requested page does not exist.</p>';
}
?>
    </div>
</div>

        <?php include 'elements/main-footer.html'; ?>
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
    <script>
        function filterImages() {
            var input, filter, ul, li, descriptions, filenames, sizes, i, txtValue;
            input = document.getElementById('myInput');
            filter = input.value.toUpperCase();
            ul = document.getElementById("myUL");
            li = ul.getElementsByTagName('li');
            descriptions = document.getElementsByClassName("image-description");
            filenames = document.getElementsByClassName("image-filename");
            sizes = document.getElementsByClassName("image-size");

            for (i = 0; i < descriptions.length; i++) {
                txtValue = descriptions[i].textContent || descriptions[i].innerText;
                var filenameValue = filenames[i].textContent || filenames[i].innerText;
                var sizeValue = sizes[i].textContent || sizes[i].innerText;

                if (
                    txtValue.toUpperCase().indexOf(filter) > -1 ||
                    filenameValue.toUpperCase().indexOf(filter) > -1 ||
                    sizeValue.toUpperCase().indexOf(filter) > -1
                ) {
                    li[i].style.display = "";
                } else {
                    li[i].style.display = "none";
                }
            }
        }
    </script>
    <script>
        function removeKeyword(arrayName, index) {
            document.getElementsByName(arrayName + '[' + index + ']')[0].remove();
        }

        function addKeyword(arrayName) {
            var input = document.createElement("input");
            input.type = "text";
            input.name = arrayName + '[' + Date.now() + ']';
            input.placeholder = "New Keyword";
            document.querySelector('form').appendChild(input);
        }
    </script>


</body>
</html>
