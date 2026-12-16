import express from "express";
import authMiddleware from "./../middlewares/authMiddleware.js";

import asyncHandler from "./../utils/asynHandler.js";
import {
  activefreelancer,
  getfreelancerprofile,
  getAllFreelancers,
  getMyApplication,
} from "../controllers/freelancercontrollers.js";

import upload from "./../config/db/upload.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";

const router = express.Router();
router.post(
  "/active",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("client")),
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
  ]),
  asyncHandler(activefreelancer),
);

router.get("/", asyncHandler(getAllFreelancers));

router.get(
  "/my-applications",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("freelancer")),
  asyncHandler(getMyApplication),
);

router.get("/:id", asyncHandler(getfreelancerprofile));
export default router;
