<?php
// 获取POST数据
$email = isset($_POST['Nemail']) ? trim($_POST['Nemail']) : '';
$username = isset($_POST['username']) ? trim($_POST['username']) : '';

// 参数验证
if (empty($email) || empty($username)) {
    die('参数不完整');
}
$conn = mysqli_connect('127.0.0.1','root','3396559696@Qq','wash','8080') or die('无法连接');

mysqli_select_db($conn,'wash') or die('数据库不存在');

mysqli_query($conn,'set names utf8');


    $update = "update users set email = '$email' where name = '$username';";
    $result = mysqli_query($conn, $update);

    $updateDateE = "UPDATE date SET email = CONCAT(SUBSTRING_INDEX(email, '(', 1), '(', '$email', ')') WHERE name LIKE CONCAT('%', '(', '$username', ')');";
    $resultDateE = mysqli_query($conn, $updateDateE);

    // 检查所有更新是否成功
    if ( $result  && $resultDateE) {
        mysqli_commit($conn);
        echo "修改成功";
    } else {
        mysqli_rollback($conn);
        echo "修改失败，请稍后再试";
    }