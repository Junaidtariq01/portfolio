import { NextResponse } from "next/server";
import { BrevoClient } from "@getbrevo/brevo";

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };

  return text.replace(/[&<>"']/g, (char) => map[char]);
}

export async function POST(request: Request) {
  try {
    // Initialize Brevo client when a request is made
    const apiKey = process.env.BREVO_API_KEY;
    const fromEmail = process.env.BREVO_FROM_EMAIL;
    const toEmail = process.env.BREVO_TO_EMAIL;

    if (!apiKey || !fromEmail || !toEmail) {
      console.error("Missing required Brevo environment variables");
      return NextResponse.json(
        { error: "Server email configuration is missing." },
        { status: 500 }
      );
    }

    const brevo = new BrevoClient({ apiKey });

    const body = await request.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Name, phone, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #333;
}
.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
.header {
  text-align: center;
  border-bottom: 2px solid #7c3aed;
  padding-bottom: 20px;
  margin-bottom: 20px;
}
.content {
  padding: 20px 0;
}
.field {
  margin-bottom: 15px;
}
.label {
  font-weight: bold;
  color: #7c3aed;
}
.value {
  margin-top: 5px;
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
}
.footer {
  text-align: center;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ddd;
  font-size: 12px;
  color: #999;
}
</style>
</head>
<body>
<div class="container">
  <div class="header">
    <h2 style="margin:0;color:#7c3aed;">
      New Contact
    </h2>
  </div>

  <div class="content">
    <div class="field">
      <div class="label">Name</div>
      <div class="value">${escapeHtml(name)}</div>
    </div>

    <div class="field">
      <div class="label">Phone Number</div>
      <div class="value">
        <a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a>
      </div>
    </div>

    <div class="field">
      <div class="label">Email</div>
      <div class="value">
        <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>
      </div>
    </div>

    <div class="field">
      <div class="label">Message</div>
      <div class="value">
        ${escapeHtml(message).replace(/\n/g, "<br>")}
      </div>
    </div>
  </div>

  <div class="footer">
    This email was sent from your portfolio contact form.
  </div>
</div>
</body>
</html>
`;

    // 1. Send the transactional email
    await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        email: fromEmail,
        name: "Portfolio Contact",
      },
      to: [
        {
          email: toEmail,
        },
      ],
      replyTo: {
        email: email,
        name: name,
      },
      subject: `New message from ${name} 📧`,
      textContent: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`,
      htmlContent: htmlContent,
    });

// 2. Automatically save/update the contact in your Brevo CRM list
    try {
      // Clean up phone number: remove spaces, dashes, etc., and ensure it has a '+' if provided
      const formattedPhone = phone ? phone.trim() : undefined;
      
      await brevo.contacts.createContact({
        email,
        attributes: {
          FIRSTNAME: name,
          // If you want to store it safely as text or a custom attribute:
          // (Alternatively, make sure the user inputs +<country_code><number> if you use SMS)
          WHATSAPP: formattedPhone, 
        },
        updateEnabled: true,
      });
    } catch (crmError) {
      console.error("Brevo CRM Sync Error:", crmError);
    }
    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully!",
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Brevo Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to send message.",
      },
      { status: 500 }
    );
  }
}