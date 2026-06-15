<?php
session_start();

// 假设这是数据库连接，请替换为您自己的配置
$pdo = new PDO("mysql:host=localhost;dbname=wash;port=8080;charset=utf8", "root", "3396559696@Qq");

$enteredCode = $_POST['code'] ?? '';
$username = $_POST['username'] ?? ''; // 新增：接收用户名

if (empty($enteredCode)) {
    echo json_encode(['status' => 'error', 'message' => '请输入验证码']);
    exit;
}

if (empty($username)) {
    echo json_encode(['status' => 'error', 'message' => '请输入用户名']);
    exit;
}

$storedCode = $_SESSION['email_code'] ?? '';
$expiresAt = $_SESSION['email_code_expires'] ?? 0;

if ($expiresAt < time()) {
    echo json_encode(['status' => 'error', 'message' => '验证码已过期']);
    exit;
}

if ($enteredCode !== $storedCode) {
    echo json_encode(['status' => 'error', 'message' => '验证码错误']);
    exit;
}

// 模拟从数据库中获取用户数据
$stmt = $pdo->prepare("SELECT * FROM users WHERE name = ?");
$stmt->execute([$username]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    echo json_encode(['status' => 'error', 'message' => '用户不存在']);
    exit;
}

// 模拟登录成功，设置 session
$_SESSION['login_status'] = 'logged_in';
$_SESSION['username'] = $user['name'];
$_SESSION['level'] = $user['userstats']; // 如果有角色权限字段

echo json_encode(['status' => 'success', 'redirect' => 'index.html']);
