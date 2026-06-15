<?php

session_start();

// 数据库连接信息
$servername = "localhost";
$username = "root";
$password = "3396559696@Qq";
$dbname = "wash";
$port = "8080";

$conn = new mysqli($servername, $username, $password, $dbname, $port);
if ($conn->connect_error) {
    readfile('picture/OIP-C.jpg');
    exit;
}

// 获取用户名（优先从 GET 参数获取，否则从 session 获取）
if (isset($_GET['username'])) {
    $username = $conn->real_escape_string($_GET['username']);
} elseif (isset($_SESSION['username'])) {
    $username = $conn->real_escape_string($_SESSION['username']);
} else {
    header("Content-Type: image/jpeg");
    readfile('picture/OIP-C.jpg');
    exit;
}

$sql = "SELECT headimg FROM userhead WHERE name = '$username'";
$result = $conn->query($sql);

if ($result && $result->num_rows > 0) {
    $row = $result->fetch_assoc();
    header("Content-Type: image/jpeg");
    echo $row['headimg'];
}else{
    header("Content-Type: image/jpeg");
    readfile('picture/OIP-C.jpg');
}
$conn->close();
exit;