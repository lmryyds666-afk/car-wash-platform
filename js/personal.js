//换头像以及平滑滚动
document.addEventListener('DOMContentLoaded', function () {
    // 确保文件输入框存在
    const avatarInput = document.getElementById('avatar');
    if (avatarInput) {
        avatarInput.addEventListener('change', function (e) {
            if (!e.target.files || e.target.files.length === 0) {
                remind('没有选择文件');
                return;
            }

            const file = e.target.files[0];
            // 检查文件类型
            const formData = new FormData();
            formData.append('avatar', file);

            console.log('开始发送请求'); // 调试信息
            fetch('php/head.php', {
                method: 'POST',
                body: formData
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('网络响应不正常');
                    }
                    return response.text().then(text => {
                        try {
                            return JSON.parse(text);
                        } catch (e) {
                            throw new Error('无效的JSON响应');
                        }
                    });
                })
                .then(data => {
                    if (data.success) {
                        document.querySelector('.profile-avatar').src = 'php/get/getHead.php?' + new Date().getTime();
                    } else {
                        alert('头像上传失败：' + (data.message || '未知错误'));
                    }
                })
                .catch(error => {
                    console.error('请求失败:', error);
                    alert('上传过程中发生错误或者文件分辨率过大：' + error.message);
                });

        });
    }
    // 获取元素
    const navItems = document.querySelectorAll('.nav-item');

    // 修改导航栏点击事件
    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('data-content');
            const targetSection = document.getElementById(target);

            // 平滑滚动到目标位置
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    })
})

//星级评分
let currentRating = -1;
document.addEventListener("DOMContentLoaded", function () {
    const stars = document.querySelectorAll("#rating-star .star");
    let isDragging = false;

    // 悬停效果
    stars.forEach(star => {
        star.addEventListener("mouseover", function () {
            if (!isDragging) return;
            highlightStars(this.dataset.value);
        });

        star.addEventListener("click", function () {
            currentRating = this.dataset.value;
            highlightStars(currentRating);
        });
    });
    // 防止鼠标拖动选中文字
    document.getElementById('rating-star').addEventListener('mousedown', function (e) {
        e.preventDefault();
    });

    // 鼠标按下开始拖动
    document.getElementById("rating-star").addEventListener("mousedown", function () {
        isDragging = true;
    });

    // 鼠标松开结束拖动
    document.addEventListener("mouseup", function () {
        isDragging = false;
        // 可选：清除 hover 状态
        clearHover();
    });

    // 鼠标移出整个评分区时清除 hover
    document.getElementById("rating-star").addEventListener("mouseout", function () {
        if (!isDragging) {
            clearHover();
        }
    });

    // 高亮函数
    function highlightStars(rating) {
        stars.forEach(star => {
            if (parseInt(star.dataset.value) <= rating) {
                star.classList.add("active", "hover");
            } else {
                star.classList.remove("active", "hover");
            }
        });
    }

    // 清除 hover 状态
    function clearHover() {
        stars.forEach(star => {
            star.classList.remove("hover");
        });
    }
});


window.onload = function () {
    const loading = document.getElementById('loading');
    if (loading) {
        setTimeout(() => {
            loading.style.display = 'none';
        }, 500);
    }
    fetchUserRinse();
    fetchUserFinishRinse();
    const username = localStorage.getItem('username');
    if (username) {
        const loginLink = document.getElementById('username');
        const name = document.getElementById('name');
        const level = document.getElementById('level');
        const mail = document.getElementById('mail');
        const nickname = document.getElementById('nickname');
        let email = document.getElementById('email');
        if (loginLink) {
            loginLink.textContent = `${username}`;
            name.textContent = `${username}`;
            level.textContent = `${localStorage.getItem('level')}`;
            mail.textContent = `${localStorage.getItem('mail')}`;
            nickname.value = `${username}`;
            email.value = `${localStorage.getItem('mail')}`;
        }

        // 初始化时检查并设置默认头像
        const avatarImg = document.querySelector('.profile-avatar');
        if (avatarImg) {
            // 添加时间戳避免缓存
            avatarImg.src = 'php/get/getHead.php?' + new Date().getTime();

            // 添加错误处理，如果头像加载失败则显示默认头像
            avatarImg.onerror = function() {
                this.src = 'picture/OIP-C.jpg';
            };
        }
    } else {
        alert('请先登录！');
        window.location.href = 'Login.html';
    }
};

