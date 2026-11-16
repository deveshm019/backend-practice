import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import connectDB from "./db/dbconnect.js";
import app from "./app";

connectDB()
  .then(() => {
    app.on("error", (err) => {
      console.log("Error starting server!!! ", err);
    });
    app.listen(process.env.PORT, () => {
      console.log("Server working on: ", process.env.PORT);
    });
  })
  .catch((err) => {
    console.log("DB Connection failed!!! " + err);
  });
