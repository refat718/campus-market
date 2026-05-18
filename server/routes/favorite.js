const router = require('express').Router();
const ctrl = require('../controllers/favorite');
const { authRequired } = require('../middleware/auth');

router.get('/', authRequired, ctrl.myList);
router.post('/:goodsId/toggle', authRequired, ctrl.toggle);
router.get('/:goodsId/check', authRequired, ctrl.check);

module.exports = router;
