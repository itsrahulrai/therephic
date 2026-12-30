import nodemailer, { type TransportOptions } from "nodemailer";

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = process.env.SMTP_SECURE === "true";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!user || !pass) {
    throw new Error("SMTP credentials not configured");
  }

  const config = {
    host: host || "smtp.gmail.com",
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000,
    ...(!secure ? { tls: { rejectUnauthorized: false } } : {}),
  } as TransportOptions;

  return nodemailer.createTransport(config);
}

interface BookingEmailData {
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  date: string;
  time: string;
  notes?: string;
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function buildEmailHtml(data: BookingEmailData): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 0;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 20px auto; background: #fff; border-radius: 12px; overflow: hidden;">
    <tr>
      <td style="background: #0D5E46; padding: 30px; text-align: center;">
        <h1 style="color: #fff; margin: 0; font-size: 24px; letter-spacing: 1px;">THEREPHIC</h1>
        <p style="color: #a3d4c2; margin: 5px 0 0; font-style: italic;">Healing Lives, Restoring Faith</p>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px;">
        <h2 style="color: #333; margin: 0 0 20px; font-size: 20px;">New Appointment Booking</h2>
        <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
          <tr><td style="font-weight: bold; color: #555; width: 120px;">Patient Name</td><td style="color: #333;">${data.patientName}</td></tr>
          <tr><td style="font-weight: bold; color: #555;">Email</td><td style="color: #333;">${data.patientEmail}</td></tr>
          <tr><td style="font-weight: bold; color: #555;">Phone</td><td style="color: #333;">${data.patientPhone}</td></tr>
          <tr><td style="font-weight: bold; color: #555;">Date</td><td style="color: #333;">${formatDate(data.date)}</td></tr>
          <tr><td style="font-weight: bold; color: #555;">Time</td><td style="color: #333;">${data.time}</td></tr>
          ${data.notes ? `<tr><td style="font-weight: bold; color: #555;">Notes</td><td style="color: #333;">${data.notes}</td></tr>` : ""}
        </table>
        <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #999;">
          This email was sent from the THEREPHIC website booking form.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendBookingEmail(data: BookingEmailData): Promise<void> {
  const transporter = createTransporter();

  const mailOptions = {
    from: process.env.SMTP_FROM || process.env.SMTP_USER || "info@therephic.com",
    to: "info@therephic.com",
    subject: `New Booking: ${data.patientName} - ${data.date} at ${data.time}`,
    html: buildEmailHtml(data),
  };

  await transporter.sendMail(mailOptions);
}