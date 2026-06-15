<?php
// 获取POST数据
$username = isset($_POST['username']) ? trim($_POST['username']) : '';
$oldPW = isset($_POST['oldPW']) ? trim($_POST['oldPW']) : '';
$newPW = isset($_POST['password']) ? trim($_POST['password']) : '';


// 参数验证
if (empty($newPW) || empty($username)) {
    die('参数不完整');
}
$conn = mysqli_connect('127.0.0.1','root','3396559696@Qq','wash','8080') or die('无法连接');

mysqli_select_db($conn,'wash') or die('数据库不存在');

mysqli_query($conn,'set names utf8');

$checkSql = "SELECT * FROM users WHERE name = '$username'";
$checkResult = mysqli_query($conn, $checkSql);
$member = mysqli_fetch_assoc($checkResult);
if($member['password'] != $oldPW) {
    echo "密码错误";
    die();
}
else{
    $update = "update users set password = ? where name = ?;";
    $stmt = mysqli_prepare($conn, $update);
    mysqli_stmt_bind_param($stmt, 'ss', $newPW, $username);
    $result = mysqli_stmt_execute($stmt);

// 检查所有更新是否成功
    if ( $result ) {
        mysqli_commit($conn);
        echo "修改成功";
    } else {
        mysqli_rollback($conn);
        echo "修改失败，请稍后再试";
    }
}