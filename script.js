// 登录页面功能

// 密码显示/隐藏功能
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const eyeBtn = document.querySelector('.eye-btn');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeBtn.textContent = '👁️';
    } else {
        passwordInput.type = 'password';
        eyeBtn.textContent = '👁';
    }
}

// 显示忘记密码模态框
function showForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').style.display = 'flex';
}

// 隐藏忘记密码模态框
function hideForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').style.display = 'none';
    document.getElementById('forgotMessage').style.display = 'none';
    document.getElementById('forgotUsername').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
}

// 模拟密码加密（实际项目中应该使用更安全的加密方式）
function hashPassword(password) {
    // 简单的哈希模拟，实际项目中应使用bcrypt等安全算法
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(16);
}

// 检查登录尝试次数
function checkLoginAttempts() {
    const attempts = localStorage.getItem('loginAttempts') || 0;
    const lastAttemptTime = localStorage.getItem('lastAttemptTime') || 0;
    const now = Date.now();
    
    // 1小时后重置尝试次数
    if (now - lastAttemptTime > 3600000) {
        localStorage.setItem('loginAttempts', 0);
        return 0;
    }
    
    return parseInt(attempts);
}

// 增加登录尝试次数
function incrementLoginAttempts() {
    const attempts = checkLoginAttempts();
    localStorage.setItem('loginAttempts', attempts + 1);
    localStorage.setItem('lastAttemptTime', Date.now());
}

// 验证登录信息
function validateLogin(username, password) {
    // 从本地存储获取成员数据
    const members = JSON.parse(localStorage.getItem('members') || '[]');
    
    // 查找用户
    const user = members.find(member => member.username === username && member.status === 'active');
    
    if (!user) {
        return { success: false, message: '账号不存在或已被禁用' };
    }
    
    // 验证密码（实际项目中应该比较哈希值）
    if (user.password !== password) {
        return { success: false, message: '密码错误' };
    }
    
    return { success: true, user: user };
}

// 处理登录
function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    const messageDiv = document.getElementById('message');
    const loginBtn = document.getElementById('loginBtn');
    
    // 输入验证
    if (!username || !password) {
        showMessage('请填写完整的登录信息', 'error');
        return;
    }
    
    // 检查登录尝试次数
    const attempts = checkLoginAttempts();
    if (attempts >= 5) {
        showMessage('登录尝试次数过多，请1小时后再试', 'error');
        return;
    }
    
    // 显示加载状态
    loginBtn.disabled = true;
    loginBtn.innerHTML = '<div class="loading-spinner"></div> 登录中...';
    
    // 模拟登录请求延迟
    setTimeout(() => {
        // 验证登录信息
        const result = validateLogin(username, password);
        
        if (result.success) {
            // 登录成功
            incrementLoginAttempts(); // 重置尝试次数
            
            // 保存登录状态
            const userData = {
                id: result.user.id,
                username: result.user.username,
                name: result.user.name,
                role: result.user.role
            };
            
            if (rememberMe) {
                localStorage.setItem('user', JSON.stringify(userData));
                localStorage.setItem('rememberMe', 'true');
            } else {
                sessionStorage.setItem('user', JSON.stringify(userData));
            }
            
            showMessage('登录成功，正在跳转...', 'success');
            
            // 跳转到主页
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1000);
        } else {
            // 登录失败
            incrementLoginAttempts();
            showMessage(result.message, 'error');
            loginBtn.disabled = false;
            loginBtn.innerHTML = '立即登录 →';
        }
    }, 1000);
}

