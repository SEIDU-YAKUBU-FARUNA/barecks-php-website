<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

$username = trim(env_value('ADMIN_USERNAME', ''));
$plainPassword = env_value('ADMIN_PASSWORD', '');

if ($username === '' || $plainPassword === '') {
    exit("Set ADMIN_USERNAME and ADMIN_PASSWORD in .env before running this script.\n");
}

$passwordHash = password_hash($plainPassword, PASSWORD_DEFAULT);

$stmt = $pdo->prepare('INSERT IGNORE INTO admins (username, password) VALUES (?, ?)');
$stmt->execute([$username, $passwordHash]);

echo 'Admin seed completed for user: ' . htmlspecialchars($username, ENT_QUOTES, 'UTF-8') . "<br>\n";
echo "Delete this file immediately after verifying your login.\n";