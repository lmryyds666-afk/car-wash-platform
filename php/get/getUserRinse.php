<?php

session_start();
// 连接数据库
$conn = new mysqli('localhost', 'root', '3396559696@Qq', 'wash','8080');



// 检查连接
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// 获取当前用户
$username = $_SESSION['username'];

// 查询预约信息
$sql = "SELECT date, car, time, status FROM userdate WHERE name = '$username' ORDER BY CASE WHEN status = '已完成' THEN 1 ELSE 0 END, date ASC";//已完成排最后，其余按照日期进行升序排序
$result = $conn->query($sql);

$data = array();
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

// 返回JSON格式数据
header('Content-Type: application/json');
echo json_encode($data);

$conn->close();
