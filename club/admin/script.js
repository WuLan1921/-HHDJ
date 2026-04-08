// 管理员登录功能
function adminLogin() {
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    const accessCode = document.getElementById('adminAccessCode').value;
    const errorMessage = document.getElementById('errorMessage');
    
    // 简单的登录验证（实际项目中应该使用更安全的验证方式）
    if (username === 'HHDJ6689' && password === 'HHDJ111' && accessCode === '123456789') {
        // 保存登录状态到本地存储
        localStorage.setItem('adminLoggedIn', 'true');
        localStorage.setItem('adminUsername', username);
        
        // 跳转到管理后台
        window.location.href = 'dashboard.html';
    } else {
        errorMessage.textContent = '账号、密码或权限密码错误';
        errorMessage.style.display = 'block';
    }
}

// 密码显示/隐藏功能
function togglePassword(fieldId = 'adminPassword') {
    const passwordInput = document.getElementById(fieldId);
    if (passwordInput) {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
        } else {
            passwordInput.type = 'password';
        }
    }
}

// 退出登录
function logout() {
    // 清除登录状态
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('adminUsername');
    
    // 跳转到登录页面
    window.location.href = 'login.html';
}

// 切换标签页
function switchTab(tabId) {
    // 隐藏所有内容区域
    const contentSections = document.querySelectorAll('.content-section');
    contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示选中的内容区域
    document.getElementById(tabId).classList.add('active');
    
    // 更新导航标签状态
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
}

// 显示添加成员模态框
function showAddMemberModal() {
    document.getElementById('addMemberModal').style.display = 'flex';
}

// 隐藏添加成员模态框
function hideAddMemberModal() {
    document.getElementById('addMemberModal').style.display = 'none';
}

// 显示权限转让模态框
function showTransferModal() {
    document.getElementById('transferModal').style.display = 'flex';
}

// 隐藏权限转让模态框
function hideTransferModal() {
    document.getElementById('transferModal').style.display = 'none';
}

// 数据存储和读取
function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// 初始化数据
function initData() {
    // 初始化成员数据
    if (!localStorage.getItem('members')) {
        const initialMembers = [
            { id: 1, name: '威龙', username: 'weilong', password: '123456', role: 'member', status: 'active' },
            { id: 2, name: '小骨', username: 'xiaogu', password: '123456', role: 'member', status: 'active' },
            { id: 3, name: '小鱼', username: 'xiaoyu', password: '123456', role: 'member', status: 'active' }
        ];
        saveData('members', initialMembers);
    }
    
    // 初始化订单数据
    if (!localStorage.getItem('orders')) {
        const initialOrders = [
            { id: 1, orderId: '20241201001', customer: '张三', amount: 150, status: 'completed', createTime: '2024-12-01 14:30:22' },
            { id: 2, orderId: '20241201002', customer: '李四', amount: 100, status: 'completed', createTime: '2024-12-01 16:45:18' },
            { id: 3, orderId: '20241202001', customer: '王五', amount: 120, status: 'pending', createTime: '2024-12-02 09:15:33' }
        ];
        saveData('orders', initialOrders);
    }
    
    // 初始化管理员数据
    if (!localStorage.getItem('admins')) {
        const initialAdmins = [
            { id: 1, username: 'HHDJ6689', password: 'HHDJ111', createTime: '2024-12-01 00:00:00' }
        ];
        saveData('admins', initialAdmins);
    }
    
    // 初始化系统设置
    if (!localStorage.getItem('settings')) {
        const initialSettings = {
            clubName: '好好俱乐部',
            minWithdraw: 50,
            depositAmount: 300
        };
        saveData('settings', initialSettings);
    }
    
    // 初始化管理员设置
    if (!localStorage.getItem('adminSettings')) {
        const initialAdminSettings = {
            accessCode: '123456789',
            inviteCode: ''
        };
        saveData('adminSettings', initialAdminSettings);
    }
}

