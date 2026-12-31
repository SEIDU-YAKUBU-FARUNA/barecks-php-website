<?php
session_start();
if (!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit;
}
require 'db.php';

$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title']);
    $content = trim($_POST['content']);
    $files = $_FILES['gallery'];

    // Count how many files were actually selected
    $uploadedCount = !empty($files['name'][0]) ? count($files['name']) : 0;

    if ($uploadedCount > 10) {
        $message = "Error: You can only upload up to 10 pictures per news post.";
    } else {
        // 1. Insert the news text first
        $stmt = $pdo->prepare("INSERT INTO news (title, content) VALUES (?, ?)");
        $stmt->execute([$title, $content]);
        $news_id = $pdo->lastInsertId();

        // 2. Upload each selected image
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

        for ($i = 0; $i < $uploadedCount; $i++) {
            if ($files['error'][$i] === UPLOAD_ERR_OK && in_array($files['type'][$i], $allowedTypes)) {
                $ext = pathinfo($files['name'][$i], PATHINFO_EXTENSION);
                $newName = uniqid('news_') . '.' . $ext;
                $targetPath = 'uploads/' . $newName;

                if (move_uploaded_file($files['tmp_name'][$i], $targetPath)) {
                    $imgStmt = $pdo->prepare("INSERT INTO news_images (news_id, image_path) VALUES (?, ?)");
                    $imgStmt->execute([$news_id, $targetPath]);
                }
            }
        }

        header("Location: dashboard.php");
        exit;
    }
}
?>
<!DOCTYPE html>
<html>
<head><title>Publish News</title></head>
<body style="font-family: Arial; max-width: 700px; margin: 40px auto;">
    <h2>Publish News</h2>
    <p><a href="dashboard.php">&larr; Back to Dashboard</a></p>
    <?php if ($message) echo "<p style='color:red;'>$message</p>"; ?>

    <form method="POST" enctype="multipart/form-data">
        <label>News Title:</label><br>
        <input type="text" name="title" required style="width:100%; padding:8px;"><br><br>

        <label>News Content:</label><br>
        <textarea name="content" rows="6" required style="width:100%; padding:8px;"></textarea><br><br>

        <label>Gallery Pictures (Max 10):</label><br>
        <input type="file" name="gallery[]" accept="image/*" multiple><br><br>

        <button type="submit" style="padding:10px 20px;">Publish</button>
    </form>
</body>
</html>