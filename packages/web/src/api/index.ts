import { Hono } from 'hono';
import { cors } from "hono/cors";
import { db } from "./database";
import { contactMessages } from "./database/schema";
import { sendContactEmail } from "./services/email";

const app = new Hono()
  .basePath('api')
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true, exposeHeaders: ["set-auth-token"] }))
  .get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }, 200))
  .get('/health', (c) => c.json({ status: 'ok' }, 200))
  .post('/contact', async (c) => {
    const body = await c.req.json().catch(() => null) as
      | { name?: string; email?: string; message?: string }
      | null;

    const name = body?.name?.trim();
    const email = body?.email?.trim();
    const message = body?.message?.trim();

    if (!name || !email || !message) {
      return c.json({ success: false, error: "Please fill in all fields." }, 400);
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      return c.json({ success: false, error: "Please enter a valid email address." }, 400);
    }

    // Persist the submission.
    try {
      await db.insert(contactMessages).values({ name, email, message });
    } catch (err) {
      console.error("Failed to store contact message", err);
    }

    // Send the notification email via Gmail.
    try {
      await sendContactEmail({ name, email, message });
    } catch (err) {
      console.error("Failed to send contact email", err);
      return c.json(
        { success: false, error: "Your message was saved but we couldn't email it right now. We'll still get back to you." },
        500,
      );
    }

    return c.json({ success: true }, 200);
  });

export type AppType = typeof app;
export default app;
