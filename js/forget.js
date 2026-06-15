
async function forget() {
    var username = document.getElementById('username').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('newPassword').value.trim();
    var confirmPassword = document.getElementById('confirmPassword').value.trim();

    if (username === '' || password === '' || confirmPassword === '') {
        alert('用户名或密码不能为空');
        window.location.replace('forget.html');
        return false;
    }

    if (password !== confirmPassword) {
        alert('两次输入的密码不一致');
        window.location.replace('forget.html');
        return false;
    }
    // 发送请求到后端
    try {
        const response = await fetch('php/forget.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        });
        const result = await response.text();
        if (result === "修改成功") {
            alert("修改成功");
                if (confirm('是否立即登录？')) {
                    window.location.href = 'Login.html';
                }
                else {
                    window.location.href='index(1).html';
                }
            return false;
        }
        else if (result === "修改失败，请稍后再试")
            alert("修改失败，请稍后再试");
        else if (result === "输入信息有误")
            alert("输入信息有误");
    }
    catch (error) {
        alert('出现错误，请稍后重试');
    }
}