import express from 'express';
import { startOrJoinSession, leaveSession } from '../controllers/session.controller.js';
import userAuth from '../middlewares/userAuth.middleware.js';

const router = express.Router();

router.post('/:groupId', userAuth, startOrJoinSession);
router.post('/:groupId/leave', userAuth, leaveSession);

export default router;
