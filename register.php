<?php
session_start();
$conn = new mysqli('localhost', 'root', '', 'story_users');
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);
    echo "Username: $username<br>Email: $email<br>";
    $stmt = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $username, $email, $password);

    if ($stmt->execute()) {
        echo "<script>alert('Registration successful! Please login.'); window.location.href='login2.html';</script>";
    } else {
        echo "<script>alert('Username already exists. Try a different one.'); window.location.href='register.html';</script>";
    }

    $stmt->close();
    $conn->close();
}
?>
