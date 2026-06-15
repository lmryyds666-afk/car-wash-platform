# 极速洗车 - 专业汽车护理服务平台

一个基于 **PHP + MySQL** 的在线洗车预约与管理平台，支持用户端服务预约、管理员端订单处理、超级管理员端系统管控三级权限体系。

---

## 功能概览

### 用户端

| 功能 | 说明 |
|---|---|
| 注册/登录 | 账号密码 + 邮箱验证码双通道登录，支持自动登录（Token 持久化） |
| 服务浏览 | 查看洗车服务列表、价格详情，支持关键字搜索 |
| 在线预约 | 选择服务项目、指定日期和时间段，提交预约申请 |
| 我的订单 | 查看预约记录，支持自行取消预约 |
| 服务评价 | 对已完成的洗车服务进行星级评分 |
| 个人信息 | 修改头像、昵称、密码、邮箱等个人资料 |
| 忘记密码 | 通过邮箱验证码重置密码 |
| 客服反馈 | 在线联系管理员，支持实时消息对话 |

### 管理员端（Admin）

| 功能 | 说明 |
|---|---|
| 订单管理 | 查看全部用户预约，支持确认、取消、完成等操作 |
| 邮件通知 | 预约确认/取消/完成自动发送邮件提醒给用户 |
| 用户管理 | 查看所有注册用户信息 |
| 权限控制 | 可对用户进行权限升降级 |

### 超级管理员端（Super Admin）

| 功能 | 说明 |
|---|---|
| 全站管控 | 查看所有管理员和用户的操作记录 |
| 权限管理 | 管理员权限的授予与撤销 |
| 数据总览 | 全局订单和用户数据查看 |

---

## 技术栈

| 层级 | 技术 | 说明 |
|---|---|---|
| **前端** | HTML5 + CSS3 + JavaScript | 原生开发，响应式布局 |
| **前端库** | jQuery 3.7.1 | DOM 操作与 AJAX 请求 |
| **图标** | Font Awesome 6.4 | UI 图标库 |
| **后端** | PHP 7.3+ | 原生 PHP，无框架，面向过程 |
| **数据库** | MySQL | 关系型数据存储 |
| **邮件** | PHPMailer 6.10 | SMTP 邮件发送（QQ邮箱） |
| **会话** | Session + Token | 用户登录态管理 |

---

## 项目结构

```
洗车服务平台/
├── index.html            # 首页（服务展示、轮播、导航）
├── Login.html            # 账号密码登录
├── emailLogin.html       # 邮箱验证码登录
├── register.html         # 用户注册
├── forget.html           # 忘记密码
├── personal.html         # 个人中心
├── rinse.html            # 预约洗车
├── serverList.html       # 服务列表
├── serverprice.html      # 服务价格
├── search.html           # 搜索页面
├── washmap.html          # 门店地图
├── feedBack.html         # 客服反馈
├── admin.html            # 管理员后台
├── superAdmin.html       # 超级管理员后台
├── css/                  # 样式文件
├── js/                   # 前端脚本
├── php/                  # 后端接口
│   ├── login.php         # 登录验证
│   ├── register.php      # 注册处理
│   ├── date.php          # 预约提交
│   ├── addRating.php     # 添加评价
│   ├── checkCode.php     # 验证码校验
│   ├── autoLogin.php     # Token 自动登录
│   ├── forget.php        # 密码重置
│   ├── head.php          # 头像上传
│   ├── cancelDate.php    # 取消预约
│   ├── cancelUser.php    # 注销账号
│   ├── cleanToken.php    # 清除登录状态
│   ├── confirmDate/      # 订单状态变更（确认/取消/完成/撤销）
│   ├── changePower/      # 权限变更（升级/降级）
│   ├── get/              # 数据查询接口（用户、订单、评价等）
│   ├── sendEmail/        # 邮件发送（验证码/确认/取消/完成）
│   ├── update/           # 个人信息更新（邮箱/昵称/密码）
│   └── PHPMailer-6.10.0/ # 邮件发送库
├── picture/              # 图片资源
├── video/                # 视频资源
├── tip/                  # 页面提示动画
└── noUse/                # 废弃/测试页面
```

---

## 数据库设计

数据库名：`wash`

| 表名 | 用途 | 主要字段 |
|---|---|---|
| `users` | 用户信息 | name(PK), password, email, userstats, token |
| `userdate` | 预约记录 | name, car(车牌号), date, time, status |
| `userhead` | 用户头像 | name, headimg |
| `comment` | 用户评价 | — |
| `cost` | 消费记录（预留） | — |
| `date` | 预约日期（预留） | — |

---

## 快速运行

### 环境要求

- PHP 7.3+
- MySQL 5.7+
- Web 服务器（Apache / Nginx / PHP 内置服务器）

### 启动步骤

```bash
# 1. 导入数据库
mysql -u root -p < wash/users.sql
mysql -u root -p < wash/userdate.sql
mysql -u root -p < wash/userhead.sql
mysql -u root -p < wash/comment.sql

# 2. 修改 php 文件中的数据库连接信息（如有需要）
#    所有 php 文件中：mysqli_connect('127.0.0.1', 'root', '密码', 'wash', '端口')

# 3. 启动 PHP 内置服务器
php -S localhost:8088 -t 洗车服务平台/

# 4. 浏览器访问
# http://localhost:8088/index.html
```

---

## 开发者

- **作者**：LiMengran
- **邮箱**：lmryyds666@gmail.com

---

## License

本项目仅用于学习交流。
