import { EmailTemplate } from "@/app/components/EmailTemplate";
import { Resend } from "resend";

const EMAIL_PATTERN = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown> | null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }
  if (!body || typeof body !== "object") {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that only bots fill in. Report success so they don't retry.
  if (clean(body.leaveBlank)) {
    return Response.json({ ok: true });
  }

  const firstName = clean(body.firstName).replace(/\s+/g, " ");
  const email = clean(body.email);
  const message = clean(body.message);

  if (
    !firstName ||
    firstName.length > 100 ||
    email.length > 254 ||
    !EMAIL_PATTERN.test(email) ||
    !message ||
    message.length > 5000
  ) {
    return Response.json(
      { error: "Please check your name, email, and message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !to) {
    console.error("Contact form: set RESEND_API_KEY and CONTACT_TO_EMAIL");
    return Response.json(
      { error: "The contact form is unavailable right now." },
      { status: 500 },
    );
  }

  try {
    // Created here, not at the top of the file, so builds work without a key.
    const { error } = await new Resend(apiKey).emails.send({
      from: `Portfolio Contact <${from}>`,
      to: [to],
      replyTo: email,
      subject: `New message from ${firstName}`,
      react: EmailTemplate({ firstName, email, message }),
    });
    if (error) throw error;
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form: sending failed", error);
    return Response.json(
      { error: "Your message could not be sent. Please try again later." },
      { status: 500 },
    );
  }
}
