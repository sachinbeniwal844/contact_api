import express from "express";
import mongoose from "mongoose";
import bodyParser from "express";
import userRouter from "./Routes/user.js";
import contactRouter from "./Routes/contact.js";
import { config } from "dotenv";

const app = express();

app.use(bodyParser.json());

//.env setup
config({ path: ".env" });

//User Router
app.use("/api/user", userRouter);

// contact Router
app.use("/api/contact", contactRouter);

//home route
app.get("/", (req, res) => {
  res.json({ message: "This is home route working" });
});

mongoose
  .connect(process.env.MONGO_URI, { dbName: "Nodejs_Mastery_course" })
  .then(() => console.log("mongodb connected!....."))
  .catch((err) => console.log(err));

const port = process.env.PORT;
app.listen(port, (req, res) =>
  console.log(`server is running on the port ${port}`)
);
