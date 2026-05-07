import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import imageRoutes from "./routes/image.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 4000;

// Support multiple origins via comma-separated env var, or allow-all in container env
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN;
const corsOrigin = ALLOWED_ORIGIN
  ? ALLOWED_ORIGIN.split(",").map((o) => o.trim())
  : true; // allow all — request dari nginx proxy tidak membawa origin header

app.use(cors({
  origin: corsOrigin,
  methods: ["GET", "POST"],
}));
app.use(express.json());

// Serve processed output images statically
app.use("/outputs", express.static(path.join(__dirname, "outputs")));

// Routes
app.use("/api/image", imageRoutes);

app.get("/api/health", (_, res) => {
  res.json({ status: "ok", message: "AI Image Enhancer API running" });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
