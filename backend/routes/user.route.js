import express from 'express';
import {addFriend, getUser, joinCommunity} from '../controllers/user.controller.js'
import userAuth from '../middlewares/userAuth.middleware.js';

const router = express.Router();

router.get('/me',userAuth, getUser);
router.post('/add-friend', userAuth, addFriend);
router.post("/join-community", userAuth, joinCommunity);

export default router