<?php
$mysqli = new mysqli("localhost", "root", "", "yeezyteaghi");

// Verifică conexiunea
if ($mysqli->connect_error) {
    die("Connection failed: " . $mysqli->connect_error);
}

// Create (adaugă produs)
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST['add_product'])) {
    $name = $_POST['name'];
    $price = $_POST['price'];
    $description = $_POST['description'];
    $category = $_POST['category'];
    $image = $_POST['image'];

    $stmt = $mysqli->prepare("INSERT INTO products (name, price, description, category, image) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sdsss", $name, $price, $description, $category, $image);
    $stmt->execute();
    $stmt->close();
}

// Read (afișează produse)
$result = $mysqli->query("SELECT * FROM products");

?>

<!-- HTML pentru afișarea produselor -->
<table>
    <tr>
        <th>ID</th>
        <th>Nume</th>
        <th>Preț</th>
        <th>Descriere</th>
        <th>Categorie</th>
        <th>Imagine</th>
        <th>Acțiuni</th>
    </tr>
    <?php while ($row = $result->fetch_assoc()): ?>
        <tr>
            <td><?= $row['id'] ?></td>
            <td><?= $row['name'] ?></td>
            <td><?= $row['price'] ?></td>
            <td><?= $row['description'] ?></td>
            <td><?= $row['category'] ?></td>
            <td><img src="<?= $row['image'] ?>" width="50"></td>
            <td>
                <a href="edit_product.php?id=<?= $row['id'] ?>">Edit</a>
                <a href="delete_product.php?id=<?= $row['id'] ?>">Delete</a>
            </td>
        </tr>
    <?php endwhile; ?>
</table>