//修改个人信息
//名字修改
async function editN(){
    event.preventDefault();//阻止表单默认提交
    const username = localStorage.getItem('username');
    const nickname = document.getElementById('nickname').value.trim();

    // 添加输入验证
    if (!nickname) {
        remind('昵称和邮箱不能为空');
        return;
    }
    else if (nickname === username){
        remind('新昵称不能与旧昵称相同');
        return;
    }

    try {
        // 使用FormData格式发送数据
        const formData = new FormData();
        formData.append('nickname', nickname);
        formData.append('username', username);

        const response = await fetch('php/update/updateN.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '修改成功'){
            remind('修改成功');
            fetchUserRinse();
            localStorage.setItem('username', nickname);
        }else if(data === '用户名已存在'){
            remind('用户名已存在');
        }else {
            alert(data); // 显示服务器返回的错误信息
        }
    } catch (error) {
        console.error('更新出错:', error);
        alert('更新过程中发生错误: ' + error.message);
    }
}
//密码修改
async function editP(){
    event.preventDefault();
    const username = localStorage.getItem('username');
    const oldPW = document.getElementById('oldPW').value.trim();
    const password = document.getElementById('PW').value.trim();
    const cpassword = document.getElementById('PWs').value.trim();
    if (oldPW === '' || password === '' || cpassword === '') {
        remind('密码不能为空');
        return;
    }
    if (password !== cpassword) {
        remind('两次输入的密码不一致');
        return;
    }
    else if(password === oldPW){
        remind('新密码不能与旧密码相同');
        return;
    }
    try {
        const formData = new FormData();
        formData.append('oldPW', oldPW);
        formData.append('password', password);
        formData.append('username', username);
        const response = await fetch('php/update/updateP.php', {
            method: 'POST',
            body: formData
        });
        const data = await response.text();
        if (data === '修改成功'){
            remind('修改成功');
            fetchUserRinse();
            localStorage.setItem('mail', password);
        }
        else if(data === '密码错误'){
            remind('旧密码错误，请重试！');
        }
    }
    catch (error) {
        remind('更新出错:', error);
    }
}
//邮箱修改
async function editE(){
    event.preventDefault();
    const username = localStorage.getItem('username');
    const email = localStorage.getItem('mail');
    const Nemail = document.getElementById('email').value.trim();

    // 添加输入验证
    if ( !Nemail) {
        remind('邮箱不能为空');
        return;
    }else if (Nemail === email){
        remind('新邮箱不能与旧邮箱相同');
        return;
    }

    try {
        // 使用FormData格式发送数据
        const formData = new FormData();
        formData.append('Nemail', Nemail);
        formData.append('username', username);

        const response = await fetch('php/update/updateE.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '修改成功'){
            remind('修改成功');
            fetchUserRinse();
            localStorage.setItem('mail', Nemail);
        }else {
            alert(data); // 显示服务器返回的错误信息
        }
    } catch (error) {
        console.error('更新出错:', error);
        alert('更新过程中发生错误: ' + error.message);
    }
}

