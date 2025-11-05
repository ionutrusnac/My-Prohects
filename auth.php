<?php
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['register'])) {
    $nickname = $_POST['nickname'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

    $stmt = $mysqli->prepare("INSERT INTO users (nickname, password) VALUES (?, ?)");
    $stmt->bind_param("ss", $nickname, $password);
    $stmt->execute();
    $stmt->close();
    echo "Account created!";
}
?>
<?php
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['login'])) {
    $nickname = $_POST['nickname'];
    $password = $_POST['password'];

    $stmt = $mysqli->prepare("SELECT password FROM users WHERE nickname = ?");
    $stmt->bind_param("s", $nickname);
    $stmt->execute();
    $stmt->bind_result($hashed_password);
    $stmt->fetch();

    if (password_verify($password, $hashed_password)) {
        echo "Logged in!";
        // Redirecționează utilizatorul sau setează o sesiune
    } else {
        echo "Invalid credentials!";
    }
    $stmt->close();
}
?>
