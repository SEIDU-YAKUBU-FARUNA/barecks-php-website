<?php
session_start();
if (!isset($_SESSION['admin_id'])) {
    header("Location: login.php");
    exit;
}
require 'db.php';

$id = (int)($_GET['id'] ?? 0);

// Remove physical image files from uploads folder
$imgStmt = $pdo->prepare("SELECT image_path FROM news_images WHERE news_id = ?");
$imgStmt->execute([$id]);
foreach ($imgStmt->fetchAll(PDO::FETCH_ASSOC) as $img) {
    if (file_exists($img['image_path'])) {
        unlink($img['image_path']);
    }
}

// Delete the news post (database cascade deletes news_images rows)
$pdo->prepare("DELETE FROM news WHERE id = ?")->execute([$id]);

header("Location: dashboard.php");
exit;
?>