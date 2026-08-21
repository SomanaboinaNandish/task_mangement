const Task = require('../models/Task');

// @route   GET /api/tasks/analytics
// @desc    Get user-scoped task metrics and summary analytics
// @access  Private
const getTaskAnalytics = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Fetch counts in parallel for performance
    const [
      totalTasks,
      completedTasks,
      todoTasks,
      inProgressTasks,
      highPriorityTasks,
      mediumPriorityTasks,
      lowPriorityTasks,
    ] = await Promise.all([
      Task.countDocuments({ userId }),
      Task.countDocuments({ userId, status: 'Done' }),
      Task.countDocuments({ userId, status: 'Todo' }),
      Task.countDocuments({ userId, status: 'In Progress' }),
      Task.countDocuments({ userId, priority: 'High' }),
      Task.countDocuments({ userId, priority: 'Medium' }),
      Task.countDocuments({ userId, priority: 'Low' }),
    ]);

    const pendingTasks = totalTasks - completedTasks;
    const completionPercentage = totalTasks > 0
      ? Math.round((completedTasks / totalTasks) * 100)
      : 0;

    res.status(200).json({
      success: true,
      totalTasks,
      completedTasks,
      pendingTasks,
      completionPercentage,
      todoTasks,
      inProgressTasks,
      highPriorityTasks,
      mediumPriorityTasks,
      lowPriorityTasks,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTaskAnalytics,
};
