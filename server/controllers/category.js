const Category = require('../models/category');

exports.list = async (req, res) => {
  const categories = await Category.findAll();
  res.json({ code: 0, data: categories });
};
