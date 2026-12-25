import type { CoatingEnquiry, CoatingEnquiryResult } from "./coating-helper";

/**
 * The inbox coating enquiries are delivered to. Fixed in server code and never taken from the
 * browser, so a visitor cannot redirect someone else's enquiry.
 */
export const ENQUIRY_EMAIL = "doug.chemtech@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendToEnquiryInbox(options: {
  subject: string;
  text: string;
  replyTo: string;
  idempotencyKey: string;
}): Promise<boolean> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) return false;

  try {
    const { sendLovableEmail } = await import("@lovable.dev/email-js");
    const response = await sendLovableEmail(
      {
        to: ENQUIRY_EMAIL,
        subject: options.subject,
        text: options.text,
        html: `<pre style="white-space:pre-wrap;font-family:Arial,sans-serif;font-size:14px">${escapeHtml(options.text)}</pre>`,
        reply_to: options.replyTo,
        purpose: "transactional",
        idempotency_key: options.idempotencyKey,
      },
      { apiKey, idempotencyKey: options.idempotencyKey },
    );
    return response.success === true;
  } catch (error) {
    console.error(
      "Coating enquiry could not be mailed to the shop inbox",
      error instanceof Error ? error.message : error,
    );
    return false;
  }
}

export async function submitCoatingEnquiry(data: CoatingEnquiry): Promise<CoatingEnquiryResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("coating_enquiries").insert({
    id,
    name: data.name,
    email: data.email,
    phone: data.phone,
    vehicle: data.vehicle,
    message: data.message,
    conversation: data.conversation,
    trap: data.trap,
  });
  if (error) {
    console.error("Coating enquiry could not be stored", error.code);
    return { ok: false, notified: false };
  }
  if (data.trap) return { ok: true, notified: false };

  const conversation = data.conversation
    .map((message) => `${message.role === "user" ? "Visitor" : "AI helper"}: ${message.content}`)
    .join("\n\n");
  const subject = "New coating enquiry · The Detail Shop";
  const text = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nVehicle: ${data.vehicle}\n\nEnquiry:\n${data.message}\n\nVisitor-approved conversation:\n${conversation || "No chat shared"}\n\nThis is an enquiry, not a confirmed booking. Saved in Lovable Cloud: coating_enquiries.`;

  let notified = await sendToEnquiryInbox({
    subject,
    text,
    replyTo: data.email,
    idempotencyKey: `coating-enquiry-${id}`,
  });

  // Without a verified sender domain Lovable refuses a send to an outside address, so the
  // enquiry still reaches the owner through Lovable's own notification channel.
  if (!notified) {
    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      { subject, text, replyTo: data.email },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `coating-enquiry-owner-${id}`,
      },
    );
    notified = result.sent;
  }

  if (notified) {
    const { error: updateError } = await supabaseAdmin
      .from("coating_enquiries")
      .update({ notification_sent: true })
      .eq("id", id);
    if (updateError) console.error("Could not record enquiry notification status", updateError.code);
  }

  return { ok: true, notified };
}
