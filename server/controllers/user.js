const User = require('../models/user');

exports.submitVerify = async (req, res) => {
  const { school, studentId, verifyImage } = req.body;
  if (!school || !studentId || !verifyImage) {
    return res.status(400).json({ code: 400, msg: '请填写学校、学号并上传学生证' });
  }
  const user = await User.findById(req.user.id);
  if (user.verify_status === 'pending') {
    return res.status(400).json({ code: 400, msg: '审核中，请耐心等待' });
  }
  await User.updateVerify(req.user.id, {
    verify_status: 'pending', school, student_id: studentId, verify_image: verifyImage,
  });
  res.json({ code: 0, msg: '已提交审核' });
};
