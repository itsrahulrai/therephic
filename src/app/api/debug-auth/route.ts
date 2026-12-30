import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  const envPassword = process.env.ADMIN_PASSWORD;
  const NEXTAUTH_SECRET = process.env.NEXTAUTH_SECRET ? "present" : "missing";
  const NEXTAUTH_URL = process.env.NEXTAUTH_URL || "not set";
  const AUTH_SECRET = process.env.AUTH_SECRET ? "present" : "missing";
  const AUTH_URL = process.env.AUTH_URL || "not set";

  return NextResponse.json({
    session: session ? "exists" : "null",
    hasAdminPassword: !!envPassword,
    adminPasswordLength: envPassword?.length ?? 0,
    NEXTAUTH_SECRET,
    NEXTAUTH_URL,
    AUTH_SECRET,
    AUTH_URL,
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  const envPassword = process.env.ADMIN_PASSWORD;
  const match = body.password === envPassword;
  return NextResponse.json({
    receivedPassword: body.password,
    expectedLength: envPassword?.length ?? 0,
    match,
  });
}
