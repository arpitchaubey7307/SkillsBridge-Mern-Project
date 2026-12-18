import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asynHandler.js";
import roleCheckMiddleware from "../middlewares/roleCheckMiddleware.js";
import {
  createProject,
  uploadProject,
  deleteProject,
  getclientProject,
  getAllProject,
  getprojectDetail,
  applyproject,
  acceptproposal,
  markprojectComplete,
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
router.get("/:projectId", asyncHandler(getprojectDetail));

router.post(
  "/apply",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("freelancer")),
  asyncHandler(applyproject),
);
router.post(
  "/accept",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("client")),
  asyncHandler(acceptproposal),
);
router.post(
  "/mark-complete",
  asyncHandler(authMiddleware),
  asyncHandler(roleCheckMiddleware("client")),
  asyncHandler(markprojectComplete),
);
export default router;