// 加载成员数据
function loadMembers() {
    const members = getData('members');
    const tableBody = document.getElementById('memberTableBody');
    
    tableBody.innerHTML = '';
    
    members.forEach(member => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.id}</td>
            <td>${member.name}</td>
            <td>${member.username}</td>
            <td>${member.role === 'admin' ? '管理员' : '普通成员'}</td>
            <td>${member.status === 'active' ? '活跃' : '禁用'}</td>
            <td>
                <button class="action-btn" onclick="editMember(${member.id})">编辑</button>
                <button class="action-btn" onclick="deleteMember(${member.id})">删除</button>
                <button class="action-btn" onclick="${member.status === 'active' ? 'deactivateMember' : 'activateMember'}(${member.id})">${member.status === 'active' ? '禁用' : '启用'}</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// 加载订单数据
function loadOrders() {
    const orders = getData('orders');
    const tableBody = document.getElementById('orderTableBody');
    
    tableBody.innerHTML = '';
    
    orders.forEach(order => {
        let statusText = '';
        let statusClass = '';
        
        switch(order.status) {
            case 'pending':
                statusText = '待处理';
                statusClass = 'pending';
                break;
            case 'in_progress':
                statusText = '进行中';
                statusClass = 'processing';
                break;
            case 'completed':
                statusText = '已完成';
                statusClass = 'completed';
                break;
            default:
                statusText = order.status;
                statusClass = '';
        }
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.orderId}</td>
            <td>${order.customer}</td>
            <td>¥${order.amount}</td>
            <td><span class="status-${statusClass}">${statusText}</span></td>
            <td>${order.grabber ? order.grabber : '-'}</td>
            <td>${order.grabTime ? order.grabTime : '-'}</td>
            <td>${order.createTime}</td>
            <td>
                <button class="action-btn" onclick="editOrder(${order.id})">编辑</button>
                <button class="action-btn" onclick="deleteOrder(${order.id})">删除</button>
                ${order.status === 'in_progress' ? `<button class="action-btn" onclick="completeOrder(${order.id})">完成</button>` : ''}
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// 加载管理员数据
function loadAdmins() {
    const admins = getData('admins');
    const tableBody = document.getElementById('adminTableBody');
    const adminSelect = document.getElementById('newAdminSelect');
    const adminCountElement = document.getElementById('adminCount');
    
    tableBody.innerHTML = '';
    adminSelect.innerHTML = '';
    
    if (adminCountElement) {
        adminCountElement.textContent = admins.length;
    }
    
    admins.forEach(admin => {
        // 添加到表格
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${admin.id}</td>
            <td>${admin.username}</td>
            <td>${admin.createTime}</td>
            <td>
                <button class="action-btn" onclick="removeAdmin(${admin.id})">移除</button>
            </td>
        `;
        tableBody.appendChild(row);
        
        // 添加到选择框
        const option = document.createElement('option');
        option.value = admin.username;
        option.textContent = admin.username;
        adminSelect.appendChild(option);
    });
    
    // 加载邀请码
    loadInviteCode();
}

// 加载邀请码
function loadInviteCode() {
    const adminSettings = getData('adminSettings');
    const inviteCodeElement = document.getElementById('inviteCode');
    
    if (inviteCodeElement) {
        inviteCodeElement.textContent = adminSettings.inviteCode || '无';
    }
}

// 添加成员
function addMember() {
    const name = document.getElementById('memberName').value;
    const username = document.getElementById('memberUsername').value;
    const password = document.getElementById('memberPassword').value;
    const role = document.getElementById('memberRole').value;
    
    if (!name || !username || !password) {
        alert('请填写完整信息');
        return;
    }
    
    const members = getData('members');
    const newMember = {
        id: members.length + 1,
        name: name,
        username: username,
        password: password,
        role: role,
        status: 'active'
    };
    
    members.push(newMember);
    saveData('members', members);
    
    // 如果是管理员，同时添加到管理员列表
    if (role === 'admin') {
        const admins = getData('admins');
        const newAdmin = {
            id: admins.length + 1,
            username: username,
            password: password,
            createTime: new Date().toLocaleString()
        };
        admins.push(newAdmin);
        saveData('admins', admins);
    }
    
    hideAddMemberModal();
    loadMembers();
    loadAdmins();
    
    // 显示成功消息
    showSuccessMessage('成员添加成功');
}

// 转让管理员权限
function transferAdmin() {
    const newAdminUsername = document.getElementById('newAdminSelect').value;
    
    if (!newAdminUsername) {
        alert('请选择新管理员');
        return;
    }
    
    // 模拟权限转让（实际项目中应该有更复杂的验证和确认流程）
    if (confirm('确定要将管理员权限转让给 ' + newAdminUsername + ' 吗？')) {
        // 更新管理员列表，将当前管理员降级为普通成员
        const admins = getData('admins');
        const currentAdmin = localStorage.getItem('adminUsername');
        
        // 移除当前管理员
        const updatedAdmins = admins.filter(admin => admin.username !== currentAdmin);
        
        // 确保新管理员在列表中
        const newAdminExists = updatedAdmins.some(admin => admin.username === newAdminUsername);
        if (!newAdminExists) {
            updatedAdmins.push({
                id: updatedAdmins.length + 1,
                username: newAdminUsername,
                password: '123456', // 默认密码
                createTime: new Date().toLocaleString()
            });
        }
        
        saveData('admins', updatedAdmins);
        
        // 更新成员角色
        const members = getData('members');
        const updatedMembers = members.map(member => {
            if (member.username === currentAdmin) {
                return { ...member, role: 'member' };
            }
            if (member.username === newAdminUsername) {
                return { ...member, role: 'admin' };
            }
            return member;
        });
        saveData('members', updatedMembers);
        
        hideTransferModal();
        loadMembers();
        loadAdmins();
        
        // 显示成功消息
        showSuccessMessage('权限转让成功');
        
        // 延迟后退出登录
        setTimeout(() => {
            logout();
        }, 2000);
    }
}

// 保存系统设置
function saveSettings() {
    const clubName = document.getElementById('clubName').value;
    const minWithdraw = parseInt(document.getElementById('minWithdraw').value);
    const depositAmount = parseInt(document.getElementById('depositAmount').value);
    
    if (!clubName || isNaN(minWithdraw) || isNaN(depositAmount)) {
        alert('请填写完整且有效的设置信息');
        return;
    }
    
    const settings = {
        clubName: clubName,
        minWithdraw: minWithdraw,
        depositAmount: depositAmount
    };
    
    saveData('settings', settings);
    
    // 显示成功消息
    showSuccessMessage('设置保存成功');
}

// 更新权限密码
function updateAccessCode() {
    const accessCode = document.getElementById('accessCode').value;
    const confirmAccessCode = document.getElementById('confirmAccessCode').value;
    
    if (!accessCode || !confirmAccessCode) {
        alert('请填写完整的权限密码');
        return;
    }
    
    if (accessCode !== confirmAccessCode) {
        alert('两次输入的权限密码不一致');
        return;
    }
    
    if (accessCode.length < 6) {
        alert('权限密码长度至少为6位');
        return;
    }
    
    const adminSettings = getData('adminSettings');
    adminSettings.accessCode = accessCode;
    saveData('adminSettings', adminSettings);
    
    // 显示成功消息
    showSuccessMessage('权限密码更新成功');
    
    // 清空输入框
    document.getElementById('accessCode').value = '';
    document.getElementById('confirmAccessCode').value = '';
}

// 生成邀请码
function generateInviteCode() {
    // 生成6位随机邀请码
    const inviteCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const adminSettings = getData('adminSettings');
    adminSettings.inviteCode = inviteCode;
    saveData('adminSettings', adminSettings);
    
    // 显示成功消息
    showSuccessMessage('邀请码生成成功');
    
    // 重新加载邀请码
    loadInviteCode();
}

// 显示成功消息
function showSuccessMessage(message) {
    const content = document.querySelector('.admin-content');
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = message;
    
    content.insertBefore(successDiv, content.firstChild);
    
    // 3秒后移除消息
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// 编辑成员
function editMember(id) {
    const members = getData('members');
    const member = members.find(m => m.id === id);
    
    if (member) {
        const newName = prompt('请输入新的姓名:', member.name);
        const newUsername = prompt('请输入新的账号:', member.username);
        const newPassword = prompt('请输入新的密码:', member.password);
        
        if (newName && newUsername && newPassword) {
            const updatedMembers = members.map(m => {
                if (m.id === id) {
                    return { ...m, name: newName, username: newUsername, password: newPassword };
                }
                return m;
            });
            
            saveData('members', updatedMembers);
            loadMembers();
            showSuccessMessage('成员信息更新成功');
        }
    }
}

// 删除成员
function deleteMember(id) {
    if (confirm('确定要删除该成员吗？')) {
        const members = getData('members');
        const updatedMembers = members.filter(m => m.id !== id);
        saveData('members', updatedMembers);
        loadMembers();
        showSuccessMessage('成员删除成功');
    }
}

// 禁用成员
function deactivateMember(id) {
    const members = getData('members');
    const updatedMembers = members.map(m => {
        if (m.id === id) {
            return { ...m, status: 'inactive' };
        }
        return m;
    });
    saveData('members', updatedMembers);
    loadMembers();
    showSuccessMessage('成员已禁用');
}

// 启用成员
function activateMember(id) {
    const members = getData('members');
    const updatedMembers = members.map(m => {
        if (m.id === id) {
            return { ...m, status: 'active' };
        }
        return m;
    });
    saveData('members', updatedMembers);
    loadMembers();
    showSuccessMessage('成员已启用');
}

// 编辑订单
function editOrder(id) {
    const orders = getData('orders');
    const order = orders.find(o => o.id === id);
    
    if (order) {
        const newName = prompt('请输入新的订单名称:', order.name);
        const newCustomer = prompt('请输入新的客户名称:', order.customer);
        const newDescription = prompt('请输入新的订单描述:', order.description);
        const newAmount = parseFloat(prompt('请输入新的金额:', order.amount));
        const newStatus = prompt('请输入新的状态 (pending/in_progress/completed):', order.status);
        
        if (newName && newCustomer && !isNaN(newAmount) && newStatus) {
            const updatedOrders = orders.map(o => {
                if (o.id === id) {
                    return { ...o, name: newName, customer: newCustomer, description: newDescription || '', amount: newAmount, status: newStatus };
                }
                return o;
            });
            
            saveData('orders', updatedOrders);
            loadOrders();
            showSuccessMessage('订单信息更新成功');
        }
    }
}

// 删除订单
function deleteOrder(id) {
    if (confirm('确定要删除该订单吗？')) {
        const orders = getData('orders');
        const updatedOrders = orders.filter(o => o.id !== id);
        saveData('orders', updatedOrders);
        loadOrders();
        showSuccessMessage('订单删除成功');
    }
}

// 完成订单
function completeOrder(id) {
    if (confirm('确定要完成该订单吗？')) {
        const orders = getData('orders');
        const updatedOrders = orders.map(o => {
            if (o.id === id) {
                return { ...o, status: 'completed', completeTime: new Date().toLocaleString() };
            }
            return o;
        });
        saveData('orders', updatedOrders);
        loadOrders();
        showSuccessMessage('订单完成成功');
    }
}

// 移除管理员
function removeAdmin(id) {
    const admins = getData('admins');
    const adminToRemove = admins.find(a => a.id === id);
    
    if (adminToRemove && adminToRemove.username !== localStorage.getItem('adminUsername')) {
        if (confirm('确定要移除该管理员吗？')) {
            const updatedAdmins = admins.filter(a => a.id !== id);
            saveData('admins', updatedAdmins);
            
            // 同时更新成员角色
            const members = getData('members');
            const updatedMembers = members.map(m => {
                if (m.username === adminToRemove.username) {
                    return { ...m, role: 'member' };
                }
                return m;
            });
            saveData('members', updatedMembers);
            
            loadAdmins();
            loadMembers();
            showSuccessMessage('管理员移除成功');
        }
    } else {
        alert('不能移除当前登录的管理员');
    }
}

// 显示添加订单模态框
function showAddOrderModal() {
    const orderId = '2024' + (new Date().getMonth() + 1).toString().padStart(2, '0') + new Date().getDate().toString().padStart(2, '0') + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const name = prompt('请输入订单名称:');
    const customer = prompt('请输入客户名称:');
    const description = prompt('请输入订单描述:');
    const amount = parseFloat(prompt('请输入订单金额:'));
    
    if (name && customer && !isNaN(amount)) {
        const orders = getData('orders');
        const newOrder = {
            id: orders.length + 1,
            orderId: orderId,
            name: name,
            customer: customer,
            description: description || '',
            amount: amount,
            status: 'pending',
            grabber: null,
            grabTime: null,
            createTime: new Date().toLocaleString()
        };
        
        orders.push(newOrder);
        saveData('orders', orders);
        loadOrders();
        showSuccessMessage('订单添加成功');
    }
}

// 显示添加管理员模态框
function showAddAdminModal() {
    const username = prompt('请输入管理员账号:');
    
    if (username) {
        const admins = getData('admins');
        const members = getData('members');
        
        // 检查账号是否存在
        const existingAdmin = admins.find(a => a.username === username);
        const existingMember = members.find(m => m.username === username);
        
        if (existingAdmin) {
            alert('该账号已经是管理员');
            return;
        }
        
        if (existingMember) {
            // 更新成员角色
            const updatedMembers = members.map(m => {
                if (m.username === username) {
                    return { ...m, role: 'admin' };
                }
                return m;
            });
            saveData('members', updatedMembers);
        } else {
            // 创建新成员
            const newMember = {
                id: members.length + 1,
                name: username,
                username: username,
                password: '123456', // 默认密码
                role: 'admin',
                status: 'active'
            };
            members.push(newMember);
            saveData('members', members);
        }
        
        // 添加到管理员列表
        const newAdmin = {
            id: admins.length + 1,
            username: username,
            password: '123456', // 默认密码
            createTime: new Date().toLocaleString()
        };
        admins.push(newAdmin);
        saveData('admins', admins);
        
        loadAdmins();
        loadMembers();
        showSuccessMessage('管理员添加成功');
    }
}

// 页面加载完成后初始化
window.onload = function() {
    // 检查是否是登录页面
    if (window.location.pathname.includes('login.html')) {
        // 登录页面初始化
        const eyeBtns = document.querySelectorAll('.eye-btn');
        eyeBtns.forEach((btn, index) => {
            if (index === 0) {
                btn.addEventListener('click', () => togglePassword('adminPassword'));
            } else {
                btn.addEventListener('click', () => togglePassword('adminAccessCode'));
            }
        });
    } else {
        // 管理后台页面初始化
        // 检查登录状态
        if (!localStorage.getItem('adminLoggedIn')) {
            window.location.href = 'login.html';
            return;
        }
        
        // 初始化数据
        initData();
        
        // 加载数据
        loadMembers();
        loadOrders();
        loadAdmins();
        
        // 更新当前管理员显示
        const currentAdmin = localStorage.getItem('adminUsername');
        const adminUserSpan = document.querySelector('.admin-user span');
        if (adminUserSpan) {
            adminUserSpan.textContent = `当前管理员: ${currentAdmin}`;
        }
    }
};
