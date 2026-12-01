import express from "express";

import authMiddleware from "./../middlewares/authMiddleware.js";

import asyncHandler from "./../utils/asynHandler.js";
import {
  activefreelancer,
  getfreelancerprofile,
} from "../controllers/freelancercontrollers.js";

const router = express.Router();
router.post(
  "/active",
  asyncHandler(authMiddleware),
  asyncHandler(activefreelancer),
);
router.get("/:id", asyncHandler(getfreelancerprofile));

export default router;
