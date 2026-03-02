<?php
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $email    = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_BCRYPT);

    $stmt = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $username, $email, $password);

    if ($stmt->execute()) {
        echo "✅ Registration successful! <a href='login.html'>Login here</a>";
        // OR you can redirect directly:
        // header("Location: login.html");
        // exit();
    } else {
        echo "❌ Error: " . $stmt->error;
    }

    $stmt->close();
}
?>
