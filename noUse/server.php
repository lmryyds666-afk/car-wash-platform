<?php
//开启会话
session_start();

//验证用户名、密码是否正确；
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash','8080') or die('无法连接');

mysqli_select_db($conn, 'wash') or die('数据库不存在');

//mysqli_set_charset($conn,'utf8');

mysqli_query($conn, 'set names utf8');

$username = trim($_POST['username']);
$sql = "select * from cost where name='$username'";
$result = mysqli_query($conn, $sql);
// 修改部分：获取查询结果
if(mysqli_num_rows($result) > 0) {
    $row = mysqli_fetch_assoc($result);
    $cost = $row['server'];  // 假设您的费用字段名为'cost'
    echo "尊敬的".$username . "先生/女士，您的费用为：" . $cost;
}
else {
    echo "对不起，您未在该服务进行过消费";
}
