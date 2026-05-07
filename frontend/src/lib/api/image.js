const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

/**
 * Send image to backend for enhancement
 * @param {File} file
 * @param {string} mode - Enhancement: sharpen|denoise|upscale|vivid|bw
 *                        Filter:     warm|cool|vintage|fade|drama
 * @returns {Promise<{outputUrl: string, metadata: object}>}
 */
export async function enhanceImage(file, mode) {
  const form = new FormData();
  form.append("image", file);
  form.append("mode", mode);

  const res = await fetch(`${BASE_URL}/api/image/enhance`, {
    method: "POST",
    body: form,
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.error || "Enhancement failed");

  return {
    outputUrl: `${BASE_URL}${data.outputUrl}`,
    metadata: data.metadata,
  };
}
