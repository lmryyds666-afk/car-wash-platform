<?php
//开启会话
session_start();


//验证用户名、密码是否正确；
$conn = mysqli_connect('127.0.0.1', 'root', '3396559696@Qq', 'wash','8080') or die('无法连接');
$use = "use wash;";
mysqli_query($conn, $use);
mysqli_select_db($conn, 'wash') or die('数据库不存在');
mysqli_query($conn, 'set names utf8');

$username = trim($_POST['username']);
$password = trim($_POST['password']);

//查询语句，使用预处理语句防止 SQL 注入
$selectSql = "select * from users where name=? AND password=?";
$stmt = mysqli_prepare($conn, $selectSql);
mysqli_stmt_bind_param($stmt, "ss", $username, $password);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

$userToken = "select token from users where name=?";
$stmtToken = mysqli_prepare($conn, $userToken);
mysqli_stmt_bind_param($stmtToken, "s", $username);
mysqli_stmt_execute($stmtToken);
$resultToken = mysqli_stmt_get_result($stmtToken);
$row = mysqli_fetch_assoc($resultToken);

if (mysqli_num_rows($result)) {
    if($row['token'] === null){
        // 生成随机token
        $randomToken = bin2hex(random_bytes(16)); // 生成32字符的随机字符串
        $token = "update users set token = '$randomToken' where name = '$username';";
        mysqli_query($conn, $token);
        $_SESSION['username'] = $username;
        // 返回token给前端
        echo json_encode(['status' => '登录成功', 'token' => $randomToken]);
    }
    else{
        echo json_encode(['status' => '该账号已在其他设备登录']);
    }
}
else {
    echo json_encode(['status' => '登录失败,用户名或密码错误']);
}

