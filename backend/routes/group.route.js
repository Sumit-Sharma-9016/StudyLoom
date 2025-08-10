import express from 'express';
import { getGroups, createGroup, addMemberToGroup } from '../controllers/group.controller.js';
import userAuth from '../middlewares/userAuth.middleware.js';


const router = express.Router();

router.get('/get',userAuth, getGroups);
router.post('/create', userAuth, createGroup);
router.post('/:groupId/add-member', userAuth, addMemberToGroup);

export default router