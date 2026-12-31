<?php
declare(strict_types=1);

require_once __DIR__ . '/db.php';

const MAX_COVER_PHOTOS = 1;
const MAX_GALLERY_PHOTOS = 9;
const MAX_TOTAL_PHOTOS = MAX_COVER_PHOTOS + MAX_GALLERY_PHOTOS;

$apiSecret = env_value('API_SECRET', '');
if ($apiSecret === '') {
    $apiSecret = hash('sha256', __FILE__ . '|' . (env_value('DB_NAME', 'news_db')));
}
define('API_SECRET', $apiSecret);

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4173',
    'http://127.0.0.1:4173',
    'http://localhost',
    'http://127.0.0.1',
];

if ($origin !== '' && in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_SLASHES);
    exit;
}

function b64url_encode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function b64url_decode(string $data): string {
    return base64_decode(strtr($data, '-_', '+/')) ?: '';
}

function make_token(int $adminId, string $username): string {
    $header = b64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $payload = b64url_encode(json_encode([
        'sub' => $adminId,
        'username' => $username,
        'exp' => time() + 86400,
    ]));
    $sig = b64url_encode(hash_hmac('sha256', "$header.$payload", API_SECRET, true));
    return "$header.$payload.$sig";
}

function verify_token(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    [$header, $payload, $sig] = $parts;
    $expected = b64url_encode(hash_hmac('sha256', "$header.$payload", API_SECRET, true));
    if (!hash_equals($expected, $sig)) return null;
    $claims = json_decode(b64url_decode($payload), true);
    if (!is_array($claims) || (($claims['exp'] ?? 0) < time())) return null;
    return $claims;
}

