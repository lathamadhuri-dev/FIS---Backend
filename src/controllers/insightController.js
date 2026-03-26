const { getContainer } = require('../config/cosmos');

// GET /insights
const getInsights = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split('T')[0];
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).toISOString().split('T')[0];

    const container = getContainer('Expenses');
    const { resources } = await container.items.query({
      query: `SELECT * FROM c WHERE c.userId = @userId AND c.date >= @start AND c.date <= @end`,
      parameters: [
        { name: '@userId', value: userId },
        { name: '@start', value: startOfMonth },
        { name: '@end', value: endOfMonth }
      ]
    }).fetchAll();

    const totalSpend = resources.reduce((sum, e) => sum + e.amount, 0);
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const daysPassed = today.getDate();
    const daysLeft = daysInMonth - daysPassed;
    const dailySpend = daysPassed > 0 ? totalSpend / daysPassed : 0;
    const monthlyBudget = req.user.monthlyBudget || 30000;
    const balanceLeft = monthlyBudget - totalSpend;

    let status = 'safe';
    if (balanceLeft < 0) status = 'overspent';
    else if (dailySpend * daysLeft > balanceLeft) status = 'warning';

    const categoryBreakdown = resources.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

    res.json({
      balance_left: Math.round(balanceLeft),
      daily_spend: Math.round(dailySpend),
      days_left: daysLeft,
      total_spend: Math.round(totalSpend),
      monthly_budget: monthlyBudget,
      status,
      category_breakdown: categoryBreakdown
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getInsights };
