import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

//Cross-origin access
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

//For parsing JSON ojects
app.use(express.json({ limit: "16kb" }));

//For parsing URLs
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

//For files and images
app.use(express.static("public"));

//For reading and updating cookies
app.use(cookieParser());

export default app;