//评价功能
async function rating(){
    closeRatingOverlay();
    event.preventDefault();
    const username = localStorage.getItem('username');
    // const date = document.getElementById('ratingDate').value.trim();
    const comment = document.getElementById('ratingContent').value.trim();
    const rating = currentRating;
    if (currentRating === -1) {
        alert('请选择评价星级！');
        return;
    }
    else if (comment === '') {
        alert('请填写评价内容！');
        return;
    }
    remind(rating);
    remind('正在提交评价...');
    try {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('rating', rating);
        formData.append('comment', comment);
        const response = await fetch('php/addRating.php', {
            method: 'POST',
            body: formData
        });
        const data = await response.text();
        if (data === '成功'){
            remind('评价成功，感谢您的评论，我们会更加努力！');
        }else {
            remind("出现错误，请稍后再试！"+data); // 显示服务器返回的错误信息
        }
    }
    catch (error) {
        console.error('更新出错:', error);
        alert('更新过程中发生错误: ' + error.message);
    }
}

// 获取该用户的预约列表
function fetchUserRinse() {
    const tbody = document.getElementById('user-book');

    fetch('php/get/getUserRinse.php')
        .then(response => response.json())
        .then(data => {
            tbody.innerHTML = ''; // 清空现有内容

            // 检查数据是否为数组
            if (Array.isArray(data)) {
                data.forEach(record => {
                    if (record.status === '已完成') return;
                    const row = document.createElement('tr');

                    //创建并添加车牌号单元格
                    const carCell = document.createElement('td');
                    carCell.textContent = record.car || '无车牌号';
                    carCell.style.backgroundColor = 'rgba(106,106,106,0.06)'; // 设置背景颜色
                    carCell.style.border = '1px solid black';
                    row.appendChild(carCell);

                    // 创建并添加日期单元格
                    const dateCell = document.createElement('td');
                    dateCell.textContent = record.date || '无日期';
                    dateCell.style.backgroundColor = 'rgba(106,106,106,0.06)'; // 设置背景颜色
                    dateCell.style.border = '1px solid black';
                    row.appendChild(dateCell);

                    // 创建并添加时间单元格
                    const timeCell = document.createElement('td');
                    timeCell.textContent = record.time || '无时间';
                    timeCell.style.backgroundColor = 'rgba(106,106,106,0.12)'; // 设置背景颜色
                    timeCell.style.border = '1px solid black';
                    row.appendChild(timeCell);

                    // 创建并添加状态单元格
                    const statusCell = document.createElement('td');
                    statusCell.textContent = record.status || '无状态';
                    // 根据状态设置不同背景颜色
                    if (statusCell.textContent === '已取消') {
                        statusCell.style.backgroundColor = 'rgba(251,188,188,0.66)'; // 红色背景
                    }
                    else if (statusCell.textContent === '待确认') {
                        statusCell.style.backgroundColor = 'rgba(251,251,180,0.58)'; // 黄色背景
                    }
                    else if (statusCell.textContent === '已确认') {
                        statusCell.style.backgroundColor = 'rgba(186,250,186,0.56)'; // 绿色背景
                    }
                    else if (statusCell.textContent === '已完成') {
                        statusCell.style.backgroundColor = 'rgba(163,163,163,0.56)'; // 灰色背景
                    }
                    statusCell.style.border = '1px solid black';
                    row.appendChild(statusCell);

                    tbody.appendChild(row);
                });
            } else {
                console.error('返回的数据不是数组:', data);
            }
        })
        .catch(error => {
            console.error('获取预约数据失败:', error);
            return false;
        });
}

