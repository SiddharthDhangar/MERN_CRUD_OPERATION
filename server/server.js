import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import connectDB from "./db.js";
import userRouter from "./routes/userRoute.js";
import cors from "cors";
const app = express();

app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 7000;

connectDB();

app.use("/api", userRouter);

app.listen(PORT, () => {
  console.log(`listening on port ${PORT}`);
});