// 重置密码
function resetPassword() {
    const username = document.getElementById('forgotUsername').value.trim();
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageDiv = document.getElementById('forgotMessage');
    
    // 输入验证
    if (!username || !newPassword || !confirmPassword) {
        showForgotMessage('请填写完整的信息', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showForgotMessage('两次输入的密码不一致', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showForgotMessage('密码长度至少为6位', 'error');
        return;
    }
    
    // 从本地存储获取成员数据
    const members = JSON.parse(localStorage.getItem('members') || '[]');
    
    // 查找用户
    const userIndex = members.findIndex(member => member.username === username);
    
    if (userIndex === -1) {
        showForgotMessage('账号不存在', 'error');
        return;
    }
    
    // 更新密码
    members[userIndex].password = newPassword;
    localStorage.setItem('members', JSON.stringify(members));
    
    showForgotMessage('密码重置成功，请使用新密码登录', 'success');
    
    // 3秒后关闭模态框
    setTimeout(() => {
        hideForgotPasswordModal();
    }, 3000);
}

// 显示消息
function showMessage(message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.style.display = 'block';
    
    // 3秒后隐藏消息
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

// 显示忘记密码消息
function showForgotMessage(message, type) {
    const messageDiv = document.getElementById('forgotMessage');
    messageDiv.textContent = message;
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.style.display = 'block';
}

// 显示注册模态框
function showRegisterModal() {
    document.getElementById('registerModal').style.display = 'flex';
}

// 隐藏注册模态框
function hideRegisterModal() {
    document.getElementById('registerModal').style.display = 'none';
    document.getElementById('registerMessage').style.display = 'none';
    document.getElementById('registerName').value = '';
    document.getElementById('registerUsername').value = '';
    document.getElementById('registerPassword').value = '';
    document.getElementById('registerConfirmPassword').value = '';
}

// 注册功能
function register() {
    const name = document.getElementById('registerName').value.trim();
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    const messageDiv = document.getElementById('registerMessage');
    
    // 输入验证
    if (!name || !username || !password || !confirmPassword) {
        showRegisterMessage('请填写完整的注册信息', 'error');
        return;
    }
    
    // 验证手机号格式
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(username)) {
        showRegisterMessage('请输入正确的11位手机号码', 'error');
        return;
    }
    
    // 验证密码强度
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
        showRegisterMessage('密码必须包含大小写字母和数字，且长度不少于8位', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showRegisterMessage('两次输入的密码不一致', 'error');
        return;
    }
    
    // 检查账号是否已存在
    const members = JSON.parse(localStorage.getItem('members') || '[]');
    const existingUser = members.find(member => member.username === username);
    
    if (existingUser) {
        showRegisterMessage('该手机号已被注册', 'error');
        return;
    }
    
    // 创建新用户
    const newUser = {
        id: members.length + 1,
        name: name,
        username: username,
        password: password,
        role: 'member',
        status: 'active'
    };
    
    // 保存新用户
    members.push(newUser);
    localStorage.setItem('members', JSON.stringify(members));
    
    showRegisterMessage('注册成功，请登录', 'success');
    
    // 3秒后关闭模态框
    setTimeout(() => {
        hideRegisterModal();
    }, 3000);
}

// 显示注册消息
function showRegisterMessage(message, type) {
    const messageDiv = document.getElementById('registerMessage');
    messageDiv.textContent = message;
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.style.display = 'block';
}

// 检查自动登录
function checkAutoLogin() {
    const rememberMe = localStorage.getItem('rememberMe');
    const user = localStorage.getItem('user');
    
    if (rememberMe === 'true' && user) {
        window.location.href = 'home.html';
    }
}

// 显示管理员登录模态框
function showAdminLoginModal() {
    document.getElementById('adminLoginModal').style.display = 'flex';
}

// 隐藏管理员登录模态框
function hideAdminLoginModal() {
    document.getElementById('adminLoginModal').style.display = 'none';
    document.getElementById('adminLoginMessage').style.display = 'none';
    document.getElementById('adminLoginUsername').value = '';
    document.getElementById('adminLoginPassword').value = '';
    document.getElementById('adminAccessCode').value = '';
}

// 管理员登录功能
function adminLogin() {
    const username = document.getElementById('adminLoginUsername').value.trim();
    const password = document.getElementById('adminLoginPassword').value;
    const accessCode = document.getElementById('adminAccessCode').value;
    const messageDiv = document.getElementById('adminLoginMessage');
    
    // 输入验证
    if (!username || !password || !accessCode) {
        showAdminLoginMessage('请填写完整的登录信息', 'error');
        return;
    }
    
    // 验证权限密码
    if (accessCode !== '123456789') {
        showAdminLoginMessage('权限密码错误', 'error');
        return;
    }
    
    // 验证管理员账号密码
    // 直接验证硬编码的管理员账号和密码
    if (username !== 'HHDJ6689' || password !== 'HHDJ111') {
        showAdminLoginMessage('管理员账号或密码错误', 'error');
        return;
    }
    
    // 登录成功
    localStorage.setItem('adminLoggedIn', 'true');
    localStorage.setItem('adminUsername', username);
    
    showAdminLoginMessage('登录成功，正在跳转...', 'success');
    
    // 跳转到管理员后台
    setTimeout(() => {
        window.location.href = 'admin/dashboard.html';
    }, 1000);
}

// 显示管理员登录消息
function showAdminLoginMessage(message, type) {
    const messageDiv = document.getElementById('adminLoginMessage');
    messageDiv.textContent = message;
    messageDiv.className = type === 'error' ? 'error-message' : 'success-message';
    messageDiv.style.display = 'block';
}

// 页面加载完成后初始化
window.onload = function() {
    // 检查自动登录
    checkAutoLogin();
    
    // 为密码眼睛按钮添加点击事件
    const eyeBtn = document.querySelector('.eye-btn');
    if (eyeBtn) {
        eyeBtn.addEventListener('click', togglePassword);
    }
    
    // 为输入框添加键盘事件
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                document.getElementById('password').focus();
            }
        });
        
        document.getElementById('password').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleLogin();
            }
        });
    }
};
