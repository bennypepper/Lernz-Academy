import { Resend } from "resend";

// MVP Placeholder for Resend instance
const resend = new Resend(process.env.RESEND_API_KEY || "re_dummy_key");

export async function sendWelcomeEmail(email: string, name: string) {
  try {
    const data = await resend.emails.send({
      from: "Lernz Academy <onboarding@lernz.academy>",
      to: email,
      subject: "Selamat datang di Lernz Academy!",
      html: `<p>Hi ${name}, welcome to Lernz Academy.</p>`,
    });
    return data;
  } catch (error) {
    console.error("Email sending failed (MVP)", error);
    return null;
  }
}
