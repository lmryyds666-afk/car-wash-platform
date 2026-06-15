async function doPost() {
    var username = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var password = document.getElementById('password').value.trim();
    var cpassword = document.getElementById('passwords').value.trim();

    if (username === '' || password === '' || cpassword === '') {
        alert('用户名或密码不能为空');
        return false;
    }

    if (password !== cpassword) {
        alert('两次输入的密码不一致');
        return false;
    }
    try {
        const response = await fetch('php/register.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}&email=${encodeURIComponent(email)}`
        });
        const result = await response.text();
        alert(result);
        if (result==="注册成功")
        window.location.replace('Login.html');
        else if (result==="用户名已存在")
        window.location.replace('register.html');
    } catch (error) {
        alert('注册过程中出现错误，请稍后重试');
    }
}
