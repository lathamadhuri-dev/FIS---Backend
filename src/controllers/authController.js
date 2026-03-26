const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { getContainer } = require('../config/cosmos');

// POST /auth/register
const register = async (req, res, next) => {
  try {
    const { email, name, monthlyBudget } = req.body;
    const container = getContainer('Users');

    const { resources } = await container.items.query({
      query: `SELECT * FROM c WHERE c.email = @email`,
      parameters: [{ name: '@email', value: email }]
    }).fetchAll();

    if (resources.length > 0) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const user = { id: uuidv4(), email, name, monthlyBudget: monthlyBudget || 30000, createdAt: new Date().toISOString() };
    await container.items.create(user);

    const token = jwt.sign({ id: user.id, email: user.email, monthlyBudget: user.monthlyBudget }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ status: 'success', token, user: { id: user.id, email, name } });
  } catch (err) {
    next(err);
  }
};

// POST /auth/login
const login = async (req, res, next) => {
  try {
    const { email } = req.body;
    const container = getContainer('Users');

    const { resources } = await container.items.query({
      query: `SELECT * FROM c WHERE c.email = @email`,
      parameters: [{ name: '@email', value: email }]
    }).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = resources[0];
    const token = jwt.sign({ id: user.id, email: user.email, monthlyBudget: user.monthlyBudget }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ status: 'success', token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
