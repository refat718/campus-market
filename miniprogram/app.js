App({
  globalData: {
    token: '',
    userInfo: null,
    baseUrl: 'http://localhost:3000',
    wsUrl: 'ws://localhost:3000',
  },
  onLaunch() {
    const token = wx.getStorageSync('token');
    if (token) {
      this.globalData.token = token;
    }
  },
});
