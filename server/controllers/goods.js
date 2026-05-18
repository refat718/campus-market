const Goods = require('../models/goods');
const User = require('../models/user');

exports.create = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (user.verify_status !== 'approved') {
      return res.status(403).json({ code: 403, msg: '请先完成学生认证' });
    }
    const { title, description, price, original_price, images, category_id, condition } = req.body;
    if (!title || !price || !images || images.length === 0 || !category_id) {
      return res.status(400).json({ code: 400, msg: '请填写必填项' });
    }
    const goods = await Goods.create({
      title, description: description || '', price, original_price: original_price || null,
      images, category_id, condition: condition || '九成新', seller_id: req.user.id,
    });
    res.json({ code: 0, data: goods });
  } catch (err) {
    console.error('Create goods error:', err);
    res.status(500).json({ code: 500, msg: '发布失败' });
  }
};

exports.list = async (req, res) => {
  const { page = 1, pageSize = 10, category_id, keyword, seller_id } = req.query;
  const result = await Goods.findList({
    page: parseInt(page), pageSize: Math.min(parseInt(pageSize), 20),
    category_id: category_id ? parseInt(category_id) : null,
    keyword: keyword || null,
    seller_id: seller_id ? parseInt(seller_id) : null,
  });
  res.json({ code: 0, data: result });
};

exports.detail = async (req, res) => {
  const goods = await Goods.findById(req.params.id);
  if (!goods) return res.status(404).json({ code: 404, msg: '商品不存在' });
  await Goods.incViewCount(req.params.id);
  res.json({ code: 0, data: goods });
};

exports.myList = async (req, res) => {
  const { page = 1, status } = req.query;
  const result = await Goods.findList({
    page: parseInt(page), pageSize: 10,
    seller_id: req.user.id,
    status: status || 'on_sale',
  });
  res.json({ code: 0, data: result });
};

exports.offShelf = async (req, res) => {
  const goods = await Goods.findById(req.params.id);
  if (!goods || goods.seller_id !== req.user.id) {
    return res.status(403).json({ code: 403, msg: '无权操作' });
  }
  await Goods.updateStatus(req.params.id, 'off_shelf');
  res.json({ code: 0, msg: '已下架' });
};

exports.markSold = async (req, res) => {
  const goods = await Goods.findById(req.params.id);
  if (!goods || goods.seller_id !== req.user.id) {
    return res.status(403).json({ code: 403, msg: '无权操作' });
  }
  await Goods.updateStatus(req.params.id, 'sold');
  res.json({ code: 0, msg: '已标记售出' });
};
