const api = require('../../utils/api');

Page({
  data: {
    goodsList: [],
    tab: 'on_sale',
    page: 1,
    hasMore: true,
    loading: false,
  },

  onLoad() { this.loadGoods(true); },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ tab, page: 1, goodsList: [] });
    this.loadGoods(true);
  },

  async loadGoods(reset) {
    if (this.data.loading) return;
    this.setData({ loading: true });
    try {
      const data = await api.get('/api/goods/my', { page: reset ? 1 : this.data.page, status: this.data.tab });
      this.setData({
        goodsList: reset ? data.list : [...this.data.goodsList, ...data.list],
        page: (reset ? 1 : this.data.page) + 1,
        hasMore: data.list.length === 10,
        loading: false,
      });
    } catch {
      this.setData({ loading: false });
    }
  },

  async markSold(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({ title: '确认', content: '标记为已售出？', success: async (res) => {
      if (res.confirm) { await api.put('/api/goods/' + id + '/mark-sold'); this.loadGoods(true); }
    }});
  },

  async offShelf(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({ title: '确认', content: '确认下架该商品？', success: async (res) => {
      if (res.confirm) { await api.put('/api/goods/' + id + '/off-shelf'); this.loadGoods(true); }
    }});
  },

  onReachBottom() {
    if (this.data.hasMore) this.loadGoods(false);
  },
});
