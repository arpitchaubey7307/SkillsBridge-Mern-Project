import dotenv from "dotenv";
dotenv.config();
import express from "express";
import connectToDB from "./config/db/connectTODB.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRouter.js";
import freelancerRoutes from "./routes/freelancerRoutes.js";
import cookieParser from "cookie-parser";

const app = express();
connectToDB();
app.use(express.json());
app.use(cookieParser());
app.use(errorMiddleware);
app.get("/health", (req, res) => {
  res.send({ success: true, message: "server is running perfectly" });
});
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/freelancer", freelancerRoutes);

const PORT = process.env.PORT || 4400;

app.listen(PORT, () => {
  console.log(`server is run at: http://localhost:${PORT}/health`);
});
