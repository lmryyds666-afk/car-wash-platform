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



// // 获取滚动容器和所有服务项
// const scrollContainer = document.querySelector('.service-scroll-container');
// const serviceItems = document.querySelectorAll('.service-item');
//
// // 克隆第一项并添加到末尾以实现无缝循环
// const firstItemClone = serviceItems[0].cloneNode(true);
// scrollContainer.appendChild(firstItemClone);
//
// // 自动滚动功能
// let isHovered = false;
// let scrollInterval;
//
// function startAutoScroll() {
//     scrollInterval = setInterval(() => {
//         if (!isHovered) {
//             scrollContainer.scrollBy({
//                 left: 300,
//                 behavior: 'smooth'
//             });
//
//             // 检查是否滚动到克隆项
//             if (scrollContainer.scrollLeft + scrollContainer.clientWidth >= scrollContainer.scrollWidth) {
//                 scrollContainer.scrollTo({
//                     left: 0,
//                     behavior: 'auto'
//                 });
//             }
//         }
//     }, 3000); // 每3秒滚动一次
// }
//
// // 鼠标悬停时暂停自动滚动
// scrollContainer.addEventListener('mouseenter', () => {
//     isHovered = true;
//     clearInterval(scrollInterval);
// });
//
// scrollContainer.addEventListener('mouseleave', () => {
//     isHovered = false;
//     startAutoScroll();
// });
//
// // 初始化自动滚动
// startAutoScroll();
//
// // 鼠标滚轮控制
// scrollContainer.addEventListener('wheel', (e) => {
//     e.preventDefault();
//     scrollContainer.scrollBy({
//         left: e.deltaY < 0 ? -300 : 300,
//         behavior: 'smooth'
//     });
// });