// lib/prisma.ts

 
import bcrypt from "bcrypt";
import { PrismaClient } from "../../prisma/src/generated/prisma/client";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_NAME = process.env.ADMIN_NAME || "Administrator";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Ensure a default ADMIN user exists using env credentials
let ensureAdminPromise: Promise<void> | null = null;
async function ensureAdmin() {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    // Skip if not configured; avoids noisy logs in environments without admin
    return;
  }

  const existing = await prisma.user.findUnique({
    where: { email: ADMIN_EMAIL },
  });
  if (existing) {
    // Optionally update role to ADMIN if it drifted
    if (existing.role !== "ADMIN") {
      await prisma.user.update({
        where: { id: existing.id },
        data: { role: "ADMIN" },
      });
    }
    return;
  }

  const hashed = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await prisma.user.create({
    data: {
      email: ADMIN_EMAIL,
      password: hashed,
      name: ADMIN_NAME,
      role: "ADMIN",
    },
  });
}

if (!ensureAdminPromise) {
  ensureAdminPromise = ensureAdmin().catch(() => {
    // Intentionally swallow to avoid crashing the app on boot if DB not ready; can log if needed
  });
}
