<?php
session_start();

// 数据库连接信息
$servername = "localhost";
$username = "root";
$password = "3396559696@Qq";
$dbname = "wash";
$port = "8080";

// 创建连接
$conn = new mysqli($servername, $username, $password, $dbname, $port);

// 检查连接
if ($conn->connect_error) {
    readfile('picture/OIP-C.jpg');
    exit;
}

// 检查session
if (!isset($_SESSION['username'])) {
    readfile('picture/OIP-C.jpg');
    exit;
}

// 防止SQL注入
$username = $conn->real_escape_string($_SESSION['username']);
$sql = "SELECT headimg FROM userhead WHERE name = '$username'";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $row = $result->fetch_assoc();
    header("Content-Type: image/jpeg"); // 统一使用jpeg类型
    echo $row['headimg'];
} else {
    // 如果没有头像，返回默认头像
    readfile('picture/OIP-C.jpg');
}

$conn->close();
exit;