<?php
$to = "your_personal_email@example.com"; // Enter your personal email to receive test
$subject = "WIT Solapur - PHP Mail Test";
$message = "Hello! If you received this email, PHP mail() is configured correctly in XAMPP!";
$headers = "From: your_email@gmail.com\r\n" .
           "Reply-To: your_email@gmail.com\r\n" .
           "X-Mailer: PHP/" . phpversion();

if (mail($to, $subject, $message, $headers)) {
    echo "<h2 style='color: green;'>✅ Email sent successfully to $to! Check your inbox/spam folder.</h2>";
} else {
    echo "<h2 style='color: red;'>❌ Failed to send email. Check C:\\xampp\\sendmail\\error.log for details.</h2>";
}