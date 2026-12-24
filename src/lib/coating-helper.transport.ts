import {
  helperEventSchema,
  type CoatingChatMessage,
  type CoatingHelperEvent,
} from "./coating-helper";

export async function askCoatingHelper(
  messages: CoatingChatMessage[],
  onEvent: (event: CoatingHelperEvent) => void,
): Promise<void> {
  const response = await fetch("/api/coating-helper", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Coating-Helper": "1" },
    body: JSON.stringify({ messages }),
  });
  if (!response.ok || !response.body)
    throw new Error("The helper is unavailable. Send an enquiry below or try again later.");
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let terminal = false;
  const consume = (frame: string) => {
    const data = frame
      .split("\n")
      .filter((line) => line.startsWith("data: "))
      .map((line) => line.slice(6))
      .join("\n");
    if (!data) return;
    const event = helperEventSchema.parse(JSON.parse(data));
    if (event.type === "done" || event.type === "error") terminal = true;
    onEvent(event);
  };
  try {
    while (true) {
      const chunk = await reader.read();
      buffer += decoder.decode(chunk.value, { stream: !chunk.done });
      let end: number;
      while ((end = buffer.indexOf("\n\n")) !== -1) {
        consume(buffer.slice(0, end));
        buffer = buffer.slice(end + 2);
      }
      if (chunk.done) break;
    }
    if (buffer.trim()) consume(buffer);
    if (!terminal)
      throw new Error(
        "The connection ended before the answer finished. Send an enquiry below or try again later.",
      );
  } finally {
    reader.releaseLock();
  }
}
