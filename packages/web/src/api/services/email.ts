import nodemailer from "nodemailer";

const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
// Where contact form notifications are delivered. Defaults to brand inbox.
const CONTACT_TO = process.env.CONTACT_TO || "pinak@nairahospitality.com";

function getTransport() {
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error("Gmail credentials are not configured (GMAIL_USER / GMAIL_APP_PASSWORD).");
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });
}

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail({ name, email, message }: ContactPayload) {
  const transport = getTransport();

  const safe = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const html = `
  <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:560px;margin:0 auto;background:#FBF6EE;border-radius:14px;overflow:hidden;border:1px solid #ece0cf">
    <div style="background:#D81E24;padding:22px 28px">
      <div style="color:#fff;font-size:13px;letter-spacing:2px;text-transform:uppercase;opacity:.85">Naira Food Works</div>
      <div style="color:#fff;font-size:22px;font-weight:700;margin-top:4px">New Contact Enquiry</div>
    </div>
    <div style="padding:26px 28px;color:#1A1410">
      <p style="margin:0 0 16px;color:#6B6157;font-size:14px">You have received a new message from the website contact form.</p>
      <table style="width:100%;border-collapse:collapse;font-size:15px">
        <tr><td style="padding:8px 0;color:#6B6157;width:90px">Name</td><td style="padding:8px 0;font-weight:600">${safe(name)}</td></tr>
        <tr><td style="padding:8px 0;color:#6B6157">Email</td><td style="padding:8px 0;font-weight:600"><a href="mailto:${safe(email)}" style="color:#D81E24;text-decoration:none">${safe(email)}</a></td></tr>
      </table>
      <div style="margin-top:14px;padding:16px 18px;background:#fff;border:1px solid #ece0cf;border-radius:10px;white-space:pre-wrap;line-height:1.6">${safe(message)}</div>
      <p style="margin:22px 0 0;color:#9a8f82;font-size:12px">Reply directly to this email to respond to ${safe(name)}.</p>
    </div>
  </div>`;

  await transport.sendMail({
    from: `"Naira Food Works Website" <${GMAIL_USER}>`,
    to: CONTACT_TO,
    replyTo: `${name} <${email}>`,
    subject: `New enquiry from ${name} — Naira Food Works`,
    text: `New contact enquiry\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html,
  });
}
