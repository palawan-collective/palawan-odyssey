export type BrandingRecord = {
  /** Data URL of the uploaded logo (SVG, PNG or WebP). */
  logoDataUrl: string;
  logoFileName: string;
  logoMime: string;
  logoBytes: number;
  logoWidth: number | null;
  logoHeight: number | null;
  showInHero: boolean;
  heroSize: number;
  headerSize: number;
  footerSize: number;
};

export const defaultBranding: BrandingRecord = {
  logoDataUrl: "",
  logoFileName: "",
  logoMime: "",
  logoBytes: 0,
  logoWidth: null,
  logoHeight: null,
  showInHero: false,
  heroSize: 240,
  headerSize: 40,
  footerSize: 168,
};

export const SIZE_LIMITS = {
  header: { min: 28, max: 80, label: "Header mark" },
  footer: { min: 120, max: 320, label: "Footer lockup" },
  hero: { min: 120, max: 520, label: "Hero logo" },
} as const;

export const MAX_LOGO_BYTES = 900_000;

export const ACCEPTED_MIME = [
  "image/svg+xml",
  "image/png",
  "image/webp",
] as const;

export function describeMime(mime: string) {
  if (mime === "image/svg+xml") return "SVG";
  if (mime === "image/png") return "PNG";
  if (mime === "image/webp") return "WebP";
  return mime;
}

/**
 * Reads the alpha channel of a raster logo from its header bytes. SVG is
 * treated as transparent by default because its fills are editable vector art.
 */
export function checkTransparency(
  mime: string,
  bytes: Uint8Array,
): { transparent: boolean; reason: string } {
  if (mime === "image/svg+xml") {
    const source = new TextDecoder().decode(bytes);
    const hasBackground = /<rect[^>]+fill="(?!none)[^"]+"/i.test(source);
    return {
      transparent: true,
      reason: hasBackground
        ? "SVG detected. It is transparent by default, but this file paints a filled rectangle — confirm it does not cover the mark with a solid panel."
        : "SVG detected. Vector artwork has a transparent background by default.",
    };
  }

  if (mime === "image/png") {
    // Colour types 4 and 6 carry alpha; palette PNGs express transparency with
    // a tRNS chunk, so the chunk marker is checked as well.
    const colorType = bytes[25];
    const source = Buffer.from(bytes).toString("latin1");
    const hasTransparencyChunk = source.includes("tRNS");
    const transparent = colorType === 4 || colorType === 6 || hasTransparencyChunk;
    return {
      transparent,
      reason: transparent
        ? "PNG detected with transparency — the background is clear."
        : "This PNG is fully opaque. It will show a visible block behind the logo. Export with a transparent background (PNG-24 with alpha).",
    };
  }

  if (mime === "image/webp") {
    const chunk = String.fromCharCode(...bytes.slice(12, 16));
    const alpha =
      chunk === "VP8L" ||
      (chunk === "VP8X" && ((bytes[20] ?? 0) & 0b00010000) !== 0);
    return {
      transparent: alpha,
      reason: alpha
        ? "WebP detected with transparency support."
        : "This WebP has no alpha channel. Export a transparent WebP or PNG.",
    };
  }

  return { transparent: false, reason: "Unsupported file format." };
}

export async function readLogoFile(file: File): Promise<
  | { ok: true; branding: BrandingRecord; transparency: { transparent: boolean; reason: string } }
  | { ok: false; error: string }
