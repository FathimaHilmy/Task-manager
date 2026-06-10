import express from "express";
import dotenv from "dotenv";
import connectDB from "./db.js";
import cors from "cors";
import routers from "./routers.js";
dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

connectDB();

app.use("/api", routers);

app.post("/api/signup", (req, res) => {
  console.log("Received body:", req.body);

  res.json({ message: "test success" });
});
