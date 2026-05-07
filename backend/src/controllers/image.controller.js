import { processImage } from "../services/image.service.js";

export async function enhanceImage(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No image uploaded" });
    }

    const mode = req.body.mode || "sharpen";
    const validModes = [
      // Enhancement
      "sharpen", "denoise", "upscale", "vivid", "bw",
      // Filters
      "warm", "cool", "vintage", "fade", "drama",
    ];

    if (!validModes.includes(mode)) {
      return res
        .status(400)
        .json({ error: `Invalid mode. Choose: ${validModes.join(", ")}` });
    }

    const result = await processImage(req.file.path, mode);

    res.json({
      success: true,
      mode,
      originalName: req.file.originalname,
      outputUrl: `/outputs/${result.filename}`,
      metadata: result.metadata,
    });
  } catch (err) {
    console.error("Enhance error:", err);
    res.status(500).json({ error: err.message || "Processing failed" });
  }
}
