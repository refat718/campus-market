const app = getApp();
const auth = require('../../utils/auth');

Page({
  data: { userInfo: null, loggedIn: false },

  onShow() {
    const user = app.globalData.userInfo;
    this.setData({ userInfo: user, loggedIn: !!user });
  },

  async onLogin() {
    try {
      const user = await auth.login();
      this.setData({ userInfo: user, loggedIn: true });
    } catch {}
  },

  goAuth() { wx.navigateTo({ url: '/pages/auth/auth' }); },
  goMyGoods() { wx.navigateTo({ url: '/pages/my-goods/my-goods' }); },
  goFavorites() { wx.navigateTo({ url: '/pages/favorites/favorites' }); },
  goChat() { wx.switchTab({ url: '/pages/chat/chat' }); },
});
