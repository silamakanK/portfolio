const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i;
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]/;

export function validateContactPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;

  const { name, email, message } = body;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return null;
  }

  const normalized = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  };

  if (
    !normalized.name ||
    normalized.name.length > MAX_NAME_LENGTH ||
    CONTROL_CHARACTERS.test(normalized.name) ||
    !normalized.email ||
    normalized.email.length > MAX_EMAIL_LENGTH ||
    CONTROL_CHARACTERS.test(normalized.email) ||
    !EMAIL_PATTERN.test(normalized.email) ||
    !normalized.message ||
    normalized.message.length > MAX_MESSAGE_LENGTH
  ) {
    return null;
  }

  return normalized;
}

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

export function createContactEmail({ name, email, message }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, "<br/>");

  return {
    from: process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
    to: "silamakankamissoko@gmail.com",
    replyTo: email,
    subject: `Nouveau message de ${name} — Portfolio`,
    text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    html: `
      <p><strong>Nom :</strong> ${safeName}</p>
      <p><strong>Email :</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      <br/>
      <p>${safeMessage}</p>
    `,
  };
}

export async function sendContactMessage({ body, sendEmail }) {
  const input = validateContactPayload(body);
  if (!input) {
    return { status: 400, body: { success: false, error: "invalid_input" } };
  }

  if (typeof sendEmail !== "function") {
    return { status: 503, body: { success: false, error: "email_service_unavailable" } };
  }

  try {
    const result = await sendEmail(createContactEmail(input));
    if (result?.error || typeof result?.data?.id !== "string" || !result.data.id) {
      return { status: 502, body: { success: false, error: "email_service_error" } };
    }

    return { status: 200, body: { success: true } };
  } catch {
    return { status: 502, body: { success: false, error: "email_service_error" } };
  }
}