> {
  if (!(ACCEPTED_MIME as readonly string[]).includes(file.type)) {
    return {
      ok: false,
      error: "Use an SVG, transparent PNG or transparent WebP file. Other formats cannot hold a transparent background reliably.",
    };
  }
  if (file.size > MAX_LOGO_BYTES) {
    return {
      ok: false,
      error: `The file is ${(file.size / 1024 / 1024).toFixed(1)} MB. Keep the logo under ${MAX_LOGO_BYTES / 1024 / 1024} MB so it loads instantly.`,
    };
  }

  const buffer = new Uint8Array(await file.arrayBuffer());
  const header = buffer.slice(0, 64);
  const isSvg = file.type === "image/svg+xml";
  const isPng =
    file.type === "image/png" &&
    buffer[0] === 0x89 &&
    String.fromCharCode(...buffer.slice(1, 4)) === "PNG";
  const isWebp =
    file.type === "image/webp" &&
    String.fromCharCode(...buffer.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...buffer.slice(8, 12)) === "WEBP";

  if (!isSvg && !isPng && !isWebp) {
    return { ok: false, error: "The file contents do not match its type. Re-export the logo and try again." };
  }

  // Raster logos are normalized on upload: near-white background pixels become
  // transparent and the empty margins are trimmed, so the mark sits cleanly on
  // ivory, navy and photography without a visible block behind it.
  const normalized = isSvg ? null : await normalizeRasterLogo(file);
  const dimensions = normalized
    ? { width: normalized.width, height: normalized.height }
    : await readDimensions(file);
  const transparency = normalized
    ? {
        transparent: normalized.transparent,
        reason: normalized.transparent
          ? `${describeMime(normalized.mime)} normalized on upload: ${normalized.removedBackground ? "white background removed" : "background kept"}, margins trimmed. The mark is transparent and consistent at every size.`
          : `${describeMime(normalized.mime)} checked: the background is opaque and not white, so it could not be removed automatically. Export a transparent PNG for the cleanest result.`,
      }
    : file.type === "image/svg+xml"
      ? null
      : await detectAlphaByRendering(file);
  const finalTransparency = transparency ?? checkTransparency(file.type, buffer);

  return {
    ok: true,
    transparency: finalTransparency,
    branding: {
      logoDataUrl: normalized?.dataUrl ?? (await readFileAsDataUrl(file)),
      logoFileName: file.name.slice(0, 120),
      logoMime: normalized?.mime ?? file.type,
      logoBytes: normalized?.bytes ?? file.size,
      logoWidth: dimensions.width,
      logoHeight: dimensions.height,
      showInHero: false,
      heroSize: 240,
      headerSize: 40,
      footerSize: 168,
    },
  };
}

/**
 * Removes a near-white background from a raster logo, trims the empty margins
 * and returns a transparent PNG. Returns null when the canvas is unavailable or
 * the image is empty, in which case the original file is kept.
 */
async function normalizeRasterLogo(file: File): Promise<
  | {
      dataUrl: string;
      width: number;
      height: number;
      mime: string;
      bytes: number;
      removedBackground: boolean;
      transparent: boolean;
    }
  | null
> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const maxEdge = 1200;
        const scale = Math.min(
          1,
          maxEdge / Math.max(image.naturalWidth, image.naturalHeight),
        );
        const width = Math.max(1, Math.round(image.naturalWidth * scale));
        const height = Math.max(1, Math.round(image.naturalHeight * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        context.drawImage(image, 0, 0, width, height);
        const imageData = context.getImageData(0, 0, width, height);
        const pixels = imageData.data;

        let removedBackground = false;
        let minX = width;
        let minY = height;
        let maxX = -1;
        let maxY = -1;

        for (let index = 0; index < pixels.length; index += 4) {
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const alpha = pixels[index + 3];
          if (alpha === 0) continue;

          const lowest = Math.min(red, green, blue);
          const highest = Math.max(red, green, blue);
          const neutral = highest - lowest < 20;
          let nextAlpha = alpha;
          if (neutral && lowest > 235) {
            nextAlpha = 0;
            removedBackground = true;
          } else if (neutral && lowest > 200) {
            // Soften anti-aliased edges instead of leaving a grey halo.
            nextAlpha = Math.round((alpha * (255 - lowest)) / 55);
          }
          pixels[index + 3] = nextAlpha;

          if (nextAlpha > 8) {
            const pixel = index / 4;
            const x = pixel % width;
            const y = Math.floor(pixel / width);
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }

        if (maxX < minX || maxY < minY) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }

        const padding = 2;
        minX = Math.max(0, minX - padding);
        minY = Math.max(0, minY - padding);
        maxX = Math.min(width - 1, maxX + padding);
        maxY = Math.min(height - 1, maxY + padding);
        const trimmedWidth = maxX - minX + 1;
        const trimmedHeight = maxY - minY + 1;

        const output = document.createElement("canvas");
        output.width = trimmedWidth;
        output.height = trimmedHeight;
        const outputContext = output.getContext("2d");
        if (!outputContext) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        outputContext.putImageData(imageData, -minX, -minY);

        let transparentPixels = 0;
        const finalPixels = outputContext.getImageData(0, 0, trimmedWidth, trimmedHeight).data;
        for (let index = 3; index < finalPixels.length; index += 4) {
          if (finalPixels[index] < 250) transparentPixels += 1;
        }

        const dataUrl = output.toDataURL("image/png");
        URL.revokeObjectURL(url);
        resolve({
          dataUrl,
          width: trimmedWidth,
          height: trimmedHeight,
          mime: "image/png",
          bytes: Math.round(((dataUrl.length - "data:image/png;base64,".length) * 3) / 4),
          removedBackground,
          transparent: transparentPixels > 0,
        });
      } catch {
        URL.revokeObjectURL(url);
        resolve(null);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    image.src = url;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("The file could not be read."));
    reader.readAsDataURL(file);
  });
}

