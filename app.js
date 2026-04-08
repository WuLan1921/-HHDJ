App({
  globalData: {
    orders: [],
    coupons: [
      { id: 1, name: '满100减20', value: 20, minAmount: 100, status: 'available' },
      { id: 2, name: '新用户立减10', value: 10, minAmount: 0, status: 'available' }
    ]
  },
  onLaunch() {
    // 初始化数据
    if (!wx.getStorageSync('orders')) {
      wx.setStorageSync('orders', []);
    }
    if (!wx.getStorageSync('coupons')) {
      wx.setStorageSync('coupons', this.globalData.coupons);
    }
  }
})