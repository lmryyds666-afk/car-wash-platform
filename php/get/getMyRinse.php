<?php

session_start();
// 连接数据库
$conn = new mysqli('localhost', 'root', '3396559696@Qq', 'wash','8080');



// 检查连接
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$adName = isset($_POST['adName']) ? trim($_POST['adName']) : '';

// 查询预约信息
$sql = "SELECT * FROM date where status <> '已完成' and confirmAD = '$adName' ORDER BY date ASC;";
$result = $conn->query($sql);

$data = array();
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

// 返回JSON格式数据
header('Content-Type: application/json');
echo json_encode($data);

$conn->close();