document.addEventListener('DOMContentLoaded', function() {
    // 复选框交互
    const checkbox = document.querySelector('.checkbox');
    const getBtn = document.querySelector('.get-btn');
    let isChecked = false;

    checkbox.addEventListener('click', function() {
        isChecked = !isChecked;
        if (isChecked) {
            checkbox.style.backgroundColor = '#6924D9';
            checkbox.style.borderColor = '#6924D9';
        } else {
            checkbox.style.backgroundColor = 'transparent';
            checkbox.style.borderColor = '#333';
        }
    });

    // 领取按钮点击效果
    getBtn.addEventListener('click', function() {
        if (!isChecked) {
            alert('请先阅读并同意《个人信息使用授权书》');
            return;
        }
        
        // 模拟领取成功效果
        getBtn.innerHTML = '<span>领取成功</span>';
        getBtn.style.background = 'linear-gradient(180deg, #6CDB49 0%, #50C02E 100%)';
        
        setTimeout(() => {
            alert('恭喜您，优惠券领取成功！请在7日内至同程旅行APP/小程序登录使用。');
        }, 500);
    });

    // 链接点击效果
    const link = document.querySelector('.link');
    link.addEventListener('click', function() {
        alert('《个人信息使用授权书》内容：同意授权同程旅行获取您的相关信息用于为您提供更好的服务。');
    });
});