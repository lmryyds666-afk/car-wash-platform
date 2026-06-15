<?php
//开启会话
session_start();

$username = trim($_POST['username']);
//验证用户名、密码是否正确；
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash','8080') or die('无法连接');
$use = "use wash;";

//$cost = "delete from cost where name = '$username';";
$userHead = "delete from userHead where name = '$username';";
$user = "delete from users where name = '$username';";
$userDate = "delete from userDate where name = '$username';";
$Date = "delete from date where name LIKE CONCAT('%', '(', $username, ')');";
if (mysqli_query($conn, $use) && mysqli_query($conn, $userHead) && mysqli_query($conn, $user) && mysqli_query($conn, $userDate) && mysqli_query($conn, $Date)) {
    echo "注销成功";
}
else {
    echo "注销失败";
}