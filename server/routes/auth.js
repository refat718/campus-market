const router = require('express').Router();
const ctrl = require('../controllers/auth');
const { authRequired } = require('../middleware/auth');

router.post('/login', ctrl.login);
router.get('/profile', authRequired, ctrl.getProfile);

module.exports = router;
