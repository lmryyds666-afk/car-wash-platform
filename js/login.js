
async function login() {

    var username = document.getElementById('name').value.trim();
    var password = document.getElementById('password').value.trim();

    if (username === '' || password === '') {
        remind('用户名或密码不能为空');
        return false;
    }
    try {
        const response = await fetch('php/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
        });

        const result = await response.json(); // 解析JSON响应
        if (result.status === "登录成功") {
            remind(result.status + "，欢迎您！" + username + "先生/女士");
            // 将token保存到localStorage
            localStorage.setItem('token', result.token);
            // 从PHP返回的JSON数据中获取费用信息
            const response = await fetch('php/get/getInfo.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: `username=${encodeURIComponent(username)}`
            });
            const costData = await response.json();
            localStorage.setItem('level', costData.level);
            localStorage.setItem('mail', costData.mail);
            window.location.replace('index.html');// 在当前页面跳转到首页
            localStorage.setItem('username', username);
        }
        else if (result.status === "该账号已在其他设备登录") {
            remind('该账号已在其他设备登录,目前无法登录！');
        }
        else {
            remind(result.status); // 仅在登录失败时显示提示
        }
    } catch (error) {
        remind('登录过程中出现错误，请稍后重试');
        localStorage.clear();
        return false;
    }

}

function remind(n){
    document.getElementById('Dialog').style.display = 'block';
    document.getElementById('main-content').textContent = n;
    setTimeout(function(){
        document.getElementById('Dialog').style.display = 'none';
    },3000);
}
