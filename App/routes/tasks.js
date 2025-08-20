import express from 'express';
import {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  addComment
} from '../controllers/taskController.js';

import { protect } from '../middleware/auth.js';
import { checkProjectRole } from '../middleware/roleCheck.js';

const router = express.Router();

router.use(protect);

// Create a task — only 'owner' or 'editor' on the project
router.post('/', checkProjectRole(['owner', 'editor']), createTask);

// Get all tasks for a project — allowed for all project roles
router.get('/project/:projectId', checkProjectRole(['owner', 'editor', 'viewer']), getTasksByProject);

// Update task status
router.patch('/:id/status', checkProjectRole(['owner', 'editor']), updateTaskStatus);

// Add comment to task
router.post('/:id/comment', checkProjectRole(['owner', 'editor', 'viewer']), addComment);

export default router;
