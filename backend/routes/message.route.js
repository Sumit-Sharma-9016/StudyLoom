import express from 'express';
import { sendMessage, getGroupMessages} from '../controllers/message.controller.js'
import userAuth from '../middlewares/userAuth.middleware.js';

const router = express.Router();

router.get('/:groupId', userAuth, getGroupMessages);
router.post('/send', userAuth, sendMessage);

export default router;
