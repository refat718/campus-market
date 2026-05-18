const User = require('../models/user');

exports.pendingList = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ code: 403, msg: '无权限' });
  const list = await User.findPending();
  res.json({ code: 0, data: list });
};

exports.review = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ code: 403, msg: '无权限' });
  const { action } = req.body;
  const { userId } = req.params;
  if (action === 'approve') {
    await User.approveVerify(parseInt(userId));
  } else {
    await User.rejectVerify(parseInt(userId));
  }
  res.json({ code: 0, msg: action === 'approve' ? '已通过' : '已拒绝' });
};
