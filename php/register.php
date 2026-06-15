<?php

$username = trim($_POST['username']);
$password = trim($_POST['password']);
$email = trim($_POST['email']);

$conn = mysqli_connect('127.0.0.1','root','3396559696@Qq','wash','8080') or die('无法连接');

mysqli_select_db($conn,'wash') or die('数据库不存在');

//mysqli_set_charset($conn,'utf8');

mysqli_query($conn,'set names utf8');

//注册的用户名是否已存在
$select = "select * from users where name = '$username'";
$resultSelect = mysqli_query($conn,$select);//mysql_query 不用加$conn 连接句柄

$member = mysqli_num_rows($resultSelect);
if($member>0){
    echo "用户名已存在";
}
else{
    $insert = "insert into users(name,email,password,userstats) values('$username','$email','$password','普通用户')";
    $result = mysqli_query($conn,$insert);
    $head = "insert into userhead(name) values('$username')";
    $resultHead = mysqli_query($conn,$head);
    if($result&&$resultHead){
        echo "注册成功";
    }else {
        echo "注册失败";
    }
}