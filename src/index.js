import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import postRoutes from "./routes/posts.js";
import startCron from "./cron.js";
dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 5000;
const MONGO =
  process.env.MONGO_URI || "mongodb://localhost:27017/rbac_group_therapy";

mongoose
  .connect(MONGO, {})
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log("Server running on", PORT));
    startCron();
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
  });
