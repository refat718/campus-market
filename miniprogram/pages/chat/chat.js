const api = require('../../utils/api');

Page({
  data: { conversations: [], loading: false },

  onShow() { this.loadConversations(); },

  async loadConversations() {
    this.setData({ loading: true });
    try {
      const list = await api.get('/api/messages/conversations');
      this.setData({ conversations: list, loading: false });
    } catch {
      this.setData({ loading: false });
    }
  },
});
