import { NextResponse } from "next/server";
import { sendBookingEmail } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { patientName, patientEmail, patientPhone, date, time, notes } = body;

    if (!patientName || !patientEmail || !patientPhone || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!patientEmail.includes("@")) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    await sendBookingEmail({
      patientName,
      patientEmail,
      patientPhone,
      date,
      time,
      notes,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Booking email failed:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to send booking email. Please try again.", detail: message },
      { status: 500 }
    );
  }
}