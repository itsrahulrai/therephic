import type { SEOData } from "./types";
import { seoDefaults } from "@/lib/data/seo-defaults";

const BLOB_FILE = "seo-data.json";

export async function readSEOData(): Promise<SEOData> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const { list } = await import("@vercel/blob");
      const { blobs } = await list({ prefix: BLOB_FILE });
      if (blobs.length > 0) {
        const res = await fetch(blobs[0].url);
        if (res.ok) {
          const blobData = await res.json();
          return { ...seoDefaults, ...blobData };
        }
      }
    } catch { /* fallback to defaults */ }
  }
  return seoDefaults;
}

export async function writeSEOData(data: SEOData): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  try {
    const { put } = await import("@vercel/blob");
    await put(BLOB_FILE, JSON.stringify(data, null, 2), {
      contentType: "application/json",
      access: "public",
    });
    return true;
  } catch { return false; }
}
