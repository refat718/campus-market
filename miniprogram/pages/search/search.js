const api = require('../../utils/api');

Page({
  data: {
    keyword: '',
    goodsList: [],
    page: 1,
    hasMore: true,
    loading: false,
    searched: false,
  },

  onInput(e) {
    this.setData({ keyword: e.detail.value });
  },

  onSearch() {
    if (!this.data.keyword.trim()) return;
    this.setData({ page: 1, goodsList: [], searched: true });
    this.loadGoods(true);
  },

  async loadGoods(reset) {
    if (this.data.loading) return;
    this.setData({ loading: true });
    try {
      const data = await api.get('/api/goods', { page: reset ? 1 : this.data.page, pageSize: 10, keyword: this.data.keyword });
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

  onReachBottom() {
    if (this.data.hasMore) this.loadGoods(false);
  },
});
