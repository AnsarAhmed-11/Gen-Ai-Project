import express from "express";
import cors from "cors";
//require all routes here
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import interviewRouter from "./routes/interview.routes.js";
const app = express();
app.use(
  cors({
    origin: process.env.VITE_APP_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
//using all the routes here
app.use("/api/auth", authRouter);
app.use("/api/interview",interviewRouter);
export default app;
