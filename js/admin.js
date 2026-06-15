// 页面加载时获取数据
window.onload = function() {
    const username = localStorage.getItem('username');
    const loading = document.getElementById('loading');
    if (loading) {
        setTimeout(() => {
            loading.style.display = 'none';
        }, 500);
    }
    if (!username) {
        alert('请先登录！');
        window.location.href = 'Login.html';
    }
    fetchCustomerRinse();
    fetchUserRinse();
    fireAndForget(fetchMyRinse());
    fireAndForget(fetchMyRinseDone());
    const avatarImg = document.querySelector('.profile-avatar');
    if (avatarImg) {
        // 添加时间戳避免缓存
        avatarImg.src = 'php/get/getHead.php?' + new Date().getTime();

        // 添加错误处理，如果头像加载失败则显示默认头像
        avatarImg.onerror = function() {
            this.src = 'picture/OIP-C.jpg';
        };
    }
};

// 页面中的换头像，禁止滚轮，修改导航栏点击事件等
document.addEventListener('DOMContentLoaded', function () {
    // 确保文件输入框存在
    const avatarInput = document.getElementById('avatar');
    if (avatarInput) {
        avatarInput.addEventListener('change', function (e) {
            if (!e.target.files || e.target.files.length === 0) {
                console.log('没有选择文件');
                return;
            }
            const file = e.target.files[0];
            console.log('选择的文件:', file.name, file.size, file.type); // 调试信息
            // 检查文件类型
            const formData = new FormData();
            formData.append('avatar', file);

            console.log('开始发送请求'); // 调试信息
            fetch('php/head.php', {
                method: 'POST',
                body: formData
            })
                .then(response => {
                    console.log('收到响应:', response.status);
                    if (!response.ok) {
                        throw new Error('网络响应不正常');
                    }
                    return response.text().then(text => {
                        try {
                            return JSON.parse(text);
                        } catch (e) {
                            console.error('解析JSON失败:', text);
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

    // 禁止滚轮
    // const contentArea = document.getElementById('contentArea');
    // if (contentArea) {
    //     contentArea.addEventListener('wheel', function(e) {
    //         if (e.ctrlKey) {
    //             // 允许Ctrl+滚轮缩放
    //             return;
    //         }
    //         e.preventDefault();
    //     }, { passive: false });
    // }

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


// 获取客户预约列表
function fetchCustomerRinse() {

    const tbody = document.getElementById('user-book');
    if (!tbody) {
        console.error('未找到ID为user-book的元素');
        return;
    }
    //发送请求获取数据
    fetch('php/get/getAllUserRinse.php')
        .then(response => response.json())
        .then(data => {
            tbody.innerHTML = ''; // 清空现有内容

            // 检查数据是否为数组
            if (Array.isArray(data)) {
                data.forEach(record => {
                    const row = document.createElement('tr');

                    // 创建并添加姓名单元格
                    const nameCell = document.createElement('td');
                    nameCell.textContent = record.name || '无姓名';
                    nameCell.style.backgroundColor = 'rgba(106,106,106,0.17)'; // 设置背景颜色
                    nameCell.style.border = '1px solid black';
                    row.appendChild(nameCell);

                    //创建并添加车牌号码单元格
                    const carNumberCell = document.createElement('td');
                    carNumberCell.textContent = record.car || '无车牌号';
                    carNumberCell.style.backgroundColor = 'rgba(106,106,106,0.16)'; // 设置背景颜色
                    carNumberCell.style.border = '1px solid black';
                    row.appendChild(carNumberCell);

                    // 创建并添加日期单元格
                    const dateCell = document.createElement('td');
                    dateCell.textContent = record.date || '无日期';
                    dateCell.style.backgroundColor = 'rgba(106,106,106,0.17)'; // 设置背景颜色
                    dateCell.style.border = '1px solid black';
                    row.appendChild(dateCell);

                    // 创建并添加地点时间段单元格
                    const timeCell = document.createElement('td');
                    timeCell.textContent = record.time || '无时间';
                    timeCell.style.backgroundColor = 'rgba(106,106,106,0.16)'; // 设置背景颜色
                    timeCell.style.border = '1px solid black';
                    row.appendChild(timeCell);

                    // 创建并添加联系方式单元格
                    const contactCell = document.createElement('td');
                    contactCell.textContent = record.email || '无联系方式';
                    contactCell.style.backgroundColor = 'rgba(106,106,106,0.17)'; // 设置背景颜色
                    contactCell.style.border = '1px solid black';
                    row.appendChild(contactCell);
                    row.style.border = '1px solid black';

                    // 创建并添加状态单元格
                    const statusCell = document.createElement('td');
                    statusCell.textContent = record.status || '无状态';
                    // 根据状态设置不同背景颜色
                    if (statusCell.textContent === '已取消') {
                        statusCell.style.backgroundColor = 'rgba(251,188,188,0.66)'; // 红色背景
                    } else if (statusCell.textContent === '待确认') {
                        statusCell.style.backgroundColor = 'rgba(251,251,180,0.58)'; // 黄色背景
                    } else if (statusCell.textContent === '已确认') {
                        statusCell.style.backgroundColor = 'rgba(186,250,186,0.56)'; // 绿色背景
                    } else if (statusCell.textContent === '已完成') {
                        statusCell.style.backgroundColor = 'rgba(163,163,163,0.56)'; // 灰色背景
                    }
                    statusCell.style.border = '1px solid black';
                    row.appendChild(statusCell);


                    tbody.appendChild(row);
                })
            } else {
                console.error('返回的数据不是数组:', data);
            }
        })
        .catch(error => {
            console.error('获取预约数据失败:', error);
            return false;
        });
}


//获取用户完成的列表
function fetchUserRinse() {
    const tbody = document.getElementById('user-finish');
    if (!tbody) {
        console.error('未找到ID为user-finish的元素');
        return;
    }
    fetch('php/get/getFinishOrder.php')
        .then(response => {
            return response.json();
        })
        .then(data => {
            tbody.innerHTML = '';
            // 检查数据是否为数组
            if (Array.isArray(data)) {
                // 按日期从最近到最远排序
                data.sort((a, b) => new Date(b.date) - new Date(a.date));
                data.forEach((record) => {
                    const row = document.createElement('tr');

                    // 创建并添加姓名单元格
                    const nameCell = document.createElement('td');
                    nameCell.textContent = record.name;
                    nameCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                    nameCell.style.border = '1px solid black';
                    row.appendChild(nameCell);

                    // 创建并添加车牌号单元格
                    const carCell = document.createElement('td');
                    carCell.textContent = record.car;
                    carCell.style.backgroundColor = 'rgba(255,255,255,0.16)'; // 设置背景颜色
                    carCell.style.border = '1px solid black';
                    row.appendChild(carCell);

                    // 创建并添加联系单元格
                    const phoneCell = document.createElement('td');
                    phoneCell.textContent = record.email;
                    phoneCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                    phoneCell.style.border = '1px solid black';
                    row.appendChild(phoneCell);

                    // 创建并添加用户属性单元格
                    const statsCell = document.createElement('td');
                    statsCell.textContent = record.date;
                    statsCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                    statsCell.style.border = '1px solid black';
                    row.appendChild(statsCell);

                    // 创建并添加用户属性单元格
                    const timeCell = document.createElement('td');
                    timeCell.textContent = record.time;
                    timeCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                    timeCell.style.border = '1px solid black';
                    row.appendChild(timeCell);

                    // 创建并添加用户属性单元格
                    const statusCell = document.createElement('td');
                    statusCell.textContent = record.status;
                    statusCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                    statusCell.style.border = '1px solid black';
                    row.appendChild(statusCell);

                    tbody.appendChild(row);
                });

                // 统计每一天完成的订单数量
                const dateCounts = {};
                data.forEach(record => {
                    const date = record.date.split(' ')[0]; // 假设日期格式为 "YYYY-MM-DD HH:MM:SS"
                    if (dateCounts[date]) {
                        dateCounts[date]++;
                    } else {
                        dateCounts[date] = 1;
                    }
                });

                // 按日期升序排序
                const sortedDates = Object.keys(dateCounts).sort((a, b) => new Date(a) - new Date(b));
                const sortedDateCounts = {};
                sortedDates.forEach(date => {
                    sortedDateCounts[date] = dateCounts[date];
                });

                // 渲染柱状图
                renderChart(sortedDateCounts);
            } else {
                console.error('返回的数据不是数组:', data);
            }
        })
        .catch(error => {
            console.error('获取预约数据失败:', error);
            return false;
        });
}


//获取我确定的预约列表
async function fetchMyRinse() {
    const tbody = document.getElementById('my-book');
    if (!tbody) {
        remind('未找到ID为my-book的元素', 'error');
        return;
    }
    const adName = localStorage.getItem('username');
    try {
        const formData = new FormData();
        formData.append('adName', adName);

        const response = await fetch('php/get/getMyRinse.php', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        tbody.innerHTML = '';
        // 检查数据是否为数组
        if (Array.isArray(data)) {
            // 按日期从最近到最远排序
            data.sort((a, b) => new Date(b.date) - new Date(a.date));
            data.forEach((record) => {
                const row = document.createElement('tr');

                // 创建并添加姓名单元格
                const nameCell = document.createElement('td');
                nameCell.textContent = record.name;
                nameCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                nameCell.style.border = '1px solid black';
                row.appendChild(nameCell);

                // 创建并添加车牌号单元格
                const carCell = document.createElement('td');
                carCell.textContent = record.car;
                carCell.style.backgroundColor = 'rgba(255,255,255,0.16)'; // 设置背景颜色
                carCell.style.border = '1px solid black';
                row.appendChild(carCell);

                // 创建并添加时间属性单元格
                const statsCell = document.createElement('td');
                statsCell.textContent = record.date;
                statsCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                statsCell.style.border = '1px solid black';
                row.appendChild(statsCell);

                // 创建并添加地点单元格
                const timeCell = document.createElement('td');
                timeCell.textContent = record.time;
                timeCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                timeCell.style.border = '1px solid black';
                row.appendChild(timeCell);

                // 创建并添加联系单元格
                const phoneCell = document.createElement('td');
                phoneCell.textContent = record.email;
                phoneCell.style.backgroundColor = 'rgba(255,255,255,0.17)'; // 设置背景颜色
                phoneCell.style.border = '1px solid black';
                row.appendChild(phoneCell);

                tbody.appendChild(row);
            });
        }
        else {
            console.error('返回的数据不是数组:', data);
        }
    }
    catch (error) {
        remind(error); // 显示服务器返回的错误信息
    }
}

//获取我完成的订单
async function fetchMyRinseDone() {
    const tbody = document.getElementById('my-book-done');
    if (!tbody) {
        remind('未找到ID为my-book-done的元素', 'error');
        return;
    }
    const adName = localStorage.getItem('username');
    try {
        const formData = new FormData();
        formData.append('adName', adName);
        const response = await fetch('php/get/getMyRinseDone.php', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        tbody.innerHTML = '';
        if (Array.isArray(data)) {
            data.sort((a, b) => new Date(b.date) - new Date(a.date));
            data.forEach((record) => {
                const row = document.createElement('tr');
                const nameCell = document.createElement('td');
                nameCell.textContent = record.name;
                nameCell.style.backgroundColor = 'rgba(255,255,255,0.17)';
                nameCell.style.border = '1px solid black';
                row.appendChild(nameCell);

                const carCell = document.createElement('td');
                carCell.textContent = record.car;
                carCell.style.backgroundColor = 'rgba(255,255,255,0.16)';
                carCell.style.border = '1px solid black';
                row.appendChild(carCell);

                const statsCell = document.createElement('td');
                statsCell.textContent = record.date;
                statsCell.style.backgroundColor = 'rgba(255,255,255,0.17)';
                statsCell.style.border = '1px solid black';
                row.appendChild(statsCell);

                const timeCell = document.createElement('td');
                timeCell.textContent = record.time;
                timeCell.style.backgroundColor = 'rgba(255,255,255,0.17)';
                timeCell.style.border = '1px solid black';
                row.appendChild(timeCell);

                const phoneCell = document.createElement('td');
                phoneCell.textContent = record.email;
                phoneCell.style.backgroundColor = 'rgba(255,255,255,0.17)';
                phoneCell.style.border = '1px solid black';
                row.appendChild(phoneCell);
                tbody.appendChild(row);
            })
        }
        else {
            console.error('返回的数据不是数组:', data);
        }
    }
    catch (error) {
        remind(error);
    }
}

//退订预约
async function rinseReback(){
    const rinseCar = document.getElementById('cCarCode').value;
    const rinseDate = document.getElementById('cDate').value;
    const adName = localStorage.getItem('username');
    if (!rinseCar || !rinseDate) {
        remind('请选择车辆和日期！');
        return;
    }
    try {
        const formData = new FormData();
        formData.append('car', rinseCar);
        formData.append('date', rinseDate);
        formData.append('adName', adName);

        const response = await fetch('php/confirmDate/rinseReback.php', {
            method: 'POST',
            body: formData,
        })

        const data = await response.text();
        if (data === '成功') {
            remind('退订成功');
        }
        else if(data === '该预约信息不存在，请确认！'){
            remind('该预约信息不存在，请确认！');
        }
        else if(data === '订单已完成，无法更改！'){
            remind('订单已完成，无法更改！');
        }
        else if (data === '失败') {
            remind('退订失败，请稍后再试');
        }
        fetchCustomerRinse();
        await fetchMyRinse();
        fetchUserRinse();
    }
    catch (error) {
        remind(error.message); // 显示服务器返回的错误信息
    }
}


// 取消预约
async function cancelCuster() {
    const rinseCar = document.getElementById('carCode').value;
    const rinseDate = document.getElementById('date').value;
    if (!rinseCar || !rinseDate) {
        remind('请选择车辆和日期！');
        return;
    }
    try {
        const formData = new FormData();
        formData.append('car', rinseCar);
        formData.append('date', rinseDate);

        const response = await fetch('php/confirmDate/cancelRinse.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '成功') {
            remind('取消成功，请告知顾客！');
            await getEmail(); // 获取邮箱并发送邮件
            fetchCustomerRinse();
        } else if (data === '失败') {
            remind('请确定该用户是否在该时段预约！');
        } else {
            alert(data); // 显示服务器返回的错误信息
        }
    } catch (error) {
        console.error('取消出错:', error);
        alert('取消过程中发生错误: ' + error.message);
    }
}

// 确认预约
async function confirmCuster() {
    const rinseCar = document.getElementById('carCode').value;
    const rinseDate = document.getElementById('date').value;
    const adName = localStorage.getItem('username');
    if(!rinseCar || !rinseDate){
        remind('请选择车辆和日期！');
        return;
    }
    try {
        const formData = new FormData();
        formData.append('car', rinseCar);
        formData.append('date', rinseDate);
        formData.append('adName', adName);

        const response = await fetch('php/confirmDate/confirmRinse.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '成功'){
            remind('确认成功，请在当天前往约定地点进行清洗！');
            fireAndForget(fetchMyRinse());
            fireAndForget(getSEmail());// 获取邮箱并发送邮件
            fetchCustomerRinse();
        }else if(data === '失败'){
            remind('请确定该用户是否在该时段预约！');
        }else {
            alert(data); // 显示服务器返回的错误信息
        }
    } catch (error) {
        console.error('更新出错:', error);
        alert('更新过程中发生错误: ' + error.message);
    }
}

// 完成预约
async function finishCuster() {
    const rinseCar = document.getElementById('cCarCode').value;
    const rinseDate = document.getElementById('cDate').value;
    const adName = localStorage.getItem('username');
    if(!rinseCar || !rinseDate){
        alert('请选择用户和日期！');
        return;
    }
    try {
        const formData = new FormData();
        formData.append('car', rinseCar);
        formData.append('date', rinseDate);
        formData.append('adName', adName);

        const response = await fetch('php/confirmDate/finishRinse.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '成功'){
            fetchCustomerRinse();
            fetchUserRinse();
            alert('订单已完成，请注意是否完成顾客所需服务！');
        }else if(data === '失败'){
            alert('请确定该用户是否在该时段预约！');
        }else {
            alert(data); // 显示服务器返回的错误信息
        }
    } catch (error) {
        console.error('更新出错:', error);
        alert('更新过程中发生错误: ' + error.message);
    }
}

//  获取用户邮件（取消）
async function getEmail() {
    const rinseCar = document.getElementById('carCode').value;
    const rinseDate = document.getElementById('date').value;
    const reason = document.getElementById('cancelReason').value;
    if (!rinseCar || !rinseDate || !reason) {
        remind('请选择车辆、日期并填写取消原因！');
        return;
    }
    try {
        const formData = new FormData();
        formData.append('carCode', rinseCar);
        formData.append('date', rinseDate);

        const response = await fetch('php/get/getEmail.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();
        if (data.success) {
            const email = data.email;
            const name = data.name;
            const time = data.time;
            await sendCancelEmail(email, name, time, rinseDate, rinseCar, reason); // 传递所有参数
        } else {
            alert(data.message || '获取邮箱失败');
        }
    } catch (error) {
        console.error('获取邮箱失败:', error);
        alert('获取邮箱过程中发生错误: ' + error.message);
    }
}

//  发送给指定的取消用户邮件
async function sendCancelEmail(email, name, time, date, car, reason) {
    try {
        const formData = new FormData();
        formData.append('email', email);
        formData.append('name', name);
        formData.append('time', time);
        formData.append('date', date);
        formData.append('car', car);
        formData.append('reason', reason);

        const response = await fetch('../php/sendEmail/cancelEmail.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '成功') {
            remind('取消邮件已发送');
        } else {
            alert('邮件发送失败: ' + data);
        }
    } catch (error) {
        console.error('邮件发送失败:', error);
        alert('邮件发送过程中发生错误: ' + error.message);
    }
}

//  获取用户邮件（成功）
async function getSEmail() {
    const rinseCar = document.getElementById('carCode').value;
    const rinseDate = document.getElementById('date').value;

    try {
        const formData = new FormData();
        formData.append('carCode', rinseCar);
        formData.append('date', rinseDate);

        const response = await fetch('php/get/getEmail.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();
        if (data.success) {
            const email = data.email;
            const name = data.name;
            const time = data.time;
            await sendConfirmEmail(email, name, time, rinseDate, rinseCar); // 传递所有参数
        } else {
            alert(data.message || '获取邮箱失败');
        }
    } catch (error) {
        console.error('获取邮箱失败:', error);
        alert('获取邮箱过程中发生错误: ' + error.message);
    }
}

// 发送给指定用户的确定预约邮件
async function sendConfirmEmail(email, name, time, date, car) {
    try {
        const formData = new FormData();
        formData.append('email', email);
        formData.append('name', name);
        formData.append('time', time);
        formData.append('date', date);
        formData.append('car', car);

        const response = await fetch('../php/sendEmail/confirmEmail.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.text();
        if (data === '邮件发送成功') {
            remind('通知邮件已发送');
        } else {
            alert('邮件发送失败: ' + data);
        }
    } catch (error) {
        console.error('邮件发送失败:', error);
        alert('邮件发送过程中发生错误: ' + error.message);
    }
}


//取消预约蒙版
function cancelReason() {
    // 显示蒙版和对话框
    document.getElementById('overlay').style.display = 'block';
    document.getElementById('cancelDialog').style.display = 'block';
}
//关闭对话框
function closeDialog(){
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('cancelDialog').style.display = 'none';
}
//提交取消原因
function submitCancel() {
    const reason = document.getElementById('cancelReason').value;
    if (reason) {
        // 这里可以添加提交取消原因的逻辑，比如发送到服务器
        remind('取消原因已提交: ' + reason);
        fireAndForget(cancelCuster());
        closeDialog();
    } else {
        remind('取消原因不能为空！');
    }
}


//图表的创建
let statisticsChart = null; // 用于存储图表实例
function renderChart(dateCounts) {
    const ctx = document.getElementById('statisticsChart').getContext('2d');
    if (!ctx) {
        console.error('Canvas context not found');
        return;
    }

    // 如果已经存在图表实例，先销毁
    if (statisticsChart) {
        statisticsChart.destroy();
    }

    // 提取日期和订单数量
    const labels = Object.keys(dateCounts);
    const data = Object.values(dateCounts);

    // 获取当前日期
    const currentDate = new Date();
    // 计算3天后的日期
    const tenDateBefore = new Date(currentDate);
    tenDateBefore.setDate(currentDate.getDate() + 3);
    const tenDateBeforeString = tenDateBefore.toISOString().split('T')[0];
    // 计算20天前的日期
    const tenDateAgo = new Date(currentDate);
    tenDateAgo.setDate(currentDate.getDate() - 20);
    const tenDateAgoString = tenDateAgo.toISOString().split('T')[0];


    // 创建柱状图
    statisticsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '完成订单数量',
                data: data,
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                x: {
                    type: 'time',
                    time: {
                        unit: 'day', // 按天显示
                        tooltipFormat: 'yyyy-MM-dd', // 工具提示格式
                        parser: 'yyyy-MM-dd' // 解析日期格式
                    },
                    min: tenDateAgoString, // 设置最小日期为一个月前
                    max: tenDateBeforeString, // 设置最大日期为当前日期
                    title: {
                        display: true,
                        text: '日期'
                    },
                    ticks: {
                        autoSkip: false // 禁用自动跳过标签
                    }
                },
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: '订单数量'
                    }
                }
            },
            plugins: {
                zoom: {
                    pan: {
                        enabled: true, // 启用平移
                        mode: 'x' // 仅水平平移
                    },
                    zoom: {
                        wheel: {
                            enabled: true // 启用滚轮缩放
                        },
                        pinch: {
                            enabled: true // 启用捏合缩放
                        },
                        mode: 'x' // 仅水平缩放
                    }
                }
            }
        }
    });
}


// 重置图表缩放
function resetZoom() {
    if (statisticsChart) {
        statisticsChart.resetZoom(); // 重置缩放
    }
}


//实现图表可以导出为图片
function exportChartAsImage() {
    const canvas = document.getElementById('statisticsChart');
    const image = canvas.toDataURL('image/png'); // 将图表转换为图片

    // 创建下载链接
    const link = document.createElement('a');
    link.href = image;
    link.download = '订单统计.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}


// 导出表格文件
function exportTableToExcel(tableId, filename) {
    const table = document.getElementById(tableId);
    const rows = Array.from(table.rows).map(row => Array.from(row.cells).map(cell => cell.textContent));

    // 提取表头
    const headers = rows[0];

    // 提取数据行
    const dataRows = rows.slice(1);

    // 创建 JSON 数据
    const jsonData = dataRows.map(row => {
        const obj = {};
        headers.forEach((header, index) => {
            obj[header] = row[index];
        });
        return obj;
    });

    // 设置电话号码字段为文本格式
    jsonData.forEach(record => {
        if (record['联系方式']) {
            record['联系方式'] = `'${record['联系方式']}`; // 在电话号码前加单引号，使其被视为文本
        }else if (record['预约时间']) {
            record['预约时间'] = `'${record['预约时间']}`;
        }
    });

    // 创建工作表
    const worksheet = XLSX.utils.json_to_sheet(jsonData, { header: headers });

    // 创建工作簿
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    // 生成 Excel 文件
    const excelBuffer = XLSX.write(workbook, {
        bookType: 'xlsx',
        type: 'array'
    });

    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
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
                alert("退出失败，请稍后再试");
            }
        }
        catch (error) {
            alert('出现错误，请稍后重试');
        }
    }
}

// 用于处理异步操作的函数（发射即忘记fire and forget）防止浏览器崩溃
// 使用
// fireAndForget(async 函数());来防止警告（添加.then...）
function fireAndForget(promise) {
    promise.catch(error => {
        console.warn('Fire and forget error:', error);
    });
}
