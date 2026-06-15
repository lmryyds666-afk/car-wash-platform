<?php
// 设置响应头为 JSON 格式
header("Content-Type: application/json");
date_default_timezone_set('Asia/Shanghai');

// 数据库配置
$host = 'localhost';
$dbname = 'wash';
$user = 'root';
$pass = '3396559696@Qq';
$port = '8080';

try {
    // 创建 PDO 连接
    $pdo = new PDO("mysql:host=$host;port=$port;dbname=$dbname", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // 获取 POST 数据
    $username = $_POST['username'] ?? '';
    $rating = $_POST['rating'] ?? 0;
    $comment = $_POST['comment'] ?? '';


    // 验证必要参数
    if (empty($username) || empty($rating) || empty($comment)) {
        echo json_encode(['success' => false, 'message' => '缺少必要参数']);
        exit;
    }

    // 获取当前时间作为评论时间
    $submitTime = date('Y-m-d H:i:s');

    // 使用预处理语句防止 SQL 注入
    $stmt = $pdo->prepare("INSERT INTO comment (name, star, comment, time) VALUES (?, ?, ?, ?)");
    $stmt->execute([$username, $rating, $comment, $submitTime]);

    // 返回成功响应
    echo '成功';
    exit;
} catch (PDOException $e) {
    // 错误处理
    error_log($e->getMessage());
    echo '错误';
    exit;
}
