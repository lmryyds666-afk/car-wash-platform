<?php

session_start();
// 连接数据库
$conn = new mysqli('localhost', 'root', '3396559696@Qq', 'wash','8080');



// 检查连接
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

//$username = $_SESSION['username'];

// 查询预约信息
$sql = "SELECT name,email,userstats FROM users WHERE userstats = '普通用户';";
$result = $conn->query($sql);
//$name = "SELECT email FROM users where name = '$username';";
//$resulName = $conn->query($name);

$data = array();
while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

// 返回JSON格式数据
header('Content-Type: application/json');
echo json_encode($data);

$conn->close();