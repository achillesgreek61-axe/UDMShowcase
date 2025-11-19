<?php
include('./connect.php');

if (!$conn) {
    die("Database connection failed: " . mysqli_connect_error());
}
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = $_POST["name"] ?? '';
    $ycomment = $_POST["ycomment"] ?? '';
    $email = $_POST["email"] ?? '';


    $sql = "INSERT INTO users (name, ycomment, email) VALUES (?, ?, ?)";

    $stmt = mysqli_prepare($conn, $sql);

    if ($stmt) {

        mysqli_stmt_bind_param($stmt, "sss", $name, $ycomment, $email);

        if (mysqli_stmt_execute($stmt)) {

            echo "<script>
                alert('Thank you for your feedback!');
                window.location.href='index.php';
            </script>";
        } else {

            echo "Error executing statement: " . mysqli_stmt_error($stmt);
        }


        mysqli_stmt_close($stmt);
    } else {

        echo "Error preparing statement: " . mysqli_error($conn);
    }
}

mysqli_close($conn);
?>