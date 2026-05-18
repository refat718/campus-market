const router = require('express').Router();
const ctrl = require('../controllers/admin');
const { authRequired } = require('../middleware/auth');

router.get('/verifications', authRequired, ctrl.pendingList);
router.post('/verifications/:userId/review', authRequired, ctrl.review);

module.exports = router;
