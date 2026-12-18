<?php
header("Content-Type: application/xml; charset=utf-8");

$path = $_SERVER['REQUEST_URI'];
$path = preg_replace('#^/sitemap#', '/myvideo-sitemap', $path);

$apiBase = 'https://api.myvideoinvites.com/api';

$url = $apiBase . $path;
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
// Execute and get response
$response = curl_exec($ch);
// Error check
if (curl_errno($ch)) {
    echo "Error: " . curl_error($ch);
} else {
    echo $response;
}
curl_close($ch);

?>