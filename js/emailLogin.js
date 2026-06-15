function sendcode(){
        const username = document.getElementById('username').value.trim();
        if (!username) {
            remind('请输入用户名');
            return;
        }

        fetch('../php/sendEmail/sendCode.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `username=${encodeURIComponent(username)}`
        })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    remind('验证码已发送至您的邮箱，请注意查收！');
                } else {
                    remind(data.message);
                }
            })
            .catch(error => {
                console.error('发送验证码失败:', error);
                remind('网络错误，请重试');
            });
    }

//检查验证码

function check() {
    const code = document.getElementById('code').value.trim();
    const username = document.getElementById('username').value.trim();

    if (!code) {
        remind('请输入验证码');
        return;
    }

    if (!username) {
        remind('请输入用户名');
        return;
    }

    fetch('../php/checkCode.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `code=${encodeURIComponent(code)}&username=${encodeURIComponent(username)}`
    })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                remind('登录成功');
                setTimeout(() => {
                    window.location.href = data.redirect;
                }, 1000);
            } else {
                remind(data.message);
            }
        })
        .catch(error => {
            console.error('验证失败:', error);
            remind('网络错误，请重试');
        });
}






function remind(n){
    document.getElementById('Dialog').style.display = 'block';
    document.getElementById('main-content').textContent = n;
    setTimeout(function(){
        document.getElementById('Dialog').style.display = 'none';
    },3000);
}