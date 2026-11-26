<?php
// Receives the contact form data from the Angular app and sends it to my inbox by email.
// Only works on a web server with PHP (not with "ng serve").

header('Content-Type: application/json; charset=utf-8');

// Contact messages are sent to this address
$recipient = 'michelle.reuter1998@web.de';

// TODO: Replace with an email address of the domain your website runs on
//       (e.g. contact@your-domain.com). If you use your web.de address here,
//       web.de will most likely reject the mail or put it into spam.
$sender = 'kontakt@DEINE-DOMAIN.de';

// Only accept POST requests (that is how the form sends its data)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false]);
    exit;
}

// Read the JSON sent by the form and turn it into an array
$data = json_decode(file_get_contents('php://input'), true);

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$message = trim($data['message'] ?? '');

// Check the input again here, because someone could call this file without using the form
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($message) < 10) {
    http_response_code(400);
    echo json_encode(['success' => false]);
    exit;
}

// htmlspecialchars prevents anyone from sneaking their own HTML code into the mail
$safeName = htmlspecialchars($name);
$safeEmail = htmlspecialchars($email);
$safeMessage = nl2br(htmlspecialchars($message));

$subject = 'Website Contact Form';

$body = "<strong>Name:</strong> $safeName<br>"
    . "<strong>Email:</strong> $safeEmail<br><br>"
    . "<strong>Message:</strong><br>$safeMessage";

// "Reply-To" means: when you click "reply" in your inbox, the answer goes to the visitor
$headers = "MIME-Version: 1.0\r\n"
    . "Content-type: text/html; charset=utf-8\r\n"
    . "From: Website Contact <$sender>\r\n"
    . "Reply-To: $email";

if (mail($recipient, $subject, $body, $headers)) {
    echo json_encode(['success' => true]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false]);
}
