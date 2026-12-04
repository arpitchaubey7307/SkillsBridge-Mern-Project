import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asynHandler.js";
import {
  createProject,
  uploadProject,
  deleteProject,
  getclientProject,
  getAllProject,
} from "../controllers/projectControllers.js";

const router = express.Router();
router.post("/", asyncHandler(authMiddleware), asyncHandler(createProject));
router.put("/", asyncHandler(authMiddleware), asyncHandler(uploadProject));
router.delete("/", asyncHandler(authMiddleware), asyncHandler(deleteProject));
router.get(
  "/my-projects",
  asyncHandler(authMiddleware),
  asyncHandler(getclientProject),
);

router.get("/", asyncHandler(getAllProject));
export default router;
