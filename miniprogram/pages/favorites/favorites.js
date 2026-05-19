const api = require('../../utils/api');

Page({
  data: { list: [], page: 1, hasMore: true, loading: false },

  onLoad() { this.loadList(true); },

  async loadList(reset) {
    if (this.data.loading) return;
    this.setData({ loading: true });
    try {
      const data = await api.get('/api/favorites', { page: reset ? 1 : this.data.page, pageSize: 10 });
      this.setData({
        list: reset ? data.list : [...this.data.list, ...data.list],
        page: (reset ? 1 : this.data.page) + 1,
        hasMore: data.list.length === 10,
        loading: false,
      });
    } catch {
      this.setData({ loading: false });
    }
  },

  onReachBottom() {
    if (this.data.hasMore) this.loadList(false);
  },
});
