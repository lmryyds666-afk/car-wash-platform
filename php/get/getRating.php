<?php
session_start();
// 连接数据库
$conn = new mysqli('localhost', 'root', '3396559696@Qq', 'wash','8080');



// 检查连接
if ($conn->connect_error) {
    die("连接失败: " . $conn->connect_error);
}

$sql = "select * from comment ";
$result = mysqli_query($conn, $sql);
if ($result){
    $data = array();
    while ($row = mysqli_fetch_assoc($result)){
        $data[] = $row;
    }
    echo json_encode($data);
}else{
    echo "查询失败";
}
