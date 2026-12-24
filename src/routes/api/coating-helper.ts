import { createFileRoute } from "@tanstack/react-router";
import { chatRequestSchema } from "@/lib/coating-helper";

export const Route = createFileRoute("/api/coating-helper")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (
          !origin ||
          origin !== new URL(request.url).origin ||
          request.headers.get("x-coating-helper") !== "1"
        ) {
          return new Response("Please use the coating helper on the Contact page.", {
            status: 403,
          });
        }
        if (!request.headers.get("content-type")?.includes("application/json"))
          return new Response("Invalid request", { status: 400 });
        const body = await request.text();
        if (body.length > 60000)
          return new Response("Conversation too long. Start a new chat or send an enquiry.", {
            status: 413,
          });
        let input: unknown;
        try {
          input = JSON.parse(body);
        } catch {
          return new Response("Invalid request", { status: 400 });
        }
        const parsed = chatRequestSchema.safeParse(input);
        if (!parsed.success)
          return new Response(
            "Conversation too long or invalid. Start a new chat or send an enquiry.",
            { status: 400 },
          );
        const { answerCoatingQuestion } = await import("@/lib/coating-helper.server");
        const encoder = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            await answerCoatingQuestion(parsed.data.messages, (event) => {
              try {
                controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
              } catch {
                /* The visitor disconnected; drain the Gateway call without replaying. */
              }
            });
            try {
              controller.close();
            } catch {
              /* Already disconnected. */
            }
          },
        });
        return new Response(stream, {
          headers: {
            "Content-Type": "text/event-stream; charset=utf-8",
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
