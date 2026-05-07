import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";
import fs from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = path.join(__dirname, "../outputs");

// Ensure output dir exists
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const MODES = {
  // ── Enhancement modes ──
  sharpen: (pipeline) =>
    pipeline
      .sharpen({ sigma: 1.5, m1: 1.5, m2: 0.7 })
      .modulate({ brightness: 1.02 }),

  denoise: (pipeline) =>
    pipeline.median(3).sharpen({ sigma: 0.5 }).modulate({ brightness: 1.01 }),

  upscale: (pipeline, meta) =>
    pipeline.resize(meta.width * 2, meta.height * 2, {
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false,
    }),

  vivid: (pipeline) =>
    pipeline
      .modulate({ saturation: 1.5, brightness: 1.05 })
      .sharpen({ sigma: 0.8 })
      .linear(1.1, -10),

  bw: (pipeline) =>
    pipeline
      .grayscale()
      .modulate({ brightness: 1.05 })
      .sharpen({ sigma: 0.6 })
      .linear(1.08, -5),

  // ── Filter / Preset modes ──
  // Warm: boost reds/yellows, reduce blues
  warm: (pipeline) =>
    pipeline
      .modulate({ brightness: 1.04, saturation: 1.15 })
      .recomb([
        [1.1,  0.05, 0.0 ],
        [0.0,  1.05, 0.0 ],
        [0.0,  0.0,  0.85],
      ]),

  // Cool: boost blues, reduce warm tones
  cool: (pipeline) =>
    pipeline
      .modulate({ brightness: 1.02, saturation: 1.1 })
      .recomb([
        [0.88, 0.0,  0.0 ],
        [0.0,  1.0,  0.05],
        [0.05, 0.08, 1.15],
      ]),

  // Vintage: sepia-like with faded look
  vintage: (pipeline) =>
    pipeline
      .modulate({ brightness: 1.0, saturation: 0.6 })
      .recomb([
        [0.393, 0.769, 0.189],
        [0.349, 0.686, 0.168],
        [0.272, 0.534, 0.131],
      ])
      .linear(0.9, 15),

  // Fade: desaturated matte look, lifted blacks
  fade: (pipeline) =>
    pipeline
      .modulate({ brightness: 1.05, saturation: 0.7 })
      .linear(0.85, 20),

  // Drama: high contrast, deep shadows, vivid colors
  drama: (pipeline) =>
    pipeline
      .modulate({ brightness: 0.95, saturation: 1.4 })
      .gamma(1.3)
      .linear(1.2, -20)
      .sharpen({ sigma: 1.2 }),
};

export async function processImage(inputPath, mode) {
  const filename = `enhanced_${uuidv4()}.jpg`;
  const outputPath = path.join(OUTPUT_DIR, filename);

  const image = sharp(inputPath);
  const meta = await image.metadata();

  let pipeline = sharp(inputPath);
  pipeline = MODES[mode](pipeline, meta);

  const info = await pipeline
    .jpeg({ quality: 92, progressive: true })
    .toFile(outputPath);

  // Clean up upload
  fs.unlink(inputPath, () => {});

  return {
    filename,
    metadata: {
      width: info.width,
      height: info.height,
      size: info.size,
      mode,
    },
  };
}
