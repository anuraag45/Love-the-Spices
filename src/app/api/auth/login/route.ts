import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { comparePassword, signToken, AUTH_COOKIE_NAME } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seedData";
import { LoginInputSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { verifySameOrigin, csrfErrorResponse, rateLimitErrorResponse } from "@/lib/security";

export async function POST(req: Request) {
  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    const clientIp = await getClientIp();
    const rateLimit = await checkRateLimit("login", clientIp, {
      limit: 5,
      windowSeconds: 900, // 5 attempts per 15 minutes per IP
    });

    if (!rateLimit.success) {
      return rateLimitErrorResponse(rateLimit.reset);
    }

    await ensureDatabaseSeeded();
    const rawBody = await req.json().catch(() => null);

    const parseResult = LoginInputSchema.safeParse(rawBody);
    if (!parseResult.success) {
      const errorMsg = parseResult.error.issues[0]?.message || "Invalid email or password";
      return NextResponse.json({ error: errorMsg }, { status: 400 });
    }

    const { email, password } = parseResult.data;

    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isValid = await comparePassword(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    };

    const token = signToken(sessionUser);

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: sessionUser,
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
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred during login." },
      { status: 500 }
    );
  }
}
