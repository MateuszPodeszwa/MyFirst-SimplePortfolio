<?php
session_start();

// Unset and destroy the session
session_unset();
session_destroy();

// Redirect the user to the login page after logout
header("Location: login.php");
exit;
?>
