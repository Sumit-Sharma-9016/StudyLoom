import express from "express";
import { searchUsers, searchCommunities } from "../controllers/search.controller.js";
import userAuth from "../middlewares/userAuth.middleware.js";

const router = express.Router();

router.get("/users", userAuth, searchUsers);
router.get("/communities", userAuth, searchCommunities);

export default router;
