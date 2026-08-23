import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { ensureDatabaseSeeded } from "@/lib/seedData";

export async function GET() {
  try {
    await ensureDatabaseSeeded();
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { user: null, authenticated: false },
        { status: 200 }
      );
    }

    return NextResponse.json({
      user,
      authenticated: true,
    });
  } catch (error) {
    console.error("Auth check error:", error);
    return NextResponse.json(
      { user: null, authenticated: false },
      { status: 200 }
    );
  }
}
