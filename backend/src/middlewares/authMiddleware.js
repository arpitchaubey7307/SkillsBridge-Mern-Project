import jwt from "jsonwebtoken";

async function authMiddleware(req, res, next) {
  const token = req.cookies?.token;

  // Checking if there is no token
  if (!token) {
    return res.status(404).send({ success: false, message: "Token Not Found" });
  }
  // Decoding token
  const userPayload = jwt.verify(token, process.env.JWT_SECRET);

  if (!userPayload) {
    return res.status(400).send({ success: false, message: "Invalid Token" });
  }

  // Storing userData inside the user key of req
  req.user = userPayload;
  next();
}

export default authMiddleware;
