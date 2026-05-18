const router = require('express').Router();
const ctrl = require('../controllers/message');
const { authRequired } = require('../middleware/auth');

router.get('/conversations', authRequired, ctrl.conversationList);
router.get('/:userId', authRequired, ctrl.conversation);
router.post('/:userId', authRequired, ctrl.send);

module.exports = router;
