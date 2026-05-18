const router = require('express').Router();
const upload = require('../middleware/upload');
const ctrl = require('../controllers/upload');
const { authRequired } = require('../middleware/auth');

router.post('/', authRequired, upload.single('file'), ctrl.upload);

module.exports = router;
