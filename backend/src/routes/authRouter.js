import express from "express";
import {
  register,
  login,
  logout,
  getme,
} from "../controllers/authController.js";
import asyncHandler from "../utils/asynHandler.js";
const router = express.Router();
router.post("/register", asyncHandler(register));
router.post("/login", asyncHandler(login));
router.post("/logout", asyncHandler(logout));
router.get("/me", asyncHandler(getme));

export default router;
