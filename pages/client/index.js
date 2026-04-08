Page({
  data: {
    orderName: '',
    orderAmount: '',
    contact: '',
    availableCoupons: []
  },

  onLoad() {
    // 加载可用优惠券
    this.loadCoupons();
  },

  onNameInput(e) {
    this.setData({
      orderName: e.detail.value
    });
  },

  onAmountInput(e) {
    this.setData({
      orderAmount: e.detail.value
    });
  },

  onContactInput(e) {
    this.setData({
      contact: e.detail.value
    });
  },

  submitOrder() {
    const { orderName, orderAmount, contact } = this.data;
    
    if (!orderName || !orderAmount || !contact) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      });
      return;
    }

    // 获取全局应用实例
    const app = getApp();
    
    // 创建新订单
    const newOrder = {
      id: Date.now(),
      name: orderName,
      amount: parseFloat(orderAmount),
      contact: contact,
      status: 'pending',
      createTime: new Date().toLocaleString()
    };

    // 保存订单到本地存储
    let orders = wx.getStorageSync('orders') || [];
    orders.push(newOrder);
    wx.setStorageSync('orders', orders);

    // 模拟发放优惠券
    this.grantCoupon();

    wx.showToast({
      title: '订单提交成功',
      icon: 'success'
    });

    // 重置表单
    this.setData({
      orderName: '',
      orderAmount: '',
      contact: ''
    });
  },

  grantCoupon() {
    // 模拟随机发放优惠券
    const random = Math.random();
    if (random > 0.5) {
      const app = getApp();
      let coupons = wx.getStorageSync('coupons') || [];
      
      const newCoupon = {
        id: Date.now(),
        name: '订单满减券',
        value: 15,
        minAmount: 80,
        status: 'available'
      };
      
      coupons.push(newCoupon);
      wx.setStorageSync('coupons', coupons);
      
      wx.showToast({
        title: '获得新优惠券',
        icon: 'success'
      });
      
      // 更新优惠券列表
      this.loadCoupons();
    }
  },

  loadCoupons() {
    const coupons = wx.getStorageSync('coupons') || [];
    const availableCoupons = coupons.filter(coupon => coupon.status === 'available');
    
    this.setData({
      availableCoupons: availableCoupons.slice(0, 3) // 只显示前3个
    });
  }
})