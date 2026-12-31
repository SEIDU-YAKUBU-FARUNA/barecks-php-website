<?php
// Runs at container start: creates the tables and the admin account.
declare(strict_types=1);

for ($try = 1; ; $try++) {
    try {
        $pdo = new PDO(
            sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', getenv('DB_HOST') ?: '127.0.0.1', getenv('DB_NAME') ?: 'news_db'),
            getenv('DB_USER') ?: 'root',
            getenv('DB_PASS') ?: '',
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
        );
        break;
    } catch (PDOException $e) {
        if ($try >= 30) {
            fwrite(STDERR, "Database not reachable: {$e->getMessage()}\n");
            exit(0); // Still serve the site; the API reports the database error.
        }
        sleep(2);
    }
}

$pdo->exec('CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
)');
$pdo->exec("CREATE TABLE IF NOT EXISTS news (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT NULL,
    content MEDIUMTEXT NOT NULL,
    category VARCHAR(100) NOT NULL DEFAULT 'ECN Update',
    external_url VARCHAR(500) NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'published',
    links_json TEXT NULL,
    cover_image VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
)");
$pdo->exec('CREATE TABLE IF NOT EXISTS news_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    news_id INT NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    caption VARCHAR(255) NULL,
    FOREIGN KEY (news_id) REFERENCES news(id) ON DELETE CASCADE
)');

$username = trim((string)getenv('ADMIN_USERNAME'));
$password = (string)getenv('ADMIN_PASSWORD');
if ($username === '' || $password === '') {
    fwrite(STDERR, "ADMIN_USERNAME or ADMIN_PASSWORD is missing: no admin account created.\n");
    exit(0);
}
// Changing ADMIN_PASSWORD and redeploying changes the login.
$pdo->prepare('INSERT INTO admins (username, password) VALUES (?, ?)
    ON DUPLICATE KEY UPDATE password = VALUES(password)')
    ->execute([$username, password_hash($password, PASSWORD_DEFAULT)]);
echo "Admin account ready.\n";
