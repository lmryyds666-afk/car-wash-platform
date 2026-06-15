<?php
// 获取POST数据
$username = isset($_POST['username']) ? trim($_POST['username']) : '';
$nickname = isset($_POST['nickname']) ? trim($_POST['nickname']) : '';

// 参数验证
if (empty($username) || empty($nickname)) {
    die('参数不完整');
}
$conn = mysqli_connect('127.0.0.1','root','3396559696@Qq','wash','8080') or die('无法连接');

mysqli_select_db($conn,'wash') or die('数据库不存在');

mysqli_query($conn,'set names utf8');

//// 修改为事务处理，确保所有更新要么全部成功，要么全部失败
//mysqli_begin_transaction($conn);

// 检查用户名是否已存在
$checkSql = "SELECT * FROM users WHERE name = '$nickname'";
$checkResult = mysqli_query($conn, $checkSql);
$member = mysqli_fetch_assoc($checkResult);

if($member>0) {
    echo "用户名已存在";
}
else{

    $updateUser = "update users set name = '$nickname' where name = '$username';";
    $resultUser = mysqli_query($conn, $updateUser);
    $updateUserDate = "UPDATE date SET name = CONCAT(SUBSTRING_INDEX(name, '(', 1), '(', '$nickname', ')') WHERE name LIKE CONCAT('%', '(', '$username', ')');";
    $resultUserDate = mysqli_query($conn, $updateUserDate);

    $updateHead = "update userhead set name = '$nickname' where name = '$username';";
    $resultHead = mysqli_query($conn, $updateHead);

    $updateDate = "update userdate set name = '$nickname' where name = '$username';";
    $resultDate = mysqli_query($conn, $updateDate);




    // 检查所有更新是否成功
    if ($resultUser && $resultUserDate && $resultHead && $resultDate) {
        mysqli_commit($conn);
        echo "修改成功";
    } else {
        mysqli_rollback($conn);
        echo "修改失败，请稍后再试";
    }
}