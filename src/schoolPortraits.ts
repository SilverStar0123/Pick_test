declare const require: { context(directory: string, recursive: boolean, pattern: RegExp): { keys(): string[]; (key: string): string | { default: string } } };
// Webpack indexes only portraits that exist. Adding a file is enough at the next build.
const sources = require.context("./school-portraits", false, /\.(webp|png|jpe?g)$/i);
const byName = new Map<string, string>();
for (const key of sources.keys()) {
  const asset = sources(key);
  byName.set(stem(key), typeof asset === "string" ? asset : asset.default);
}

function stem(path: string): string {
  return path.split("/").pop()!.replace(/\.[^.]+$/, "").toLowerCase();
}

const crops = new Map<string, Promise<string | undefined>>();
export function schoolPortrait(original: string): Promise<string | undefined> {
  const url = byName.get(stem(original));
  if (!url) return Promise.resolve(undefined);
  const cached = crops.get(url);
  if (cached) return cached;
  const crop = new Promise<string | undefined>(resolve => {
    const image = new Image();
    image.onerror = () => resolve(undefined);
    image.onload = () => {
      try {
        const side = Math.min(image.naturalWidth, image.naturalHeight);
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = Math.min(side, 256);
        const ctx = canvas.getContext("2d");
        if (!ctx || !side) return resolve(undefined);
        // Chibi artwork has the face in the upper part of the frame.
        const x = (image.naturalWidth - side) / 2;
        const y = Math.round((image.naturalHeight - side) * 0.30);
        ctx.drawImage(image, x, y, side, side, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/png"));
      } catch {
        resolve(undefined);
      }
    };
    image.src = url;
  });
  crops.set(url, crop);
  return crop;
}
