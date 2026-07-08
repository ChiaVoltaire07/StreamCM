import { Router } from 'express';
import { getUserProfileController } from './users.controller.js';

const router = Router();

router.get('/profile', getUserProfileController);

export default router;