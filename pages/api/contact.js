import { Resend } from "resend";
import { sendContactMessage } from "../../lib/contact.mjs";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "method_not_allowed" });
  }

  const sendEmail = process.env.RESEND_API_KEY
    ? (payload) => {
      const resend = new Resend(process.env.RESEND_API_KEY);
      return resend.emails.send(payload);
    }
    : undefined;

  const result = await sendContactMessage({ body: req.body, sendEmail });
  return res.status(result.status).json(result.body);
}
