const router = require('express').Router();
const { body } = require('express-validator');
const { register, login } = require('../controllers/authController');

router.post('/register',
  body('email').isEmail(),
  body('name').notEmpty(),
  register
);
router.post('/login',
  body('email').isEmail(),
  login
);
module.exports = router;
