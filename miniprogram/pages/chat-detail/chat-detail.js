const api = require('../../utils/api');
const app = getApp();

Page({
  data: {
    messages: [],
    inputText: '',
    toUser: null,
    page: 1,
  },

  onLoad(options) {
    this.setData({ toUser: parseInt(options.userId) });
    wx.setNavigationBarTitle({ title: options.userName });
    this.loadMessages();
    this.connectWS();
  },

  onUnload() {
    if (this.socketTask) this.socketTask.close();
  },

  async loadMessages() {
    try {
      const messages = await api.get('/api/messages/' + this.data.toUser, { page: this.data.page, pageSize: 50 });
      this.setData({ messages });
      this.scrollToBottom();
    } catch {}
  },

  connectWS() {
    this.socketTask = wx.connectSocket({
      url: app.globalData.wsUrl + '/ws?token=' + app.globalData.token,
    });
    this.socketTask.onOpen(() => this.setData({ socketOpen: true }));
    this.socketTask.onMessage((res) => {
      const msg = JSON.parse(res.data);
      if (msg.type === 'new_message' && (msg.data.from_user === this.data.toUser || msg.data.to_user === this.data.toUser)) {
        this.setData({ messages: [...this.data.messages, msg.data] });
        this.scrollToBottom();
      }
    });
    this.socketTask.onClose(() => this.setData({ socketOpen: false }));
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  async sendMessage() {
    const text = this.data.inputText.trim();
    if (!text) return;
    try {
      const msg = await api.post('/api/messages/' + this.data.toUser, { content: text, goodsId: null });
      this.setData({ messages: [...this.data.messages, msg], inputText: '' });
      this.scrollToBottom();
    } catch {}
  },

  scrollToBottom() {
    setTimeout(() => wx.pageScrollTo({ scrollTop: 99999 }), 100);
  },
});
