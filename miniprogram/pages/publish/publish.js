const api = require('../../utils/api');
const auth = require('../../utils/auth');
const app = getApp();

Page({
  data: {
    images: [],
    title: '',
    price: '',
    originalPrice: '',
    description: '',
    categoryId: null,
    categoryName: '选择分类',
    condition: '九成新',
    categories: [],
    conditions: ['全新', '九成新', '八成新', '六成新'],
    submitting: false,
  },

  onLoad() {
    api.get('/api/categories').then(data => this.setData({ categories: data })).catch(() => {});
  },

  onChooseImages() {
    const remain = 9 - this.data.images.length;
    wx.chooseImage({ count: remain, sizeType: ['compressed'], success: (res) => {
      this.uploadImages(res.tempFilePaths);
    }});
  },

  async uploadImages(paths) {
    wx.showLoading({ title: '上传中...' });
    const urls = [...this.data.images];
    for (const path of paths) {
      try {
        const data = await new Promise((resolve, reject) => {
          wx.uploadFile({
            url: app.globalData.baseUrl + '/api/upload',
            filePath: path,
            name: 'file',
            header: { Authorization: 'Bearer ' + app.globalData.token },
            success(r) { resolve(JSON.parse(r.data).data); },
            fail: reject,
          });
        });
        urls.push(data.url);
      } catch {
        wx.showToast({ title: '上传失败', icon: 'none' });
        break;
      }
    }
    wx.hideLoading();
    this.setData({ images: urls });
  },

  onDeleteImage(e) {
    const idx = e.currentTarget.dataset.index;
    const images = [...this.data.images];
    images.splice(idx, 1);
    this.setData({ images });
  },

  onCategoryTap() {
    const items = this.data.categories.map(c => c.name);
    wx.showActionSheet({ itemList: items, success: (res) => {
      this.setData({ categoryId: this.data.categories[res.tapIndex].id, categoryName: items[res.tapIndex] });
    }});
  },

  onConditionTap() {
    wx.showActionSheet({ itemList: this.data.conditions, success: (res) => {
      this.setData({ condition: this.data.conditions[res.tapIndex] });
    }});
  },

  async onSubmit() {
    if (!auth.isVerified()) {
      wx.showModal({
        title: '提示', content: '请先完成学生认证再发布', confirmText: '去认证',
        success(res) { if (res.confirm) wx.navigateTo({ url: '/pages/auth/auth' }); }
      });
      return;
    }
    const { images, title, price, categoryId, condition, description } = this.data;
    if (images.length === 0) return wx.showToast({ title: '请上传图片', icon: 'none' });
    if (!title.trim()) return wx.showToast({ title: '请输入标题', icon: 'none' });
    if (!price || isNaN(price) || Number(price) <= 0) return wx.showToast({ title: '请输入有效价格', icon: 'none' });
    if (!categoryId) return wx.showToast({ title: '请选择分类', icon: 'none' });

    this.setData({ submitting: true });
    try {
      await api.post('/api/goods', {
        title: title.trim(), description: description.trim(), price: Number(price),
        original_price: this.data.originalPrice ? Number(this.data.originalPrice) : null,
        images, category_id: categoryId, condition,
      });
      wx.showToast({ title: '发布成功', icon: 'success' });
      setTimeout(() => {
        wx.switchTab({ url: '/pages/index/index' });
        this.setData({ images: [], title: '', price: '', originalPrice: '', description: '', categoryId: null, categoryName: '选择分类', condition: '九成新', submitting: false });
      }, 1500);
    } catch {
      this.setData({ submitting: false });
    }
  },
});
