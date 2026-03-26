const { v4: uuidv4 } = require('uuid');
const { getContainer } = require('../config/cosmos');

const CONTAINER = 'Expenses';

// POST /expenses
const addExpense = async (req, res, next) => {
  try {
    const { amount, category, date } = req.body;
    const userId = req.user.id;

    const expense = {
      id: uuidv4(),
      userId,
      amount: parseFloat(amount),
      category,
      date,
      createdAt: new Date().toISOString()
    };

    const container = getContainer(CONTAINER);
    const { resource } = await container.items.create(expense);

    res.status(201).json({ status: 'success', message: 'Expense added', data: resource });
  } catch (err) {
    next(err);
  }
};

// GET /expenses
const getExpenses = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { category, startDate, endDate } = req.query;

    let query = `SELECT * FROM c WHERE c.userId = @userId`;
    const parameters = [{ name: '@userId', value: userId }];

    if (category) {
      query += ` AND c.category = @category`;
      parameters.push({ name: '@category', value: category });
    }
    if (startDate) {
      query += ` AND c.date >= @startDate`;
      parameters.push({ name: '@startDate', value: startDate });
    }
    if (endDate) {
      query += ` AND c.date <= @endDate`;
      parameters.push({ name: '@endDate', value: endDate });
    }

    query += ` ORDER BY c.date DESC`;

    const container = getContainer(CONTAINER);
    const { resources } = await container.items.query({ query, parameters }).fetchAll();

    res.json(resources);
  } catch (err) {
    next(err);
  }
};

// DELETE /expenses/:id
const deleteExpense = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const container = getContainer(CONTAINER);
    await container.item(id, userId).delete();

    res.json({ status: 'success', message: 'Expense deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { addExpense, getExpenses, deleteExpense };
