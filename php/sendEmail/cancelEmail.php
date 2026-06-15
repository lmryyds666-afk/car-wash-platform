<?php

date_default_timezone_set('Asia/Shanghai');
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../PHPMailer-6.10.0/src/Exception.php';
require '../PHPMailer-6.10.0/src/PHPMailer.php';
require '../PHPMailer-6.10.0/src/SMTP.php';

$mail = new PHPMailer(true);

// 从 POST 请求中获取参数
$email = $_POST['email'] ?? '3200216724@qq.com'; // 收件人邮箱
$name = $_POST['name'] ?? '未知用户';
$time = $_POST['time'] ?? '未知时间';
$date = $_POST['date'] ?? '未知日期';
$car = $_POST['car'] ?? '未知车辆';
$reason = $_POST['reason'] ?? '未知原因';

try {
    // 服务器配置
    $mail->CharSet = "UTF-8";                     // 设定邮件编码
    $mail->SMTPDebug = 0;                        // 调试模式输出
    $mail->isSMTP();                             // 使用SMTP
    $mail->Host = 'smtp.qq.com';                // SMTP服务器
    $mail->SMTPAuth = true;                      // 允许 SMTP 认证
    $mail->Username = '3396559696';              // SMTP 用户名
    $mail->Password = 'opdktjktlzkschig';        // SMTP 密码
    $mail->SMTPSecure = 'ssl';                   // 允许 TLS 或者ssl协议
    $mail->Port = 465;                           // 服务器端口

    $mail->setFrom('3396559696@qq.com', '预约洗车服务平台');  // 发件人
    $mail->addAddress($email, $name);            // 收件人

    // 邮件内容
    $mail->isHTML(true);                         // 是否以HTML文档格式发送
    $mail->Subject = '预约取消通知';
    $mail->Body = '<h1>您的预约已经取消！</h1><br><h3>预约信息为：</h3><br><h5>姓名：' . $name . '</h5><br><h5>预约时间及地点：' . $time . '</h5><br><h5>预约日期：' . $date . '</h5><br><h5>预约车辆：' . $car . '</h5><br><h5>预约取消原因：' . $reason . '</h5><br><p>取消时间:</p>'. date('Y-m-d H:i:s');
    $mail->AltBody = '如果邮件客户端不支持HTML则显示此内容';

    $mail->send();
    echo '成功';
} catch (Exception $e) {
    echo '邮件发送失败: ', $mail->ErrorInfo;
}
