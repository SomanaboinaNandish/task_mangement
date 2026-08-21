const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { getTaskAnalytics } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');

// All task routes require authentication
router.use(protect);

// Analytics route (must be before :id route)
router.get('/analytics', getTaskAnalytics);

// CRUD routes
router.route('/')
  .post(createTask)
  .get(getTasks);

router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;
