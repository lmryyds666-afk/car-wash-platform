<?php
session_start();
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash','8080') or die('无法连接');
mysqli_query($conn, 'set names utf8');

$username = trim($_POST['username']);
header('Content-Type: application/json');


$level = "select userstats from users where name='$username';";
$rLevel = mysqli_query($conn, $level);
$mail = "select email from users where name='$username';";
$rMail = mysqli_query($conn, $mail);


$finalLevel = mysqli_fetch_assoc($rLevel);
$finalMail = mysqli_fetch_assoc($rMail);
// 返回JSON格式的费用数据
echo json_encode([
    'level' => $finalLevel['userstats'],
    'mail' => $finalMail['email']
]);