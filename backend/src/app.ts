import express from "express";
import cors from "cors";
import env from "./config/env.ts";
import userRouter from "./modules/user/index.route.ts";
import googleAuthRouter from "./modules/googleAuth/index.route.ts";
import assetRouter from "./modules/asset/index.route.ts";
import assetShareRouter from "./modules/asset/share/index.route.ts";
import morgan from "morgan"


import cookieParser from 'cookie-parser';
const app = express();
app.use(morgan('dev'))
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: env.ORIGIN_URL,
    credentials: true
  }),
);

app.use("/api/user", userRouter);
app.use("/api/google-auth", googleAuthRouter);
app.use("/api/asset/share", assetShareRouter);
app.use("/api/asset", assetRouter);


export default app;
