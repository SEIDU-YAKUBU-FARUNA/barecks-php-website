<?php
session_start();
if (!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit;
}
require 'db.php';

$stmt = $pdo->query("
    SELECT news.*, COUNT(news_images.id) AS image_count
    FROM news
    LEFT JOIN news_images ON news.id = news_images.news_id
    GROUP BY news.id
    ORDER BY news.created_at DESC
");
$newsList = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html>
<head><title>News Dashboard</title></head>
<body style="font-family: Arial; max-width: 900px; margin: 40px auto;">
    <h2>Welcome, <?= htmlspecialchars($_SESSION['admin_username']) ?></h2>
    <p>
        <a href="add_news.php">+ Publish New Article</a> |
        <a href="logout.php">Logout</a>
    </p>
    <table border="1" cellpadding="10" cellspacing="0" width="100%">
        <tr>
            <th>Title</th>
            <th>Gallery Photos</th>
            <th>Date</th>
            <th>Actions</th>
        </tr>
        <?php foreach ($newsList as $item): ?>
        <tr>
            <td><?= htmlspecialchars($item['title']) ?></td>
            <td><?= $item['image_count'] ?> / 10</td>
            <td><?= $item['created_at'] ?></td>
            <td>
                <a href="edit_news.php?id=<?= $item['id'] ?>">Edit</a> |
                <a href="delete_news.php?id=<?= $item['id'] ?>" onclick="return confirm('Delete this news and all its photos?');">Delete</a>
            </td>
        </tr>
        <?php endforeach; ?>
    </table>
</body>
</html>