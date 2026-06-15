<?php
// 开启会话
session_start();

// 接收前端发送的JSON数据
$data = json_decode(file_get_contents('php://input'), true);

// 调试输出接收到的数据
error_log("Received data: " . print_r($_POST, true));

// 接收数据
$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$date = isset($_POST['date']) ? trim($_POST['date']) : '';

// 验证数据是否为空
if (empty($name) || empty($date)) {
    echo "数据不完整";
    exit;
}

// 连接数据库
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash', '8080') or die('无法连接');

// 修改查询逻辑，先获取所有状态
$checkStmt = $conn->prepare("SELECT status FROM date WHERE name LIKE ? AND date = ?");
$searchName = '%' . $name . '%';
$checkStmt->bind_param("ss", $searchName, $date);
$checkStmt->execute();
$checkStmt->store_result();
// 检查是否有结果
if ($checkStmt->num_rows == 0) {
    echo "该预约信息不存在，请确认！";
    exit;
}

$checkStmt->bind_result($status);
$checkStmt->fetch();

// 检查订单状态
if ($status == "已完成") {
    echo "订单已完成，无法更改！";
    exit;
}

// 使用预处理语句防止 SQL 注入（匹配带括号和其他字符的名字）
$deleteDate = $conn->prepare("DELETE FROM date WHERE name LIKE CONCAT('%', '(', ?, ')') AND date = ?");
$deleteDate->bind_param("ss", $name, $date);
$uupdate = $conn->prepare("DELETE FROM userdate WHERE name = ? AND date = ?");
$uupdate->bind_param("ss", $name, $date);

if ($uupdate->execute() && $deleteDate->execute()) {
    echo "成功";
} else {
    echo "失败";
}