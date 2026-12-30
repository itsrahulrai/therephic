import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";

const BLOB_FILE = "admin-password.json";

function hashPassword(password: string, salt: string): string {
  const hash = scryptSync(password, salt, 64);
  return `${salt}:${hash.toString("hex")}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, key] = stored.split(":");
  if (!salt || !key) return false;
  const hash = scryptSync(password, salt, 64);
  return timingSafeEqual(Buffer.from(key, "hex"), hash);
}

type StoredPassword = { hash: string };

export async function getPasswordHash(): Promise<string | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const { list } = await import("@vercel/blob");
    const { blobs } = await list({ prefix: BLOB_FILE });
    if (blobs.length > 0) {
      const res = await fetch(blobs[0].url);
      if (res.ok) {
        const data: StoredPassword = await res.json();
        return data.hash;
      }
    }
  } catch { /* fallback */ }
  return null;
}

export async function verifyAdminPassword(password: string): Promise<boolean> {
  const stored = await getPasswordHash();
  if (stored) return verifyPassword(password, stored);
  const envPassword = process.env.ADMIN_PASSWORD;
  return envPassword ? password === envPassword : false;
}

export async function setAdminPassword(newPassword: string): Promise<boolean> {
  const salt = randomBytes(16).toString("hex");
  const hash = hashPassword(newPassword, salt);
  const data: StoredPassword = { hash };

  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  const { put } = await import("@vercel/blob");
  await put(BLOB_FILE, JSON.stringify(data), {
    contentType: "application/json",
    access: "private",
    allowOverwrite: true,
  });
  return true;
}