/**
 * Definitive transparency check for raster files: render the uploaded image to a
 * canvas and sample the alpha channel. Parsing headers misses palette PNGs that
 * use a tRNS chunk, so rendering is the reliable test.
 */
function detectAlphaByRendering(
  file: File,
): Promise<{ transparent: boolean; reason: string } | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const size = 96;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) {
          URL.revokeObjectURL(url);
          resolve(null);
          return;
        }
        context.clearRect(0, 0, size, size);
        context.drawImage(image, 0, 0, size, size);
        const pixels = context.getImageData(0, 0, size, size).data;
        let transparentPixels = 0;
        for (let index = 3; index < pixels.length; index += 4) {
          if (pixels[index] < 250) transparentPixels += 1;
        }
        URL.revokeObjectURL(url);
        const transparent = transparentPixels > 12;
        resolve({
          transparent,
          reason: transparent
            ? `${describeMime(file.type)} checked pixel by pixel: the background is transparent, so the mark sits cleanly on any surface.`
            : `${describeMime(file.type)} checked pixel by pixel: the background is fully opaque. It will show a visible block behind the logo on navy and photography — export it with transparency.`,
        });
      } catch {
        URL.revokeObjectURL(url);
        resolve(null);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    image.src = url;
  });
}

function readDimensions(
  file: File,
): Promise<{ width: number | null; height: number | null }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: image.naturalWidth || null, height: image.naturalHeight || null });
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ width: null, height: null });
    };
    image.src = url;
  });
}

/**
 * Server-side guard for uploaded SVG. Files are displayed through an <img>
 * element, so scripts do not execute, but malformed or hostile markup is still
 * rejected rather than stored.
 */
export function sanitizeSvg(source: string): string | null {
  const lowered = source.toLowerCase();
  const blocked = ["<script", "javascript:", "onload=", "onerror=", "onclick=", "foreignobject", "data:text/html"];
  if (blocked.some((token) => lowered.includes(token))) return null;
  return source;
}

export function validateBranding(value: unknown): string | null {
  if (typeof value !== "object" || value === null) return "Branding settings must be an object.";
  const record = value as Record<string, unknown>;

  for (const key of Object.keys(defaultBranding)) {
    if (!(key in record)) return `Branding is missing the ${key} field.`;
  }

  const dataUrl = record.logoDataUrl;
  if (typeof dataUrl !== "string") return "Logo data must be text.";
  if (dataUrl.length > 0) {
    const match = /^data:(image\/svg\+xml|image\/png|image\/webp);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
    if (!match) return "The logo must be an SVG, PNG or WebP data URL.";
    if (match[2].length > MAX_LOGO_BYTES * 1.4) return "The encoded logo is too large.";
    if (match[1] === "image/svg+xml") {
      try {
        const decoded = Buffer.from(match[2], "base64").toString("utf8");
        if (!sanitizeSvg(decoded)) return "This SVG contains active or external content and cannot be used.";
      } catch {
        return "The SVG could not be decoded.";
      }
    }
    if (record.logoMime !== match[1]) return "The logo file type does not match its data.";
  }

  for (const key of ["headerSize", "footerSize", "heroSize"] as const) {
    const value = Number(record[key]);
    const limit = SIZE_LIMITS[key === "headerSize" ? "header" : key === "footerSize" ? "footer" : "hero"];
    if (!Number.isFinite(value) || value < limit.min || value > limit.max) {
      return `${limit.label} must be between ${limit.min}px and ${limit.max}px.`;
    }
  }

  return null;
}
