Page({
  data: {
    pendingOrders: [],
    acceptedOrders: []
  },

  onLoad() {
    this.loadOrders();
  },

  onShow() {
    // 每次显示页面时重新加载订单
    this.loadOrders();
  },

  loadOrders() {
    const orders = wx.getStorageSync('orders') || [];
    
    // 筛选待接订单和已接订单
    const pendingOrders = orders.filter(order => order.status === 'pending');
    const acceptedOrders = orders.filter(order => order.status === 'accepted');
    
    this.setData({
      pendingOrders: pendingOrders,
      acceptedOrders: acceptedOrders
    });
  },

  acceptOrder(e) {
    const orderId = e.currentTarget.dataset.id;
    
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
          
          // 重新加载订单列表
          this.loadOrders();
        }
      }
    });
  }
})