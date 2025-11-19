<?php
$host = "localhost";
$user = "root";
$pass = "";
$db   = "feedback"; 

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die("Failed to connect to DB: " . mysqli_connect_error());
}
?>