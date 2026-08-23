import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function verifySameOrigin(): Promise<boolean> {
  const headerList = await headers();
  const origin = headerList.get("origin");
  const host = headerList.get("host");

  if (!origin) {
    // Some same-origin non-browser requests or older clients may omit origin
    const referer = headerList.get("referer");
    if (!referer) return true;
    try {
      const refererUrl = new URL(referer);
      return refererUrl.host === host;
    } catch {
      return false;
    }
  }

  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export function csrfErrorResponse() {
  return NextResponse.json(
    { error: "Cross-origin request rejected" },
    { status: 403 }
  );
}

export function rateLimitErrorResponse(resetTime: number) {
  const secondsLeft = Math.max(1, resetTime - Math.floor(Date.now() / 1000));
  return NextResponse.json(
    {
      error: `Too many attempts. Please try again in ${secondsLeft} seconds.`,
      retryAfter: secondsLeft,
    },
    {
      status: 429,
      headers: {
        "Retry-After": secondsLeft.toString(),
      },
    }
  );
}
