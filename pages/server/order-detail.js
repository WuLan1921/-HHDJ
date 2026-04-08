Page({
  data: {
    order: null,
    orderId: null
  },

  onLoad(options) {
    // 从URL参数中获取订单ID
    const orderId = parseInt(options.id);
    this.setData({
      orderId: orderId
    });
    
    // 加载订单详情
    this.loadOrderDetail();
  },

  loadOrderDetail() {
    const { orderId } = this.data;
    const orders = wx.getStorageSync('orders') || [];
    
    // 查找对应订单
    const order = orders.find(order => order.id === orderId);
    
    this.setData({
      order: order
    });
  },

  acceptOrder() {
    const { orderId } = this.data;
    
    wx.showModal({
      title: '确认接单',
      content: '确定要接受这个订单吗？',
      success: (res) => {
        if (res.confirm) {
          // 更新订单状态
          let orders = wx.getStorageSync('orders') || [];
          orders = orders.map(order => {
            if (order.id === orderId) {
              return {
                ...order,
                status: 'accepted',
                acceptTime: new Date().toLocaleString()
              };
            }
            return order;
          });
          
          wx.setStorageSync('orders', orders);
          
          wx.showToast({
            title: '接单成功',
            icon: 'success'
          });
          
          // 更新当前页面的订单信息
          this.loadOrderDetail();
        }
      }
    });
  },

  navigateBack() {
    wx.navigateBack({
      delta: 1
    });
  }
})