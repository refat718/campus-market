exports.upload = async (req, res) => {
  if (!req.file) return res.status(400).json({ code: 400, msg: '请选择图片' });
  const url = `/uploads/${req.file.filename}`;
  res.json({ code: 0, data: { url } });
};
