<?php
// The destination and mail headers are always controlled by the site.
define('INQUIRY_MAILBOX', 'kontakt@trafionewakacje.ugu.pl');
define('RATE_WINDOW', 900);
define('SITE_LIMIT', 50);
define('IP_LIMIT', 5);

function reply($status, $ok)
{
    header('HTTP/1.1 ' . $status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo $ok ? '{"ok":true}' : '{"ok":false}';
    exit;
}

function acquire_rate_slot()
{
    $file = sys_get_temp_dir() . '/tw-inquiries-' . hash('sha256', __FILE__) . '.json';
    $handle = @fopen($file, 'a+b');
    if (!$handle) {
        return '503 Service Unavailable';
    }
    @chmod($file, 0600);
    if (!flock($handle, LOCK_EX)) {
        fclose($handle);
        return '503 Service Unavailable';
    }
    rewind($handle);
    $history = json_decode(stream_get_contents($handle), true);
    if (!is_array($history)) {
        $history = array();
    }
    $now = time();
    $remote = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : '';
    $client = hash_hmac('sha256', $remote, __FILE__);
    $active = array();
    $attempts = 0;
    foreach ($history as $entry) {
        if (!is_array($entry) || !isset($entry[0], $entry[1]) || $entry[0] <= $now - RATE_WINDOW) {
            continue;
        }
        $active[] = $entry;
        if ($entry[1] === $client) {
            $attempts++;
        }
    }
    $limited = $attempts >= IP_LIMIT || count($active) >= SITE_LIMIT;
    if (!$limited) {
        $active[] = array($now, $client);
    }
    $payload = json_encode($active);
    $written = ftruncate($handle, 0) && fwrite($handle, $payload) === strlen($payload) && fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    if (!$written) {
        return '503 Service Unavailable';
    }
    return $limited ? '429 Too Many Requests' : '';
}

if (!isset($_SERVER['REQUEST_METHOD']) || $_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    reply('405 Method Not Allowed', false);
}

$contentType = isset($_SERVER['CONTENT_TYPE']) ? strtolower(trim(strtok($_SERVER['CONTENT_TYPE'], ';'))) : '';
if ($contentType !== 'application/json' || (isset($_SERVER['HTTP_SEC_FETCH_SITE']) && $_SERVER['HTTP_SEC_FETCH_SITE'] === 'cross-site')) {
    reply('415 Unsupported Media Type', false);
}

$body = file_get_contents('php://input', false, null, 0, 12001);
if ($body === false || strlen($body) > 12000) {
    reply('413 Payload Too Large', false);
}
$data = json_decode($body, true);
if (!is_array($data) || !isset($data['email'], $data['message']) || !is_string($data['email']) || !is_string($data['message'])) {
    reply('400 Bad Request', false);
}
$email = trim($data['email']);
$message = trim($data['message']);
if (strlen($email) > 254 || !preg_match('/\A[\x21-\x7e]+\z/', $email) || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || strlen($message) < 10 || strlen($message) > 8500 || strpos($message, "\0") !== false || !preg_match('//u', $message)) {
    reply('400 Bad Request', false);
}
if (!function_exists('mail') || !is_callable('mail')) {
    reply('503 Service Unavailable', false);
}
$limit = acquire_rate_slot();
if ($limit !== '') {
    reply($limit, false);
}

// Use a unique identifier for this notification, including on older PHP hosts.
$messageIdLocal = function_exists('random_bytes') ? bin2hex(random_bytes(16)) : uniqid('', true);
$messageId = '<zapytanie.' . $messageIdLocal . strrchr(INQUIRY_MAILBOX, '@') . '>';
$headers = implode("\r\n", array(
    'Message-ID: ' . $messageId,
    'From: Trafione Wakacje <' . INQUIRY_MAILBOX . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64'
));
$subject = 'Zapytanie o wyjazd - Trafione Wakacje';
$content = chunk_split(base64_encode($message . "\r\n\r\nE-mail do odpowiedzi: " . $email), 76, "\r\n");
$accepted = @mail(INQUIRY_MAILBOX, $subject, $content, $headers);
reply($accepted ? '200 OK' : '503 Service Unavailable', $accepted);
