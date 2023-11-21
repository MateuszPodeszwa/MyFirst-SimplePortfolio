<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require 'lib/PHPMailer-6.8.1/src/PHPMailer.php';
require 'lib/PHPMailer-6.8.1/src/SMTP.php';
require 'lib/PHPMailer-6.8.1/src/Exception.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST["name"];
    $email = $_POST["email"];
    $message = $_POST["message"];

    // Initialize PHPMailer
    $mail = new PHPMailer(true);

    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host = 'smtp.example.com'; // Replace with your SMTP server
        $mail->SMTPAuth = true;
        $mail->Username = 'your-username';
        $mail->Password = 'your-password';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587; // Use the appropriate port for your SMTP server

        // Sender and recipient
        $mail->setFrom($email, $name);
        $mail->addAddress('example@example.com'); // Replace with your recipient's email

        // Email content
        $mail->isHTML(false);
        $mail->Subject = 'Contact Form Submission';
        $mail->Body = "Name: $name\n\nEmail: $email\n\nMessage:\n$message";

        // Send email
        $mail->send();
        echo "Thank you for your message. We will get back to you soon.";
    } catch (Exception $e) {
        echo "Sorry, there was an error sending your message. Please try again later.";
    }
} else {
    // Handle invalid requests (GET requests, direct access to this script, etc.)
    echo "Invalid request.";
}
?>
