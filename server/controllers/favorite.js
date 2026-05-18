const Favorite = require('../models/favorite');

exports.toggle = async (req, res) => {
  const goodsId = parseInt(req.params.goodsId);
  const result = await Favorite.toggle(req.user.id, goodsId);
  res.json({ code: 0, data: result });
};

exports.check = async (req, res) => {
  const goodsId = parseInt(req.params.goodsId);
  const favorited = await Favorite.check(req.user.id, goodsId);
  res.json({ code: 0, data: { favorited } });
};

exports.myList = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const result = await Favorite.listByUser(req.user.id, page);
  res.json({ code: 0, data: result });
};
