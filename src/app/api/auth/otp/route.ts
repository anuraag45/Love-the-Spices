import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { signToken, AUTH_COOKIE_NAME } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seedData";
import { OtpSendInputSchema, OtpVerifyInputSchema } from "@/lib/validations";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { verifySameOrigin, csrfErrorResponse, rateLimitErrorResponse } from "@/lib/security";

export async function POST(req: Request) {
  try {
    if (!(await verifySameOrigin())) {
      return csrfErrorResponse();
    }

    await ensureDatabaseSeeded();
    const rawBody = await req.json().catch(() => null);

    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    const clientIp = await getClientIp();
    const action = (rawBody as { action?: string }).action;
    const isProduction = process.env.NODE_ENV === "production";

    // In Production: Gate OTP feature if no external SMS gateway is configured
    const isSmsProviderConfigured = Boolean(
      process.env.TWILIO_AUTH_TOKEN ||
      process.env.GUPSHUP_API_KEY ||
      process.env.SMS_GATEWAY_API_KEY
    );

    if (isProduction && !isSmsProviderConfigured) {
      return NextResponse.json(
        {
          error:
            "Passwordless OTP login is currently not enabled in production. Please sign in using your Email and Password.",
        },
        { status: 503 }
      );
    }

    // Rate Limit: max 4 OTP requests per 10 minutes
    const rateLimit = await checkRateLimit("otp", clientIp, {
      limit: 4,
      windowSeconds: 600,
    });

    if (!rateLimit.success) {
      return rateLimitErrorResponse(rateLimit.reset);
    }

    // ACTION: SEND
    if (action === "send") {
      const parseResult = OtpSendInputSchema.safeParse(rawBody);
      if (!parseResult.success) {
        const errorMsg = parseResult.error.issues[0]?.message || "Invalid phone number";
        return NextResponse.json({ error: errorMsg }, { status: 400 });
      }

      const { phone } = parseResult.data;

      console.log(`[Auth / OTP] OTP requested for phone ${phone}.`);

      const responsePayload: { success: boolean; message: string; demoOtp?: string } = {
        success: true,
        message: `OTP sent successfully to ${phone}.`,
      };

      // Only include demoOtp in non-production environments
      if (!isProduction) {
        responsePayload.demoOtp = "858585";
      }

      return NextResponse.json(responsePayload);
    }

    // ACTION: VERIFY
    if (action === "verify") {
      const parseResult = OtpVerifyInputSchema.safeParse(rawBody);
      if (!parseResult.success) {
        const errorMsg = parseResult.error.issues[0]?.message || "Invalid verification input";
        return NextResponse.json({ error: errorMsg }, { status: 400 });
      }

      const { phone, otp } = parseResult.data;

      // Verification Logic
      if (!isProduction) {
        // Development only: allow 858585
        if (otp !== "858585") {
          return NextResponse.json({ error: "Invalid OTP code." }, { status: 400 });
        }
      } else {
        // Production: Validate against real SMS gateway verification service
        return NextResponse.json(
          { error: "SMS verification service not configured in production." },
          { status: 503 }
        );
      }

      // Find or create user
      let user = await db.user.findFirst({
        where: { phone },
      });

      if (!user) {
        const generatedEmail = `user_${phone.slice(-6)}@ramniklal.in`;
        user = await db.user.create({
          data: {
            name: `Gourmet Customer (${phone.slice(-4)})`,
            email: generatedEmail,
            phone,
            role: "customer",
          },
        });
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
        message: "OTP verified successfully",
        user: sessionUser,
      });

      response.cookies.set({
        name: AUTH_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: isProduction,
        sameSite: "lax",
        maxAge: 30 * 24 * 60 * 60,
        path: "/",
      });

      return response;
    }

    return NextResponse.json({ error: "Invalid action. Must be 'send' or 'verify'." }, { status: 400 });
  } catch (error) {
    console.error("OTP API error:", error);
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }
}
