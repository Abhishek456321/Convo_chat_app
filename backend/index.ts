import dotenv from "dotenv";
import express from "express";
import cookieParser from "cookie-parser";
import cors, { CorsOptions } from "cors";
import "dotenv/config";
import connectToDb from "./src/config/db_config.js";
import userRouter from "./src/router/userRouter.js";
import { app, server } from "./src/socket/socket.js";
import { messageRouter } from "./src/router/messageRouter.js";
import passport from "passport";
import "./src/config/passport.js";
import oauthRoute from "./src/router/oauth.js";

const corsOptions: CorsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  credentials: true,
};
app.use(express.json());
app.use(cookieParser());

app.use(cors(corsOptions));
app.use(passport.initialize());
app.use("/api/user", userRouter);
app.use("/api/message", messageRouter);

app.use("/api/auth", oauthRoute);

const startServer = async () => {
  try {
    await connectToDb();
  } catch (error) {
    process.exit(1);
  }
  server.listen(4000, () => {
    console.log("port is listing at port 4000");
  });
};
startServer();
