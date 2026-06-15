<?php

$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash','8080') or die('无法连接');
$use = "use wash;";
mysqli_query($conn, $use);
mysqli_select_db($conn, 'wash') or die('数据库不存在');
mysqli_query($conn, 'set names utf8');

$username = trim($_POST['username']);

// 将token设置为null
$sql = "UPDATE users SET token = NULL WHERE name = '$username';";

if (mysqli_query($conn, $sql)) {
    echo "成功";
}
else {
    echo "失败";
}