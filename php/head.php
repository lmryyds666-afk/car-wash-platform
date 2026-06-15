<?php
session_start();

// 数据库连接信息
$servername = "localhost";
$name = "root";
$password = "3396559696@Qq";
$dbname = "wash";
$port = "8080";

// 创建连接
$conn = new mysqli($servername, $name, $password, $dbname, $port);

// 检查连接
if ($conn->connect_error) {
    die(json_encode(['success' => false, 'message' => '数据库连接失败']));
}

// 检查session
if (!isset($_SESSION['username'])) {
    die(json_encode(['success' => false, 'message' => '用户未登录']));
}

// 检查文件上传
if (!isset($_FILES['avatar']) || $_FILES['avatar']['error'] !== UPLOAD_ERR_OK) {
    die(json_encode(['success' => false, 'message' => '文件上传失败']));
}

// 添加文件类型和大小验证
$allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
$maxSize = 4 * 1024 * 1024; // 4MB

if (!in_array($_FILES['avatar']['type'], $allowedTypes)) {
    die(json_encode(['success' => false, 'message' => '仅支持JPEG, PNG, JPG, GIF格式']));
}

if ($_FILES['avatar']['size'] > $maxSize) {
    die(json_encode(['success' => false, 'message' => '文件大小不能超过4MB']));
}

// 获取上传的文件
$avatar = $_FILES['avatar'];
$username = $_SESSION['username'];

// 读取文件内容
$fileContent = file_get_contents($avatar['tmp_name']);
if ($fileContent === false) {
    die(json_encode(['success' => false, 'message' => '无法读取文件内容']));
}

// 准备SQL语句
$stmt = $conn->prepare("INSERT INTO userhead (name, headimg) VALUES (?, ?) ON DUPLICATE KEY UPDATE headimg = ?");
$stmt->bind_param("sbs", $username, $fileContent, $fileContent);

// 执行SQL语句
if ($stmt->execute()) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => '数据库存储失败']);
}

$stmt->close();
$conn->close();
?>