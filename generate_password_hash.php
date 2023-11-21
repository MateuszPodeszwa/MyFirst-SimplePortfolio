<?php
// Define the password you want to hash
$password = "password";
$password = $newPassword;

//If you forget your password, just comment the $password = $newPassword; in the browser go to yourwebsite.com/generate_password.hash.php so your password will be back to original password, and uncomment the $password = $newPassword;

// Define the algorithm you want to use (e.g., PASSWORD_BCRYPT)
$algorithm = PASSWORD_BCRYPT;

// Define the options for the hashing algorithm
$options = [
    // For PASSWORD_BCRYPT, you can specify the cost (default is 10)
    'cost' => 12, // You can adjust the cost factor as needed
];

// Generate the hashed password
$hashedPassword = password_hash($password, $algorithm, $options);

// Store the hashed password in credentials.php
$credentialsFile = 'credentials.php';
$credentialsContent = "<?php\n";
$credentialsContent .= '$validUsername = "admin";' . "\n";
$credentialsContent .= '$validPassword = ' . var_export($hashedPassword, true) . ";\n";
$credentialsContent .= "?>";

// Write the content to credentials.php
file_put_contents($credentialsFile, $credentialsContent);

// Print a success message
echo "Password hash generated and saved to credentials.php.\n";
?>
