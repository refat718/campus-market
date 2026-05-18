const router = require('express').Router();
const ctrl = require('../controllers/goods');
const { authRequired, authOptional } = require('../middleware/auth');

router.get('/', authOptional, ctrl.list);
router.get('/my', authRequired, ctrl.myList);
router.get('/:id', authOptional, ctrl.detail);
router.post('/', authRequired, ctrl.create);
router.put('/:id/off-shelf', authRequired, ctrl.offShelf);
router.put('/:id/mark-sold', authRequired, ctrl.markSold);

module.exports = router;
