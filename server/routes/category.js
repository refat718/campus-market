const router = require('express').Router();
const ctrl = require('../controllers/category');
router.get('/', ctrl.list);
module.exports = router;
