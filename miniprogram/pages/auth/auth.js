const api = require('../../utils/api');
const app = getApp();

Page({
  data: {
    school: '',
    studentId: '',
    verifyImage: '',
    submitting: false,
  },

  onChooseImage() {
    wx.chooseImage({ count: 1, sizeType: ['compressed'], success: (res) => {
      this.uploadImage(res.tempFilePaths[0]);
    }});
  },

  async uploadImage(path) {
    wx.showLoading({ title: '上传中...' });
    try {
      const data = await new Promise((resolve, reject) => {
        wx.uploadFile({
          url: app.globalData.baseUrl + '/api/upload',
          filePath: path, name: 'file',
          header: { Authorization: 'Bearer ' + app.globalData.token },
          success(r) { resolve(JSON.parse(r.data).data); },
          fail: reject,
        });
      });
      this.setData({ verifyImage: data.url });
    } catch {
      wx.showToast({ title: '上传失败', icon: 'none' });
    }
    wx.hideLoading();
  },

  async onSubmit() {
    const { school, studentId, verifyImage } = this.data;
    if (!school.trim()) return wx.showToast({ title: '请输入学校名称', icon: 'none' });
    if (!studentId.trim()) return wx.showToast({ title: '请输入学号', icon: 'none' });
    if (!verifyImage) return wx.showToast({ title: '请上传学生证照片', icon: 'none' });

    this.setData({ submitting: true });
    try {
      await api.post('/api/user/verify', { school: school.trim(), studentId: studentId.trim(), verifyImage });
      wx.showToast({ title: '提交成功，等待审核', icon: 'success' });
      setTimeout(() => wx.navigateBack(), 1500);
    } catch {
      this.setData({ submitting: false });
    }
  },
});
