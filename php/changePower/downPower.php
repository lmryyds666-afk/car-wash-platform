<?php

//开启会话
session_start();


$username = trim($_POST['username']);
//验证用户名、密码是否正确；
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash', '8080') or die('无法连接');

$update = "update users set userstats = '普通用户' where name = '$username'";
$result = mysqli_query($conn, $update);

if ($result) {
    echo "成功";
}
else {
    echo "失败";
}