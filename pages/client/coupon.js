Page({
  data: {
    coupons: []
  },

  onLoad() {
    this.loadCoupons();
  },

  onShow() {
    // 每次显示页面时重新加载优惠券
    this.loadCoupons();
  },

  loadCoupons() {
    const coupons = wx.getStorageSync('coupons') || [];
    this.setData({
      coupons: coupons
    });
  }
})