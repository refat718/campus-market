const api = require('./api');
const app = getApp();

module.exports = {
  async login() {
    try {
      const { code } = await wx.login();
      const data = await api.post('/api/auth/login', { code });
      app.globalData.token = data.token;
      app.globalData.userInfo = data.user;
      wx.setStorageSync('token', data.token);
      wx.setStorageSync('userInfo', data.user);
      return data.user;
    } catch (err) {
      console.error('Login failed:', err);
      throw err;
    }
  },

  async checkAuth() {
    const token = wx.getStorageSync('token');
    if (!token) return false;
    app.globalData.token = token;
    try {
      const user = await api.get('/api/auth/profile');
      app.globalData.userInfo = user;
      return true;
    } catch {
      wx.removeStorageSync('token');
      app.globalData.token = '';
      return false;
    }
  },

  isVerified() {
    const user = app.globalData.userInfo;
    return user && user.verify_status === 'approved';
  },
};