function require_admin(): void {
    if (!empty($_SESSION['admin_id'])) {
        return;
    }

    $headers = function_exists('getallheaders') ? getallheaders() : [];
    $auth = $headers['Authorization'] ?? $headers['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '');
    if (preg_match('/Bearer\s+(.+)/i', $auth, $m)) {
        $claims = verify_token(trim($m[1]));
        if ($claims && !empty($claims['sub'])) {
            $_SESSION['admin_id'] = (int)$claims['sub'];
            $_SESSION['admin_username'] = (string)($claims['username'] ?? 'admin');
            return;
        }
    }

    respond(401, ['error' => 'Unauthorized. Please log in again.']);
}

function upload_url(string $relativePath): string {
    $clean = ltrim(str_replace('\\', '/', $relativePath), '/');
    return '/barecks-api/news_app/' . $clean;
}

function unlink_upload(?string $relativePath): void {
    if (!$relativePath) return;
    $clean = ltrim(str_replace('\\', '/', $relativePath), '/');
    $baseDir = realpath(__DIR__);
    $fullPath = realpath(__DIR__ . '/' . $clean);
    if ($baseDir && $fullPath && str_starts_with($fullPath, $baseDir) && is_file($fullPath)) {
        @unlink($fullPath);
    }
}

function has_column(PDO $pdo, string $table, string $column): bool {
    if (!preg_match('/^[a-zA-Z0-9_]+$/', $table) || !preg_match('/^[a-zA-Z0-9_]+$/', $column)) {
        return false;
    }
    $stmt = $pdo->prepare("SHOW COLUMNS FROM `$table` LIKE ?");
    $stmt->execute([$column]);
    return (bool)$stmt->fetch();
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$route = trim((string)($_GET['route'] ?? ''), '/');
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

// 1. POST api.php?route=admin/login
if ($method === 'POST' && $route === 'admin/login') {
    $raw = file_get_contents('php://input') ?: '{}';
    $input = json_decode($raw, true);
    if (!is_array($input)) {
        $input = $_POST;
    }

    $username = trim((string)($input['username'] ?? ''));
    $password = (string)($input['password'] ?? '');

    if ($username === '' || $password === '') {
        respond(400, ['error' => 'Username and password are required.']);
    }

    $stmt = $pdo->prepare('SELECT id, username, password FROM admins WHERE username = ? LIMIT 1');
    $stmt->execute([$username]);
    $admin = $stmt->fetch();

    if (!$admin || !password_verify($password, (string)$admin['password'])) {
        respond(401, ['error' => 'Invalid username or password.']);
    }

    session_regenerate_id(true);
    $_SESSION['admin_id'] = (int)$admin['id'];
    $_SESSION['admin_username'] = (string)$admin['username'];

    $token = make_token((int)$admin['id'], (string)$admin['username']);
    respond(200, [
        'token' => $token,
        'username' => $admin['username'],
    ]);
}

// 2. GET api.php?route=news
if ($method === 'GET' && $route === 'news') {
    $includeDrafts = !empty($_GET['include_drafts']);
    $hasStatusCol = has_column($pdo, 'news', 'status');
    $hasSummaryCol = has_column($pdo, 'news', 'summary');
    $hasCategoryCol = has_column($pdo, 'news', 'category');
    $hasExternalCol = has_column($pdo, 'news', 'external_url');
    $hasLinksCol = has_column($pdo, 'news', 'links_json');
    $hasCoverCol = has_column($pdo, 'news', 'cover_image');
    $hasCaptionCol = has_column($pdo, 'news_images', 'caption');

    if ($includeDrafts) {
        require_admin();
        $stmt = $pdo->query('SELECT * FROM news ORDER BY created_at DESC, id DESC');
    } elseif ($hasStatusCol) {
        $stmt = $pdo->prepare("SELECT * FROM news WHERE status = 'published' ORDER BY created_at DESC, id DESC");
        $stmt->execute();
    } else {
        $stmt = $pdo->query('SELECT * FROM news ORDER BY created_at DESC, id DESC');
    }

    $rows = $stmt->fetchAll();
    $captionSelect = $hasCaptionCol ? ', caption' : '';
    $imgStmt = $pdo->prepare("SELECT id, news_id, image_path{$captionSelect} FROM news_images WHERE news_id = ? ORDER BY id ASC LIMIT " . MAX_GALLERY_PHOTOS);

    $articles = [];
    foreach ($rows as $row) {
        $newsId = (int)$row['id'];
        $imgStmt->execute([$newsId]);
        $galleryRows = $imgStmt->fetchAll();

        $gallery = [];
        foreach ($galleryRows as $g) {
            $path = (string)$g['image_path'];
            $gallery[] = [
                'id' => (int)$g['id'],
                'news_id' => (int)$g['news_id'],
                'image_path' => str_starts_with($path, 'http') || str_starts_with($path, '/') ? $path : upload_url($path),
                'caption' => $hasCaptionCol ? (string)($g['caption'] ?? '') : '',
            ];
        }

        $coverRaw = $hasCoverCol ? (string)($row['cover_image'] ?? '') : '';
        $coverUrl = $coverRaw === ''
            ? ''
            : (str_starts_with($coverRaw, 'http') || str_starts_with($coverRaw, '/') ? $coverRaw : upload_url($coverRaw));

        $links = [];
        if ($hasLinksCol && !empty($row['links_json'])) {
            $decoded = json_decode((string)$row['links_json'], true);
            if (is_array($decoded)) {
                $links = $decoded;
            }
        }

        $articles[] = [
            'id' => $newsId,
            'title' => (string)$row['title'],
            'summary' => $hasSummaryCol ? (string)($row['summary'] ?? '') : '',
            'content' => (string)$row['content'],
            'category' => $hasCategoryCol ? (string)($row['category'] ?? 'ECN Update') : 'ECN Update',
            'external_url' => $hasExternalCol ? (string)($row['external_url'] ?? '') : '',
            'status' => $hasStatusCol ? (string)($row['status'] ?? 'published') : 'published',
            'links' => $links,
            'cover_image' => $coverUrl,
            'gallery' => $gallery,
            'created_at' => (string)($row['created_at'] ?? ''),
        ];
    }

    respond(200, ['articles' => $articles]);
}

// 3. POST api.php?route=news  OR  POST api.php?route=news&id=123
if ($method === 'POST' && $route === 'news') {
    require_admin();

    $title = trim((string)($_POST['title'] ?? ''));
    $summary = trim((string)($_POST['summary'] ?? ''));
    $content = trim((string)($_POST['content'] ?? ''));
    $category = trim((string)($_POST['category'] ?? 'ECN Update')) ?: 'ECN Update';
    $externalUrl = trim((string)($_POST['external_url'] ?? ''));
    $status = (($_POST['status'] ?? 'published') === 'draft') ? 'draft' : 'published';
    $linksRaw = json_decode((string)($_POST['links'] ?? '[]'), true);
    $linksJson = json_encode(is_array($linksRaw) ? $linksRaw : []);

    if ($title === '' || $content === '') {
        respond(400, ['error' => 'Title and content are required.']);
    }

    $uploadsDir = __DIR__ . '/uploads';
    if (!is_dir($uploadsDir) && !mkdir($uploadsDir, 0775, true) && !is_dir($uploadsDir)) {
        respond(500, ['error' => 'Failed to create uploads directory.']);
    }

    $allowedMime = [
        'image/jpeg' => 'jpg',
        'image/png'  => 'png',
        'image/webp' => 'webp',
        'image/gif'  => 'gif',
    ];

    $newCoverPath = null;
    if (!empty($_FILES['cover_image']['tmp_name']) && (int)($_FILES['cover_image']['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_OK) {
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($_FILES['cover_image']['tmp_name']) ?: '';
        if (!isset($allowedMime[$mime])) {
            respond(400, ['error' => 'Cover image must be JPG, PNG, WEBP, or GIF.']);
        }
        $filename = 'cover_' . bin2hex(random_bytes(8)) . '.' . $allowedMime[$mime];
        if (!move_uploaded_file($_FILES['cover_image']['tmp_name'], $uploadsDir . '/' . $filename)) {
            respond(500, ['error' => 'Failed to save cover image.']);
        }
        $newCoverPath = 'uploads/' . $filename;
    }

    $hasStatusCol = has_column($pdo, 'news', 'status');
    $hasSummaryCol = has_column($pdo, 'news', 'summary');
    $hasCategoryCol = has_column($pdo, 'news', 'category');
    $hasExternalCol = has_column($pdo, 'news', 'external_url');
    $hasLinksCol = has_column($pdo, 'news', 'links_json');
    $hasCoverCol = has_column($pdo, 'news', 'cover_image');
    $hasCaptionCol = has_column($pdo, 'news_images', 'caption');

    if ($id > 0) {
        $check = $pdo->prepare('SELECT * FROM news WHERE id = ? LIMIT 1');
        $check->execute([$id]);
        $existing = $check->fetch();
        if (!$existing) {
            unlink_upload($newCoverPath);
            respond(404, ['error' => 'News article not found.']);
        }

        $sets = ['title = ?', 'content = ?'];
        $params = [$title, $content];

        if ($hasSummaryCol) { $sets[] = 'summary = ?'; $params[] = $summary; }
        if ($hasCategoryCol) { $sets[] = 'category = ?'; $params[] = $category; }
        if ($hasExternalCol) { $sets[] = 'external_url = ?'; $params[] = $externalUrl; }
        if ($hasStatusCol) { $sets[] = 'status = ?'; $params[] = $status; }
        if ($hasLinksCol) { $sets[] = 'links_json = ?'; $params[] = $linksJson; }
        if ($hasCoverCol && $newCoverPath !== null) {
            unlink_upload($existing['cover_image'] ?? null);
            $sets[] = 'cover_image = ?';
            $params[] = $newCoverPath;
        }

        $params[] = $id;
        $pdo->prepare('UPDATE news SET ' . implode(', ', $sets) . ' WHERE id = ?')->execute($params);
        $newsId = $id;
    } else {
        $cols = ['title', 'content'];
        $vals = [$title, $content];

        if ($hasSummaryCol) { $cols[] = 'summary'; $vals[] = $summary; }
        if ($hasCategoryCol) { $cols[] = 'category'; $vals[] = $category; }
        if ($hasExternalCol) { $cols[] = 'external_url'; $vals[] = $externalUrl; }
        if ($hasStatusCol) { $cols[] = 'status'; $vals[] = $status; }
        if ($hasLinksCol) { $cols[] = 'links_json'; $vals[] = $linksJson; }
        if ($hasCoverCol) { $cols[] = 'cover_image'; $vals[] = $newCoverPath; }

        $placeholders = implode(', ', array_fill(0, count($cols), '?'));
        $pdo->prepare('INSERT INTO news (' . implode(', ', $cols) . ") VALUES ($placeholders)")->execute($vals);
        $newsId = (int)$pdo->lastInsertId();
    }

    if (!empty($_FILES['gallery']['name'][0])) {
        $countStmt = $pdo->prepare('SELECT COUNT(*) AS cnt FROM news_images WHERE news_id = ?');
        $countStmt->execute([$newsId]);
        $existingCount = (int)($countStmt->fetch()['cnt'] ?? 0);

        $names = $_FILES['gallery']['name'];
        $tmpNames = $_FILES['gallery']['tmp_name'];
        $errors = $_FILES['gallery']['error'];
        $captions = $_POST['gallery_captions'] ?? [];

        $selectedCount = count($names);
        if ($existingCount + $selectedCount > MAX_GALLERY_PHOTOS) {
            if ($id <= 0 && $newCoverPath !== null) {
                unlink_upload($newCoverPath);
                $pdo->prepare('DELETE FROM news WHERE id = ?')->execute([$newsId]);
            }
            $remaining = max(0, MAX_GALLERY_PHOTOS - $existingCount);
            respond(400, [
                'error' => "Gallery limit is " . MAX_GALLERY_PHOTOS . " pictures (plus " . MAX_COVER_PHOTOS . " cover photo = " . MAX_TOTAL_PHOTOS . " max). You currently have $existingCount; you can add at most $remaining more.",
            ]);
        }

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        for ($i = 0; $i < $selectedCount; $i++) {
            if (($errors[$i] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) continue;
            $tmp = $tmpNames[$i];
            if (!is_uploaded_file($tmp)) continue;

            $mime = $finfo->file($tmp) ?: '';
            if (!isset($allowedMime[$mime])) continue;

            $filename = 'news_' . bin2hex(random_bytes(8)) . '.' . $allowedMime[$mime];
            if (move_uploaded_file($tmp, $uploadsDir . '/' . $filename)) {
                $relPath = 'uploads/' . $filename;
                if ($hasCaptionCol) {
                    $caption = trim((string)($captions[$i] ?? ''));
                    $pdo->prepare('INSERT INTO news_images (news_id, image_path, caption) VALUES (?, ?, ?)')
                        ->execute([$newsId, $relPath, $caption]);
                } else {
                    $pdo->prepare('INSERT INTO news_images (news_id, image_path) VALUES (?, ?)')
                        ->execute([$newsId, $relPath]);
                }
            }
        }
    }

    respond(200, ['id' => $newsId, 'message' => 'Saved successfully.']);
}

// 4. DELETE api.php?route=news/gallery&id=456
if ($method === 'DELETE' && $route === 'news/gallery') {
    require_admin();
    if ($id <= 0) respond(400, ['error' => 'Invalid gallery id.']);

    $stmt = $pdo->prepare('SELECT image_path FROM news_images WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $img = $stmt->fetch();
    if (!$img) respond(404, ['error' => 'Gallery photo not found.']);

    unlink_upload($img['image_path'] ?? null);
    $pdo->prepare('DELETE FROM news_images WHERE id = ?')->execute([$id]);

    respond(200, ['deleted' => true]);
}

// 5. DELETE api.php?route=news&id=123
if ($method === 'DELETE' && $route === 'news') {
    require_admin();
    if ($id <= 0) respond(400, ['error' => 'Invalid news id.']);

    $stmt = $pdo->prepare('SELECT * FROM news WHERE id = ? LIMIT 1');
    $stmt->execute([$id]);
    $article = $stmt->fetch();
    if (!$article) respond(404, ['error' => 'News article not found.']);

    $imgStmt = $pdo->prepare('SELECT image_path FROM news_images WHERE news_id = ?');
    $imgStmt->execute([$id]);
    foreach ($imgStmt->fetchAll() as $img) {
        unlink_upload($img['image_path'] ?? null);
    }

    if (array_key_exists('cover_image', $article)) {
        unlink_upload($article['cover_image'] ?? null);
    }

    $pdo->prepare('DELETE FROM news WHERE id = ?')->execute([$id]);
    respond(200, ['deleted' => true]);
}

// 6. POST api.php?route=chat  (Step 1: FAQ -> Step 2: Gemini + forced Google Search)
if ($method === 'POST' && $route === 'chat') {
    $raw = file_get_contents('php://input') ?: '{}';
    $input = json_decode($raw, true);
    if (!is_array($input)) {
        $input = $_POST;
    }
    $message = trim((string)($input['message'] ?? ''));
    $forceSearch = filter_var($input['force_search'] ?? false, FILTER_VALIDATE_BOOLEAN);

    if ($message === '') {
        respond(400, ['error' => 'Message is required.']);
    }

    $extractKeywords = static function (string $text): array {
        $stopWords = [
            'what', 'is', 'are', 'the', 'a', 'an', 'of', 'in', 'on', 'at', 'to', 'for',
            'with', 'and', 'or', 'do', 'does', 'did', 'can', 'could', 'will', 'would',
            'should', 'how', 'who', 'where', 'when', 'why', 'which', 'tell', 'me',
            'about', 'give', 'please', 'i', 'my', 'your', 'our', 'it', 'its', 'this',
            'that', 'be', 'by', 'from', 'as', 'into', 'have', 'has', 'had', 'any',
        ];
        $clean = strtolower((string)preg_replace('/[^a-z0-9\s]+/i', ' ', $text));
        $words = preg_split('/\s+/', $clean, -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $filtered = [];
        foreach ($words as $w) {
            if (strlen($w) >= 2 && !in_array($w, $stopWords, true)) {
                $filtered[] = $w;
            }
        }
        return array_values(array_unique($filtered));
    };

    $userKeywords = $extractKeywords($message);

    if (!$forceSearch) {
        // STEP 1: Check faq_knowledge.php first (0 tokens used)
        $faqFile = dirname(__DIR__) . '/faq_knowledge.php';
        if (is_file($faqFile) && !empty($userKeywords)) {
            $faqText = require $faqFile;
            if (is_string($faqText)) {
                preg_match_all('/^\d+\.\s+(.+?)\R(.*?)(?=\R\d+\.\s+|\R---|\z)/ms', $faqText, $matches, PREG_SET_ORDER);

                $bestScore = 0.0;
                $bestAnswer = '';
                $bestQuestion = '';

                foreach ($matches as $m) {
                    $qText = trim($m[1]);
                    $aText = trim($m[2]);
                    if ($qText === '' || $aText === '') continue;

                    $qKeywords = $extractKeywords($qText);
                    if (empty($qKeywords)) continue;

                    $hits = count(array_intersect($userKeywords, $qKeywords));
                    if ($hits === 0) continue;

                    $userCoverage = $hits / count($userKeywords);
                    $qCoverage = $hits / count($qKeywords);
                    $score = ($userCoverage * 0.65) + ($qCoverage * 0.35);

                    if (str_contains(strtolower($qText), strtolower($message))) {
                        $score = 1.0;
                    }

                    if ($score > $bestScore) {
                        $bestScore = $score;
                        $bestAnswer = $aText;
                        $bestQuestion = $qText;
                    }
                }

                if ($bestScore >= 0.50 && $bestAnswer !== '') {
                    respond(200, [
                        'reply' => $bestAnswer,
                        'source_type' => 'faq',
                        'matched_faq' => $bestQuestion,
                        'model' => 'local-faq',
                        'search_enabled' => false,
                        'sources' => [],
                    ]);
                }
            }
        }
    }

    // STEP 2: Call Gemini + Google Search (only when FAQ misses, or force_search=true)
    $apiKey = env_value('GEMINI_API_KEY', '');
    if ($apiKey === '') {
        respond(500, ['error' => 'GEMINI_API_KEY is not configured on the server.']);
    }

    $primaryModel = env_value('GEMINI_MODEL', 'gemini-3.5-flash-lite');
    $fallbackModel = env_value('GEMINI_FALLBACK_MODEL', 'gemini-3.8-flash');
    $enableSearch = filter_var(env_value('GEMINI_ENABLE_SEARCH', 'true'), FILTER_VALIDATE_BOOLEAN);

    $systemInstruction = <<<TEXT
You are the official AI assistant for BARECKS (Barefoot Renewable Energy College, CUSTECH Osara, Kogi State, Nigeria) and the Energy Commission of Nigeria (ECN).
Rules:
1. Only answer questions related to BARECKS, ECN, renewable energy, leadership, programs, admissions, or partnerships. Politely decline unrelated topics.
2. Always use Google Search to cross-check and verify facts (names, dates, titles, news, policies) before answering to avoid wrong or outdated information.
3. Keep answers clear, concise, and factual.
TEXT;

    $callGemini = static function (string $model) use ($apiKey, $systemInstruction, $message, $enableSearch): array {
        $url = 'https://generativelanguage.googleapis.com/v1beta/models/' . rawurlencode($model) . ':generateContent';

        $payload = [
            'systemInstruction' => [
                'parts' => [['text' => $systemInstruction]],
            ],
            'contents' => [
                ['role' => 'user', 'parts' => [['text' => $message]]],
            ],
        ];

        if ($enableSearch) {
            $payload['tools'] = [
                ['google_search' => new stdClass()],
            ];
        }

        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => [
                'Content-Type: application/json',
                'x-goog-api-key: ' . $apiKey,
            ],
            CURLOPT_POSTFIELDS => json_encode($payload),
            CURLOPT_TIMEOUT => 20,
        ]);

        $body = curl_exec($ch);
        $httpCode = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $curlErr = curl_error($ch);
        curl_close($ch);

        if ($body === false || $curlErr !== '') {
            return ['ok' => false, 'status' => 502, 'error' => $curlErr ?: 'Request failed'];
        }

        $data = json_decode($body, true);
        if ($httpCode < 200 || $httpCode >= 300 || !is_array($data)) {
            return [
                'ok' => false,
                'status' => $httpCode ?: 502,
                'error' => $data['error']['message'] ?? 'Gemini API error',
            ];
        }

        $parts = $data['candidates'][0]['content']['parts'] ?? [];
        $reply = '';
        foreach ($parts as $part) {
            if (!empty($part['text'])) {
                $reply .= (string)$part['text'];
            }
        }

        if (trim($reply) === '') {
            return ['ok' => false, 'status' => 502, 'error' => 'Empty response from model'];
        }

        $sources = [];
        $chunks = $data['candidates'][0]['groundingMetadata']['groundingChunks'] ?? [];
        if (is_array($chunks)) {
            foreach ($chunks as $chunk) {
                $uri = trim((string)($chunk['web']['uri'] ?? ''));
                if ($uri !== '' && !in_array($uri, $sources, true)) {
                    $sources[] = $uri;
                }
            }
        }

        return ['ok' => true, 'reply' => $reply, 'model' => $model, 'sources' => $sources];
    };

    $result = $callGemini($primaryModel);
    if (!$result['ok'] && $fallbackModel !== '' && $fallbackModel !== $primaryModel) {
        $result = $callGemini($fallbackModel);
    }

    if (!$result['ok']) {
        respond(502, ['error' => $result['error']]);
    }

    respond(200, [
        'reply' => $result['reply'],
        'source_type' => 'gemini',
        'model' => $result['model'],
        'search_enabled' => $enableSearch,
        'sources' => $result['sources'],
    ]);
}

respond(404, ['error' => 'Route not found.']);