<?php
session_start();
// 连接数据库
$conn = new mysqli('localhost', 'root', '3396559696@Qq', 'wash','8080');


// 检查连接
if ($conn->connect_error) {
    die("连接失败: " . $conn->connect_error);
}

$carCode = $_POST['carCode'];
$date = $_POST['date'];

// 从 date 表中获取用户姓名和时间
$sql = "SELECT name, time FROM date WHERE car = ? AND date = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $carCode, $date);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $name = $row['name'];
    $time = $row['time'];

    // 提取昵称（假设格式为 "真名（昵称）"）
    preg_match('/\(([^)]+)\)/', $name, $matches);
    $nickname = $matches[1] ?? '';

    if ($nickname) {
        // 从 users 表中获取邮箱
        $sql = "SELECT email FROM users WHERE name = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param("s", $nickname);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows > 0) {
            $row = $result->fetch_assoc();
            $email = $row['email'];
            echo json_encode(['success' => true, 'email' => $email, 'name' => $name, 'time' => $time]);
        } else {
            echo json_encode(['success' => false, 'message' => '未找到用户邮箱']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => '未找到昵称']);
    }
} else {
    echo json_encode(['success' => false, 'message' => '未找到匹配的预约记录']);
}

$stmt->close();
$conn->close();
