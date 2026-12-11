import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectToDB from "./config/db/connectTODB.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRouter.js";
import freelancerRoutes from "./routes/freelancerRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();
connectToDB();
app.use(
  cors({
    origin: process.env.MODE == "development" ? true : process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/uploads", express.static("uploads"));
app.get("/health", (req, res) => {
  res.send({ success: true, message: "server is running perfectly" });
});
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/freelancer", freelancerRoutes);
app.use("/api/v1/projects", projectRoutes);
app.use(errorMiddleware);

const PORT = process.env.PORT || 4400;

app.listen(PORT, () => {
  console.log(`server is run at: http://localhost:${PORT}/health`);
});
