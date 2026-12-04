import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";

import asyncHandler from "../utils/asynHandler.js";
import {
  activefreelancer,
  getfreelancerprofile,
} from "../controllers/freelancercontrollers.js";

import upload from "../config/db/upload.js";

const router = express.Router();
router.post(
  "/active",
  asyncHandler(authMiddleware),
  upload.fields([
    { name: "profilepic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asyncHandler(activefreelancer),
);
router.get("/:id", asyncHandler(getfreelancerprofile));

export default router;
