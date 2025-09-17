<?php
session_start();
$conn = new mysqli('localhost', 'root', '', 'story_users');
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];
    echo "Username: $username<br>Password: $password<br>";
    $stmt = $conn->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();
    echo "Number of rows: " . $result->num_rows . "<br>";

    $user = $result->fetch_assoc();
    print_r($user);
    if ($user && password_verify($password, $user['password'])) {
        $_SESSION['username'] = $username;
        echo "<script>window.location.href='index.html';</script>";
    } else {
        echo "<script>alert('Invalid username or password.'); window.location.href='login2.html';</script>";
    }

    $stmt->close();
    $conn->close();
}
?>
