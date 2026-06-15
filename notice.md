#数据库为wash
    
    其中的表为（每一个表都有一个主键，而且都是name，预约表除外）
        1.用户表（users）
            字段：
                name（名字）
                password（密码）
                email（联系方式）
                userstats（用户属性）
                token（用户令牌）
        2.花费表(cost)//目前不需要
            字段：
        3.预约表(date,userdate)
            字段：
                name（预约人名字）
                date（预约日期）
                time（客户自定义的预约时间）
                status（预约状态）
                email（预约人联系方式）
                confirmAD（确定预约的管理员）
        4.头像表(userhead)
            字段：
                name（名字）
                headimg（头像）
#数据库为wash
#超全局变量有（localStorage）：
    
    1.用户令牌(token)//目前只在主页用上
    2.用户属性(level)
    3.用户名字(username)
    4.用户头像(userhead)
    5.用户联系方式(mail)
    6.用户各种花费(server,fix,tool,handIn)//弃用

其中页面后面带1的都是第一版弃用页面
轮播图、日历应用、wash没用上


还需要添加功能 

    用户端：
    验证码登录
    客服反馈

    管理员端：
    信息分页
    //预约成功邮件提醒/取消邮件提醒/完成邮件提醒

    超级管理员端：
    信息分页
    //预约成功邮件提醒/取消邮件提醒/完成邮件提醒

邮件提醒：

    $mail->Username = '3396559696';                // SMTP 用户名  即邮箱的用户名
    $mail->Password = 'opdktjktlzkschig';             // SMTP 密码  部分邮箱是授权码(例如163邮箱)
    在第三方客户端/服务怎么设置
    登录时，请在第三方客户端的密码输入框里面填入授权码进行验证。（不是填入QQ的密码）
    
    IMAP/SMTP 设置方法
    用户名/帐户： 你的QQ邮箱完整的地址
    
    密码： 生成的授权码
    
    电子邮件地址： 你的QQ邮箱的完整邮件地址
    
    接收邮件服务器： imap.qq.com，使用SSL，端口号993
    
    发送邮件服务器： smtp.qq.com，使用SSL，端口号465或587

客服反馈：
    
    元素                  描述
    .message            每一条消息的容器
    .user/.admin        区分用户和管理员消息样式
    .avatar             显示用户或管理员头像
    .message-content    显示实际的文字内容
    .input-area         底部输入框 + 发送按钮
    JavaScript          支持添加新消息并自动滚动到底部
    