import jwt from "jsonwebtoken";
async function authMiddleware(req, res, nex) {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(404).send({ success: false, message: "token not found" });
  }
  const userPayload = jwt.verify(token, process.env.JWT_SECRET);
  if (!userPayload) {
    return res.status(404).send({ success: false, message: "invalid token" });
  }
  req.user = userPayload;
  next();
}
export default authMiddleware;
