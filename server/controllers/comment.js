const Comment = require('../models/comment');

exports.list = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const result = await Comment.listByGoods(req.params.goodsId, page);
  res.json({ code: 0, data: result });
};

exports.create = async (req, res) => {
  const { content } = req.body;
  if (!content || content.trim().length === 0) {
    return res.status(400).json({ code: 400, msg: '请输入留言' });
  }
  const comment = await Comment.create({
    goods_id: parseInt(req.params.goodsId),
    user_id: req.user.id,
    content: content.trim(),
  });
  res.json({ code: 0, data: comment });
};
