<?php
header('Content-Type: application/json; charset=utf-8');
$k = preg_replace('/[^a-z_]/', '', $_GET['k'] ?? '');
if ($k === '') { http_response_code(400); echo 'null'; exit; }
try {
  $db = new PDO('mysql:host=' . getenv('DB_HOST') . ';dbname=' . getenv('DB_NAME') . ';charset=utf8mb4', getenv('DB_USER'), getenv('DB_PASS'), [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
  if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = file_get_contents('php://input');
    if (json_decode($body) === null) { http_response_code(400); echo 'null'; exit; }
    $db->prepare('REPLACE INTO store (k, v) VALUES (?, ?)')->execute([$k, $body]);
    echo $body; exit;
  }
  $s = $db->prepare('SELECT v FROM store WHERE k = ?'); $s->execute([$k]);
  $r = $s->fetchColumn();
  echo $r === false ? 'null' : $r;
} catch (Throwable $e) { http_response_code(500); echo 'null'; }
