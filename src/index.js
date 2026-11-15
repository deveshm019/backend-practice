import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import express from "express";
import connectDB from "./db/dbconnect.js";

connectDB();

/*
Code to connect DB and initialize app in index.js itself:
const app = express();
(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI + "/" + DB_NAME);
    app.on("error", (error) => {
      console.log(error);
    });
    app.listen(process.env.PORT, () => {
      console.log("App running on PORT: " + process.env.PORT);
    });
  } catch (error) {
    console.log(error);
  }
})();
*/
