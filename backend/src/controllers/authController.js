import userModel from "../models/User.js";
import bcrypt from "bcrypt";

import jwt from "jsonwebtoken";
async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .send({ success: false, message: "requird data not found" });
  }
  const userData = await userModel.findOne({ email: email });
  if (userData) {
    return res
      .status(400)
      .send({ success: false, message: "user already register" });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new userModel({
    name: name,
    email: email,
    password: hashedPassword,
    role: "client",
  });
  const newUserdata = await newUser.save();
  return res.send({
    success: true,
    message: "user register successfully",
    data: newUserdata,
  });
}
async function login(req, res) {
  const { email, password } = req.body;
  const userData = await userModel.findOne({ email: email });
  if (!userData) {
    return res
      .status(400)
      .send({ success: false, message: "email or password is invalid" });
  }
  const dbUserPassword = userData.password;
  const isPasswordMatch = await bcrypt.compare(password, dbUserPassword);
  if (!isPasswordMatch) {
    return res
      .status(400)
      .send({ success: false, message: "email or password is invalid" });
  }
  const jwtPayload = {
    name: userData.name,
    email: userData.email,
    UserId: userData._id,
    role: userData.role,
  };
  const token = jwt.sign(jwtPayload, process.env.Jwt_SECRET, {
    expiresIn: process.env.Jwt_EXPIRY,
  });
  const isProduction = process.env.MODE == "Production";
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
  return res.send({
    success: true,
    message: "login successfully",
    data: jwtPayload,
  });
}
// async function login(req, res) {}
async function logout(req, res) {
  res.clearCookie("token");
  return res.send({
    success: true,
    message: "logout successfully",
  });
}
async function getme(req, res) {
  res.send({ success: true, message: "success", data: req.user });
}

export { register, login, logout, getme };
