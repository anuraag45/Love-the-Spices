import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { db } from "./db";

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "[FATAL SECURITY ERROR] JWT_SECRET environment variable is missing in production environment. Halting execution."
      );
    }
    console.warn(
      "[DEV WARNING] JWT_SECRET environment variable is missing. Using development-only secret."
    );
    return "dev-only-local-secret-key-replace-in-production-1985";
  }
  return secret;
}

const TOKEN_NAME = "ramniklal_session";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: string;
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(user: SessionUser): string {
  const secret = getJwtSecret();
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
    secret,
    { expiresIn: "30d" }
  );
}

export function verifyToken(token: string): SessionUser | null {
  try {
    const secret = getJwtSecret();
    return jwt.verify(token, secret) as SessionUser;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(TOKEN_NAME)?.value;

    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload || !payload.id) return null;

    // Verify user still exists in database and is active
    const user = await db.user.findUnique({
      where: { id: payload.id },
      select: { id: true, name: true, email: true, phone: true, role: true },
    });

    return user;
  } catch (error) {
    console.error("Error in getCurrentUser:", error);
    return null;
  }
}

export const AUTH_COOKIE_NAME = TOKEN_NAME;
