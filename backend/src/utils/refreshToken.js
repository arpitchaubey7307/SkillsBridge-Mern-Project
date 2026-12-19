import jwt from "jsonwebtoken";
function refreshToken(jwtPayload, res) {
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
}
export default refreshToken;
