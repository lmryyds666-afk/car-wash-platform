<?php
session_start();

// 连接数据库
$conn = new mysqli('localhost', 'root', '3396559696@Qq', 'wash','8080');

// 检查连接
if ($conn->connect_error) {
    die("连接失败: " . $conn->connect_error);
}

// 获取POST数据
$realName = $_POST['realName'];
$car = $_POST['carCode'];
$phone = $_POST['phone'];
$place = $_POST['place'];
$date = $_POST['dateTime']; // 如果为空则使用当前时间
$server = $_POST['server'];
$nikeName = $_POST['nikeName'];
$mail = $_POST['email'];

header('Content-Type: application/json');

$name = $realName.'('.$nikeName.')';
$email = $phone.'('.$mail.')';
$time = $place.'('.$server.')';

// 插入数据
$sql = "INSERT INTO date (name, car, date, time, status, email) VALUES ('$name', '$car', '$date', '$time','待确认', '$email')";
$csql = "INSERT INTO userdate (name, car, date, time ,status) VALUES ('$nikeName', '$car' , '$date','$time','待确认')";
$result = mysqli_query($conn, $sql);
$cresult = mysqli_query($conn, $csql);
if ($result&&$cresult) {
    echo "成功";
} else {
    echo "失败";
}

$conn->close();