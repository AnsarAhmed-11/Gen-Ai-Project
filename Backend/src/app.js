import express from "express";
import cors from "cors";
//require all routes here
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
//using all the routes here
app.use("/api/auth", authRouter);

export default app;
