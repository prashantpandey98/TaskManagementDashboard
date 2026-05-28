const express = require('express');
const { body } = require('express-validator');
const { getTasks, getTask, createTask, updateTask, deleteTask, toggleStatus } = require('../controllers/taskController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.use(auth);

router.get('/', getTasks);
router.get('/:id', getTask);

router.post('/', [
  body('title').trim().notEmpty().withMessage('Title is required')
], createTask);

router.put('/:id', [
  body('title').optional().trim().notEmpty().withMessage('Title cannot be empty')
], updateTask);

router.patch('/:id/toggle', toggleStatus);
router.delete('/:id', deleteTask);

module.exports = router;
