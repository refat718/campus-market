const api = require('../../utils/api');
const auth = require('../../utils/auth');
const app = getApp();

Page({
  data: {
    goods: null,
    comments: [],
    favorited: false,
    commentText: '',
    commentPage: 1,
  },

  onLoad(options) {
    this.setData({ goodsId: options.id });
    this.loadGoods();
    this.loadComments();
    if (app.globalData.token) {
      api.get('/api/favorites/' + options.id + '/check').then(data => {
        this.setData({ favorited: data.favorited });
      }).catch(() => {});
    }
  },

  async loadGoods() {
    try {
      const goods = await api.get('/api/goods/' + this.data.goodsId);
      this.setData({ goods });
    } catch {}
  },

  async loadComments() {
    try {
      const data = await api.get('/api/comments/goods/' + this.data.goodsId, { page: this.data.commentPage, pageSize: 20 });
      this.setData({ comments: data.list });
    } catch {}
  },

  async onToggleFavorite() {
    try {
      const data = await api.post('/api/favorites/' + this.data.goodsId + '/toggle');
      this.setData({ favorited: data.favorited });
      wx.showToast({ title: data.favorited ? '已收藏' : '已取消收藏', icon: 'none' });
    } catch {}
  },

  async onSendComment() {
    const text = this.data.commentText.trim();
    if (!text) return;
    try {
      await api.post('/api/comments/goods/' + this.data.goodsId, { content: text });
      this.setData({ commentText: '' });
      this.loadComments();
    } catch {}
  },

  onCommentInput(e) {
    this.setData({ commentText: e.detail.value });
  },

  onChat() {
    if (!auth.isVerified()) {
      wx.showModal({
        title: '提示',
        content: '请先完成学生认证后再私信',
        confirmText: '去认证',
        success(res) {
          if (res.confirm) wx.navigateTo({ url: '/pages/auth/auth' });
        }
      });
      return;
    }
    const goods = this.data.goods;
    wx.navigateTo({ url: '/pages/chat-detail/chat-detail?userId=' + goods.seller_id + '&userName=' + goods.seller_name });
  },

  previewImage(e) {
    const { index } = e.currentTarget.dataset;
    const baseUrl = app.globalData.baseUrl;
    wx.previewImage({ current: baseUrl + this.data.goods.images[index], urls: this.data.goods.images.map(u => baseUrl + u) });
  },

  onShareAppMessage() {
    const g = this.data.goods;
    return { title: g ? g.title : '校园二手好物', path: '/pages/detail/detail?id=' + this.data.goodsId };
  },
});
