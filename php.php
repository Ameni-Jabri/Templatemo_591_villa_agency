<?php
$secretKey = "6Le2pXIqAAAAAHqZR1_OSYaVkQc7_eJUio3QDTa8";
$responseKey = $_POST['g-recaptcha-response'];
$userIP = $_SERVER['REMOTE_ADDR'];
$url = "https://www.google.com/recaptcha/api/siteverify?secret=$secretKey&response=$responseKey&remoteip=$userIP";

$response = file_get_contents($url);
$responseKeys = json_decode($response, true);
if(intval($responseKeys["success"]) !== 1) {
    // Handle error
} else {
    // Process the form
}

?>
