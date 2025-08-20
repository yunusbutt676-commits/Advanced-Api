import express from 'express';
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  getActivityLog
} from '../controllers/projectController.js';
import { protect } from '../middleware/auth.js';
import { checkProjectRole } from '../middleware/roleCheck.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .post(createProject)
  .get(getProjects);

router.route('/:id')
  .get(getProjectById)
  .put(checkProjectRole(['owner']), updateProject)
  .delete(checkProjectRole(['owner']), deleteProject);

router.route('/:id/activity').get(checkProjectRole(['owner', 'editor', 'viewer']), getActivityLog);

export default router;
