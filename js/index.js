//轮播图
document.addEventListener("DOMContentLoaded", function () {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function showNextSlide() {
        // 移除当前 slide 的 active 类
        slides[currentSlide].classList.remove('active');

        // 更新到下一张 slide
        currentSlide = (currentSlide + 1) % slides.length;

        // 添加 active 类到新的 slide
        slides[currentSlide].classList.add('active');
    }

    // 初始化：显示第一张 slide
    slides[currentSlide].classList.add('active');

    // 每隔 5 秒切换一次背景图
    setInterval(showNextSlide, 5000);
});

// 监听鼠标滚动，导航栏滚动时添加类名
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) { // 当用户滚动超过 50px
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

window.onload = function() {

    window.resizeTo(1200, 800); // 设置窗口大小

    // 检查本地是否有token
    const token = localStorage.getItem('token');
    if (token) {
        // 如果有token，自动登录
        fetch('php/autoLogin.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `token=${encodeURIComponent(token)}`
        })
            .then(response => response.json())
            .then(data => {
                if (data.status === '登录成功') {
                    localStorage.setItem('username', data.username);
                    // 更新页面中的登录状态
                    const userHead = document.getElementById('userHead');
                    const loginLink = document.getElementById('loginLink');
                    const userstats = localStorage.getItem('level');
                    if (loginLink) {
                        loginLink.textContent = data.username;
                        loginLink.style.fontSize = '20px';
                        loginLink.style.color = 'black';
                        if (userstats === '管理员') {
                            loginLink.href = 'admin.html';
                            userHead.href = 'admin.html';
                            loginLink.style.fontWeight = 'bold';
                        }else if (userstats === '超级管理员') {
                            loginLink.href = 'superAdmin.html';
                            userHead.href = 'superAdmin.html';
                            loginLink.style.fontWeight = 'bold';
                        }
                        else{
                            loginLink.href = 'personal.html';
                            userHead.href = 'personal.html';
                            loginLink.style.fontWeight = 'bold';
                        }
                    }
                    // 设置头像
                    const avatarImg = document.querySelector('.profile-avatar');
                    if (avatarImg) {
                        avatarImg.src = 'php/get/getHead.php?' + new Date().getTime();
                        avatarImg.onerror = function() {
                            this.src = 'picture/OIP-C.jpg';
                        }
                    }
                }
            })
            .catch(error => {
                console.error('自动登录失败:', error);
            });
    }

    // 从localStorage获取用户名
    const username = localStorage.getItem('username');
    const avatarImg = document.querySelector('.profile-avatar');

    if (username) {
        // 更新页面中的登录状态
        const userHead = document.getElementById('userHead');
        const loginLink = document.getElementById('loginLink');
        if (loginLink) {
            loginLink.textContent = username;
            loginLink.style.color = 'black';
            loginLink.style.fontSize = '20px';
            loginLink.style.fontWeight = 'bold';
            loginLink.href = 'personal.html';
            userHead.href = 'personal.html';
        }
        // 初始化时检查并设置默认头像
        if (avatarImg) {
            // 添加时间戳避免缓存
            avatarImg.src = 'php/get/getHead.php?' + new Date().getTime();

            // 添加错误处理，如果头像加载失败则显示默认头像
            avatarImg.onerror = function() {
                this.src = 'picture/OIP-C.jpg'; // 确保路径与PHP文件一致
            }
        }
    } else {
        // 如果没有用户名，显示默认登录链接
        const loginLink = document.getElementById('loginLink');
        if (loginLink) {
            loginLink.textContent = '登录';
            loginLink.href = 'login.html';
        }
        // 强制显示默认头像
        if (avatarImg) {
            avatarImg.src = 'picture/OIP-C.jpg';
        }
    }
}

//  搜索功能
async function searchInfo() {
    const searchInput = document.getElementById('search').value.trim();
    if (searchInput === '') {
        alert('请输入要搜索的信息');
        return;
    }
    try {
        window.location.href = `search.html?q=${encodeURIComponent(searchInput)}`;
    }
    catch (error) {
        alert('搜索过程中出现错误，请稍后重试');
        return false;
    }
}