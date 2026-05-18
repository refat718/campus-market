const router = require('express').Router();
const ctrl = require('../controllers/comment');
const { authRequired } = require('../middleware/auth');

router.get('/goods/:goodsId', ctrl.list);
router.post('/goods/:goodsId', authRequired, ctrl.create);

module.exports = router;
