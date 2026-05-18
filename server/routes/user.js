const router = require('express').Router();
const ctrl = require('../controllers/user');
const { authRequired } = require('../middleware/auth');

router.post('/verify', authRequired, ctrl.submitVerify);

module.exports = router;
