<?php
session_start();
if (!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit;
}
require 'db.php';

$id = (int)($_GET['id'] ?? 0);
$stmt = $pdo->prepare("SELECT * FROM news WHERE id = ?");
$stmt->execute([$id]);
$news = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$news) {
    die("News article not found.");
}

// Handle deleting a single image from the gallery
if (isset($_GET['delete_img'])) {
    $imgId = (int)$_GET['delete_img'];
    $imgStmt = $pdo->prepare("SELECT image_path FROM news_images WHERE id = ? AND news_id = ?");
    $imgStmt->execute([$imgId, $id]);
    $img = $imgStmt->fetch(PDO::FETCH_ASSOC);

    if ($img) {
        if (file_exists($img['image_path'])) {
            unlink($img['image_path']);
        }
        $pdo->prepare("DELETE FROM news_images WHERE id = ?")->execute([$imgId]);
    }
    header("Location: edit_news.php?id=$id");
    exit;
}

// Fetch existing images
$imgStmt = $pdo->prepare("SELECT * FROM news_images WHERE news_id = ?");
$imgStmt->execute([$id]);
$images = $imgStmt->fetchAll(PDO::FETCH_ASSOC);

$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $title = trim($_POST['title']);
    $content = trim($_POST['content']);
    $files = $_FILES['gallery'];
    $newCount = !empty($files['name'][0]) ? count($files['name']) : 0;

    if (count($images) + $newCount > 10) {
        $remaining = 10 - count($images);
        $message = "You already have " . count($images) . " photos. You can only add $remaining more.";
    } else {
        // Update text
        $pdo->prepare("UPDATE news SET title = ?, content = ? WHERE id = ?")
            ->execute([$title, $content, $id]);

        // Upload any new images
        $allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        for ($i = 0; $i < $newCount; $i++) {
            if ($files['error'][$i] === UPLOAD_ERR_OK && in_array($files['type'][$i], $allowedTypes)) {
                $ext = pathinfo($files['name'][$i], PATHINFO_EXTENSION);
                $targetPath = 'uploads/' . uniqid('news_') . '.' . $ext;
                if (move_uploaded_file($files['tmp_name'][$i], $targetPath)) {
                    $pdo->prepare("INSERT INTO news_images (news_id, image_path) VALUES (?, ?)")
                        ->execute([$id, $targetPath]);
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
<head><title>Edit News</title></head>
<body style="font-family: Arial; max-width: 700px; margin: 40px auto;">
    <h2>Edit News</h2>
    <p><a href="dashboard.php">&larr; Back to Dashboard</a></p>
    <?php if ($message) echo "<p style='color:red;'>$message</p>"; ?>

    <form method="POST" enctype="multipart/form-data">
        <label>News Title:</label><br>
        <input type="text" name="title" value="<?= htmlspecialchars($news['title']) ?>" required style="width:100%; padding:8px;"><br><br>

        <label>News Content:</label><br>
        <textarea name="content" rows="6" required style="width:100%; padding:8px;"><?= htmlspecialchars($news['content']) ?></textarea><br><br>

        <label>Add More Photos (<?= count($images) ?> / 10 used):</label><br>
        <input type="file" name="gallery[]" accept="image/*" multiple><br><br>

        <button type="submit" style="padding:10px 20px;">Save Changes</button>
    </form>

    <h3>Current Gallery</h3>
    <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <?php foreach ($images as $img): ?>
            <div style="text-align:center;">
                <img src="<?= htmlspecialchars($img['image_path']) ?>" width="120" height="90" style="object-fit:cover; display:block;">
                <a href="edit_news.php?id=<?= $id ?>&delete_img=<?= $img['id'] ?>" onclick="return confirm('Remove this photo?');" style="color:red; font-size:12px;">Remove</a>
            </div>
        <?php endforeach; ?>
    </div>
</body>
</html>