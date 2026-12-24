import { z } from "zod";

export interface CoatingChatMessage {
  role: "user" | "assistant";
  content: string;
}
export const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(4000),
});
export const conversationSchema = z
  .array(chatMessageSchema)
  .max(40)
  .refine(
    (messages) => messages.reduce((length, message) => length + message.content.length, 0) <= 24000,
    "This conversation is full. Send your enquiry or start a new chat.",
  );
export const chatRequestSchema = z
  .object({ messages: conversationSchema.min(1) })
  .refine(({ messages }) => messages.at(-1)?.role === "user", "Ask a question to continue.");
export const enquirySchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40),
  vehicle: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(3000),
  conversation: conversationSchema,
  consent: z.literal(true),
  trap: z.string().max(200),
});
export type CoatingEnquiry = z.infer<typeof enquirySchema>;
export interface CoatingEnquiryResult {
  ok: boolean;
  notified: boolean;
}
export const helperEventSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("delta"), text: z.string() }),
  z.object({ type: z.literal("done") }),
  z.object({ type: z.literal("error"), message: z.string(), discard: z.boolean() }),
]);
export type CoatingHelperEvent = z.infer<typeof helperEventSchema>;
