import type { CoatingEnquiry, CoatingEnquiryResult } from "./coating-helper";

export async function submitCoatingEnquiry(data: CoatingEnquiry): Promise<CoatingEnquiryResult> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { notifyOwner } = await import("@lovable.dev/email-js");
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
  const result = await notifyOwner(
    {
      subject: "New coating enquiry · The Detail Shop",
      text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\nVehicle: ${data.vehicle}\n\nEnquiry:\n${data.message}\n\nVisitor-approved conversation:\n${conversation || "No chat shared"}\n\nThis is an enquiry, not a confirmed booking. Saved in Lovable Cloud: coating_enquiries.`,
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `coating-enquiry-${id}` },
  );
  if (result.sent) {
    const { error: updateError } = await supabaseAdmin
      .from("coating_enquiries")
      .update({ notification_sent: true })
      .eq("id", id);
    if (updateError) console.error("Could not record owner notification status", updateError.code);
  }
  return { ok: true, notified: result.sent };
}
