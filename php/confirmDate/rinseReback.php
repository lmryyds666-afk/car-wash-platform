<?php
//开启会话
session_start();

$car = isset($_POST['car']) ? trim($_POST['car']) : '';
$date = isset($_POST['date']) ? trim($_POST['date']) : '';
$adName = isset($_POST['adName']) ? trim($_POST['adName']) : '';

//验证用户名、密码是否正确；
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash', '8080') or die('无法连接');

// 检查订单是否存在
$checkStmt = $conn->prepare("SELECT status FROM date WHERE car = ? AND date = ?");
$checkStmt->bind_param("ss", $car, $date);
$checkStmt->execute();
$checkStmt->store_result();

// 检查是否有结果
if ($checkStmt->num_rows == 0) {
    echo "该预约信息不存在，请确认！".$car.$date.$adName;
    exit;
}

$checkStmt->bind_result($status);
$checkStmt->fetch();

// 检查订单状态
if ($status == "已完成") {
    echo "订单已完成，无法更改！";
    exit;
}

// 使用预处理语句防止 SQL 注入
$update = $conn->prepare("UPDATE date SET status = '待确认', confirmAD = null WHERE car = ? AND date = ?");
$update->bind_param("ss", $car, $date);
$uupdate = $conn->prepare("UPDATE userdate SET status = '待确认' WHERE car = ? AND date = ?");
$uupdate->bind_param("ss", $car, $date);

if ($uupdate->execute() && $update->execute()) {
    echo "成功";
} else {
    echo "失败";
}