import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashPassword, signToken, AUTH_COOKIE_NAME } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seedData";
import { RegisterInputSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { verifySameOrigin, csrfErrorResponse, rateLimitErrorResponse } from "@/lib/security";

export async function POST(req: Request) {
  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    const clientIp = await getClientIp();
    const rateLimit = await checkRateLimit("register", clientIp, {
      limit: 6,
      windowSeconds: 3600, // 6 registrations per hour per IP
    });

    if (!rateLimit.success) {
      return rateLimitErrorResponse(rateLimit.reset);
    }

    await ensureDatabaseSeeded();
    const rawBody = await req.json().catch(() => null);

    const parseResult = RegisterInputSchema.safeParse(rawBody);
    if (!parseResult.success) {
      const errorMsg = parseResult.error.issues[0]?.message || "Invalid registration data";
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { name, email, password, phone } = parseResult.data;

    const existing = await db.user.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { error: "An account with this email address already exists" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);

    const user = await db.user.create({
      data: {
        name,
        email,
        passwordHash,
        phone: phone || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
      },
    });

    const token = signToken(user);

    const response = NextResponse.json({
      success: true,
      message: "Account created successfully",
      user,
    });

    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during registration." },
      { status: 500 }
    );
  }
}
