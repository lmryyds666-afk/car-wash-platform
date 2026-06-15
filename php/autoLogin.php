<?php
//当用户本地有token时，自动登录
session_start();
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash','8080') or die('无法连接');
mysqli_query($conn, 'set names utf8');

$token = trim($_POST['token']);

// 查询token对应的用户
$selectSql = "SELECT name FROM users WHERE token = '$token';";
$result = mysqli_query($conn, $selectSql);

if (mysqli_num_rows($result)) {
    $row = mysqli_fetch_assoc($result);
    $_SESSION['username'] = $row['name'];
    echo json_encode(['status' => '登录成功', 'username' => $row['name']]);
} else {
    echo json_encode(['status' => '登录失败']);
}