<?php

$username = trim($_POST['username']);//从前端获取用户名和密码
$email = trim($_POST['email']);
$password = trim($_POST['password']);

$conn = mysqli_connect('127.0.0.1','root','3396559696@Qq','wash','8080') or die('无法连接');

mysqli_select_db($conn,'wash') or die('数据库不存在');

mysqli_query($conn,'set names utf8');

//修改的用户名的联系方式是否存在
$select = "select * from users where email = '$email'";
$resultSelect = mysqli_query($conn,$select);
$na = "select * from users where name = '$username'";
$re = mysqli_query($conn,$na);
$num = mysqli_num_rows($resultSelect);
$T = mysqli_num_rows($re);
if($num>0 && $T>0){
    //修改密码
    $update = "update users set password = '$password' where email = '$email'";
    $result = mysqli_query($conn,$update);
    if($result){
        echo "修改成功";
    }
    else {
        echo "修改失败，请稍后再试";
    }
}
else {
    echo "输入信息有误";
}
