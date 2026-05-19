const api = require('../../utils/api');
const auth = require('../../utils/auth');

Page({
  data: {
    goodsList: [],
    categories: [],
    activeCategory: 0,
    page: 1,
    hasMore: true,
    loading: false,
  },

  onLoad() {
    this.loadCategories();
    this.loadGoods();
  },

  onShow() {
    auth.login().catch(() => {});
  },

  async loadCategories() {
    try {
      const categories = await api.get('/api/categories');
      this.setData({ categories: [{ id: 0, name: '全部', icon: '🔥' }, ...categories] });
    } catch {}
  },

  async loadGoods(reset = false) {
    if (this.data.loading) return;
    this.setData({ loading: true });
    const page = reset ? 1 : this.data.page;
    try {
      const params = { page, pageSize: 10 };
      if (this.data.activeCategory) params.category_id = this.data.activeCategory;
      const data = await api.get('/api/goods', params);
      this.setData({
        goodsList: reset ? data.list : [...this.data.goodsList, ...data.list],
        page: page + 1,
        hasMore: data.list.length === 10,
        loading: false,
      });
    } catch {
      this.setData({ loading: false });
    }
  },

  onCategoryTap(e) {
    const id = e.currentTarget.dataset.id;
    this.setData({ activeCategory: id, page: 1, goodsList: [] });
    this.loadGoods(true);
  },

  onSearchTap() {
    wx.navigateTo({ url: '/pages/search/search' });
  },

  onReachBottom() {
    if (this.data.hasMore) this.loadGoods();
  },

  onPullDownRefresh() {
    this.setData({ page: 1, goodsList: [] });
    this.loadGoods(true).then(() => wx.stopPullDownRefresh());
  },
});
