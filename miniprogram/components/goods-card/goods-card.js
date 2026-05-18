Component({
  properties: {
    goods: { type: Object, value: {} },
  },
  methods: {
    onTap() {
      wx.navigateTo({ url: '/pages/detail/detail?id=' + this.properties.goods.id });
    },
  },
});
