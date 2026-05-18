const multer = require('multer');
const path = require('path');
const { upload: uploadConfig } = require('../config');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (uploadConfig.allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('仅支持 jpg/png/webp 格式图片'));
  }
};

module.exports = multer({ storage, fileFilter, limits: { fileSize: uploadConfig.maxSize } });
