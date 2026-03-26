const router = require('express').Router();
const { body, query, validationResult } = require('express-validator');
const { addExpense, getExpenses, deleteExpense } = require('../controllers/expenseController');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

router.post('/',
  body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be a positive number'),
  body('category').notEmpty().withMessage('Category is required'),
  body('date').isISO8601().withMessage('Date must be valid ISO 8601'),
  validate,
  addExpense
);

router.get('/', getExpenses);
router.delete('/:id', deleteExpense);

module.exports = router;
