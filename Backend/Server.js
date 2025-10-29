import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import fs from "fs";
import courseRoutes from "./routes/courseRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

//  Middleware
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // React frontend URL
}));

//  Ensure 'uploads' folder exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📁 'uploads' folder created automatically");
}

//  Serve static images from uploads folder
app.use("/uploads", express.static(uploadDir));

// API Routes
app.use("/api/courses", courseRoutes);
app.use("/api/user", userRoutes);

//  MongoDB Connection
mongoose
  .connect("mongodb://localhost:27017/academy", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(" MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
