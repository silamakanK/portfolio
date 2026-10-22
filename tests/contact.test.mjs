import test from "node:test";
import assert from "node:assert/strict";
import { sendContactMessage } from "../lib/contact.mjs";

const validSubmission = {
  name: "Silby Example",
  email: "candidate@example.com",
  message: "Bonjour,\nJe vous contacte au sujet d’un poste Full Stack.",
};

test("returns success only after the service returns an email id", async () => {
  let sentEmail;
  const result = await sendContactMessage({
    body: validSubmission,
    sendEmail: async (payload) => {
      sentEmail = payload;
      return { data: { id: "simulated-message-id" }, error: null };
    },
  });

  assert.deepEqual(result, { status: 200, body: { success: true } });
  assert.equal(sentEmail.to, "silamakankamissoko@gmail.com");
});

test("escapes all user input inserted into email HTML", async () => {
  let sentEmail;
  await sendContactMessage({
    body: {
      name: "<img src=x onerror=alert(1)>",
      email: "candidate@example.com",
      message: "<script>alert('x')</script>",
    },
    sendEmail: async (payload) => {
      sentEmail = payload;
      return { data: { id: "simulated-message-id" }, error: null };
    },
  });

  assert.match(sentEmail.html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.match(sentEmail.html, /&lt;script&gt;alert\(&#39;x&#39;\)&lt;\/script&gt;/);
  assert.doesNotMatch(sentEmail.html, /<script>|<img/);
});

test("rejects invalid fields without calling the email service", async () => {
  let serviceCalled = false;
  const result = await sendContactMessage({
    body: { ...validSubmission, email: "not-an-email", name: "Bad\r\nSubject" },
    sendEmail: async () => {
      serviceCalled = true;
      return { data: { id: "should-not-send" } };
    },
  });

  assert.deepEqual(result, { status: 400, body: { success: false, error: "invalid_input" } });
  assert.equal(serviceCalled, false);
});

test("returns an error when Resend reports an error", async () => {
  const result = await sendContactMessage({
    body: validSubmission,
    sendEmail: async () => ({ data: null, error: { message: "simulated failure" } }),
  });

  assert.deepEqual(result, { status: 502, body: { success: false, error: "email_service_error" } });
});

test("treats a response without an email id as a service failure", async () => {
  const result = await sendContactMessage({
    body: validSubmission,
    sendEmail: async () => ({ data: null, error: null }),
  });

  assert.deepEqual(result, { status: 502, body: { success: false, error: "email_service_error" } });
});

test("reports missing server configuration without exposing its value", async () => {
  const result = await sendContactMessage({ body: validSubmission });

  assert.deepEqual(result, { status: 503, body: { success: false, error: "email_service_unavailable" } });
});
