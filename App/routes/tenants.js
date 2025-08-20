import express from 'express';
import { createTenant } from '../controllers/tenantController.js';

const router = express.Router();

router.post('/', createTenant);

export default router;
