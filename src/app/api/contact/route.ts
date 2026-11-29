interface ContactPayload {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  service?: unknown;
  date?: unknown;
  timeSlot?: unknown;
  message?: unknown;
  source?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Handles appointment & contact form submissions and sends email via Resend. */
export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "Email service is not configured on the server." },
      { status: 500 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = cleanString(body.name, 120);
  const phone = cleanString(body.phone, 60);
  const email = cleanString(body.email, 160);
  const service = cleanString(body.service, 160) || "General Consultation";
  const date = cleanString(body.date, 40) || "Not specified";
  const timeSlot = cleanString(body.timeSlot, 80) || "Not specified";
  const message = cleanString(body.message, 2000) || "No additional notes provided.";
  const source = cleanString(body.source, 80) || "Website Contact Form";

  if (!name || !phone) {
    return Response.json(
      { error: "Please provide your full name and phone number." },
      { status: 400 }
    );
  }

  if (email && !EMAIL_REGEX.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    "Fami Hair & Beauty Salon <bookings@famihairandbeautysalon.co.uk>";
  const toEmail =
    process.env.CONTACT_TO_EMAIL || "info@famihairandbeautysalon.co.uk";

  const subject = `New Appointment Request: ${service} — ${name}`;

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #1a237e; padding: 24px 28px; color: #ffffff;">
        <p style="margin: 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #f9a8d4; font-weight: 700;">
          Fami Hair &amp; Beauty Salon
        </p>
        <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">
          New Appointment &amp; Contact Enquiry
        </h1>
      </div>
      <div style="padding: 24px 28px; background-color: #ffffff;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; color: #64748b; width: 150px; font-weight: 600;">Client Name:</td>
            <td style="padding: 8px 0; color: #0f172a; font-weight: 700;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Phone / WhatsApp:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email Address:</td>
            <td style="padding: 8px 0; color: #0f172a;">${email ? escapeHtml(email) : "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Treatment:</td>
            <td style="padding: 8px 0; color: #d81b60; font-weight: 700;">${escapeHtml(service)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Preferred Date:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(date)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Preferred Time:</td>
            <td style="padding: 8px 0; color: #0f172a;">${escapeHtml(timeSlot)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Submitted From:</td>
            <td style="padding: 8px 0; color: #475569;">${escapeHtml(source)}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 14px 16px; background-color: #f8fafc; border-left: 4px solid #d81b60; border-radius: 6px;">
          <p style="margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.8px; color: #64748b; font-weight: 700;">
            Notes &amp; Requests
          </p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #0f172a; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
      <div style="padding: 14px 28px; background-color: #f1f5f9; font-size: 12px; color: #64748b;">
        Fami Hair &amp; Beauty Salon &bull; 79 Belgrave Rd, Ilford IG1 3AL, UK
      </div>
    </div>
  `;

  const text = [
    "New Appointment & Contact Enquiry — Fami Hair & Beauty Salon",
    `Client Name: ${name}`,
    `Phone / WhatsApp: ${phone}`,
    `Email Address: ${email || "Not provided"}`,
    `Treatment: ${service}`,
    `Preferred Date: ${date}`,
    `Preferred Time: ${timeSlot}`,
    `Submitted From: ${source}`,
    `Notes & Requests: ${message}`,
  ].join("\n");

  try {
    const resendPayload: Record<string, unknown> = {
      from: fromEmail,
      to: [toEmail],
      subject,
      html,
      text,
    };
    if (email) {
      resendPayload.reply_to = email;
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(resendPayload),
    });

    const data = (await res.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };

    if (!res.ok) {
      return Response.json(
        { error: data.message || "Failed to send enquiry email." },
        { status: 502 }
      );
    }

    return Response.json({ success: true, id: data.id });
  } catch {
    return Response.json(
      { error: "Unable to connect to the email service. Please call us directly." },
      { status: 502 }
    );
  }
}