//获取该用户的完成列表
function fetchUserFinishRinse() {
    const tbody = document.getElementById('user-finish');

    fetch('php/get/getUserRinse.php')
        .then(response => response.json())
        .then(data => {
            tbody.innerHTML = ''; // 清空现有内容

            // 检查数据是否为数组
            if (Array.isArray(data)) {
                data.forEach(record => {
                    if (record.status === '已完成') {
                    const row = document.createElement('tr');

                    //创建并添加车牌号单元格
                    const carCell = document.createElement('td');
                    carCell.textContent = record.car || '无车牌号';
                    carCell.style.backgroundColor = 'rgba(106,106,106,0.06)'; // 设置背景颜色
                    carCell.style.border = '1px solid black';
                    row.appendChild(carCell);

                    // 创建并添加日期单元格
                    const dateCell = document.createElement('td');
                    dateCell.textContent = record.date || '无日期';
                    dateCell.style.backgroundColor = 'rgba(106,106,106,0.06)'; // 设置背景颜色
                    dateCell.style.border = '1px solid black';
                    row.appendChild(dateCell);

                    // 创建并添加时间单元格
                    const timeCell = document.createElement('td');
                    timeCell.textContent = record.time || '无时间';
                    timeCell.style.backgroundColor = 'rgba(106,106,106,0.12)'; // 设置背景颜色
                    timeCell.style.border = '1px solid black';
                    row.appendChild(timeCell);

                    // 创建并添加状态单元格
                    const statusCell = document.createElement('td');
                    statusCell.textContent = '已完成';
                    statusCell.style.border = '1px solid black';
                    row.appendChild(statusCell);
                    tbody.appendChild(row);
                    }
                });
            } else {
                console.error('返回的数据不是数组:', data);
            }
        })
        .catch(error => {
            console.error('获取预约数据失败:', error);
            return false;
        });
}

// 取消预约功能
async function cancelBook(){
    const username = localStorage.getItem('username');
    const datetime = document.getElementById('cancelRinse').value
    if (datetime) {
        try {
            const formData = new FormData();
            formData.append('name', username);
            formData.append('date', datetime);

            const response = await fetch('php/cancelDate.php', {
                method: 'POST',
                body: formData
            });
            const result = await response.text();
            if (result === "成功") {
                remind('取消成功');
                document.getElementById('changeS').style.display = 'none';
                fetchUserRinse();
            }else if (result === "订单已完成，无法更改！"){
                remind('订单已完成，无法更改！');
            }else if (result === "失败"){
                alert("取消失败，请联系管理员");
                document.getElementById('changeS').style.display = 'none';
            }
        }
        catch (error) {
            alert('出现错误，请稍后重试');
            document.getElementById('changeS').style.display = 'none';
        }
    }
    else {
        remind('请输入车牌号');
    }

}

//提醒框
function remind(n){
    document.getElementById('Dialog').style.display = 'block';
    document.getElementById('main-content').textContent = n;
    setTimeout(function(){
        document.getElementById('Dialog').style.display = 'none';
    },3000);
}

// 退出登录功能
async function logout() {
    if (confirm('确定要退出登录吗？')) {
        const username = localStorage.getItem('username');
        // 先清除token
        try {
            const response = await fetch('php/cleanToken.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: `username=${encodeURIComponent(username)}`
            });
            const result = await response.text();
            if (result === "成功") {
                // 清空localStorage中的所有数据
                localStorage.clear();
                // localStorage.removeItem('username');
                if(confirm('是否登录其他账号')){window.location.href = 'Login.html';}
                else window.location.href = 'index.html';

            } else if (result === "失败"){
                remind('退出失败，请稍后再试')
            }
        }
        catch (error) {
            alert('出现错误，请稍后重试');
        }
    }
}
// 注销账号功能
async function cancel() {
    if (confirm('该过程不可逆，是否继续？')) {
        if (confirm('确定要注销账号吗？')) {
            const username = localStorage.getItem('username');
            // 发送请求到后端
            try {
                const response = await fetch('php/cancelUser.php', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    body: `username=${encodeURIComponent(username)}`
                });
                const result = await response.text();
                if (result === "注销成功")
                    alert("注销成功");
                else if (result === "注销失败")
                    alert("注销失败，请稍后再试");
            }
            catch (error) {
                alert('出现错误，请稍后重试');
            }
            // 清空localStorage中的所有数据
            localStorage.clear();
            window.location.href = 'index.html';
        }
    }
}