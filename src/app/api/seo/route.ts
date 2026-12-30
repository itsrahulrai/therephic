import { NextResponse } from "next/server";
import { readSEOData, writeSEOData } from "@/lib/seo/store";
import { auth } from "@/lib/auth";

export async function GET() {
  const data = await readSEOData();
  return NextResponse.json(data);
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const success = await writeSEOData(body);
    if (!success) {
      return NextResponse.json({ error: "Failed to save" }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
