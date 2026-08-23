import { headers } from "next/headers";

interface RateLimitConfig {
  limit: number; // max requests
  windowSeconds: number; // window duration in seconds
}

interface MemoryBucket {
  tokens: number;
  lastReset: number;
}

const memoryStore = new Map<string, MemoryBucket>();

let warnedRedis = false;

export async function checkRateLimit(
  prefix: string,
  key: string,
  config: RateLimitConfig
): Promise<{ success: boolean; remaining: number; reset: number }> {
  const identifier = `${prefix}:${key}`;
  const now = Math.floor(Date.now() / 1000);

  // Check if Upstash Redis REST credentials exist in environment
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const redisKey = `ratelimit:${identifier}`;
      const response = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", redisKey],
          ["EXPIRE", redisKey, config.windowSeconds, "NX"],
        ]),
        cache: "no-store",
      });

      if (response.ok) {
        const data = await response.json();
        const currentCount = Number(data[0]?.result) || 1;
        const remaining = Math.max(0, config.limit - currentCount);
        return {
          success: currentCount <= config.limit,
          remaining,
          reset: now + config.windowSeconds,
        };
      }
    } catch (redisError) {
      console.warn("Upstash Redis rate limit failed, falling back to memory:", redisError);
    }
  } else if (!warnedRedis && process.env.NODE_ENV === "production") {
    console.warn(
      "[Security Warning] Using in-memory rate limiter in production. For distributed multi-instance deployment (e.g. Vercel), set UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN."
    );
    warnedRedis = true;
  }

  // In-Memory sliding-window limiter
  const entry = memoryStore.get(identifier);

  if (!entry || now - entry.lastReset > config.windowSeconds) {
    memoryStore.set(identifier, {
      tokens: config.limit - 1,
      lastReset: now,
    });
    return {
      success: true,
      remaining: config.limit - 1,
      reset: now + config.windowSeconds,
    };
  }

  if (entry.tokens > 0) {
    entry.tokens -= 1;
    return {
      success: true,
      remaining: entry.tokens,
      reset: entry.lastReset + config.windowSeconds,
    };
  }

  return {
    success: false,
    remaining: 0,
    reset: entry.lastReset + config.windowSeconds,
  };
}

export async function getClientIp(): Promise<string> {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  const realIp = headerList.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }
  return "127.0.0.1";
}
