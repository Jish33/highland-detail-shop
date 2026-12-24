import { forwardRef, useRef, useState, type HTMLAttributes } from "react";
import { Link, useHydrated } from "@tanstack/react-router";
import { ArrowUp, Check, LoaderCircle } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Photo } from "./Photo";
import { cn } from "@/lib/utils";
import {
  enquirySchema,
  type CoatingChatMessage,
  type CoatingEnquiry,
  type CoatingEnquiryResult,
  type CoatingHelperEvent,
} from "@/lib/coating-helper";

export interface CoatingHelperProps extends HTMLAttributes<HTMLElement> {
  /** Stream an answer using the consumer's server-side AI connection. */
  onAsk: (
    messages: CoatingChatMessage[],
    onEvent: (event: CoatingHelperEvent) => void,
  ) => Promise<void>;
  /** Store the visitor-approved enquiry and notify the shop. */
  onEnquire: (enquiry: CoatingEnquiry) => Promise<CoatingEnquiryResult>;
}

const SUGGESTIONS = [
  "Which coating options do you offer?",
  "When can I wash my car?",
  "Does coating remove scratches?",
];

/** A service-focused AI conversation and explicit, visitor-approved enquiry handoff. */
export const CoatingHelper = forwardRef<HTMLElement, CoatingHelperProps>(function CoatingHelper(
  { className, onAsk, onEnquire, ...props },
  ref,
) {
  const hydrated = useHydrated();
  const [messages, setMessages] = useState<CoatingChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [partial, setPartial] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState<CoatingChatMessage[] | null>(null);
  const lock = useRef(false);
  const enquiryLock = useRef(false);
  const [sending, setSending] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");
  const [sent, setSent] = useState(false);
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    vehicle: "",
    message: "",
    trap: "",
  });
  const [consent, setConsent] = useState(false);
  const [shareChat, setShareChat] = useState(true);

  const ask = async (text: string, retryHistory?: CoatingChatMessage[]) => {
    if (lock.current || enquiryLock.current || !text.trim()) return;
    lock.current = true;
    const history: CoatingChatMessage[] = retryHistory ?? [
      ...messages,
      ...(partial
        ? [{ role: "assistant" as const, content: `${partial}\n[Incomplete answer]` }]
        : []),
      { role: "user", content: text.trim() },
    ];
    setMessages(history);
    setInput("");
    setPartial("");
    setError("");
    setRetry(null);
    setBusy(true);
    let answer = "";
    let finished = false;
    let failed = false;
    let allowRetry = true;
    try {
      await onAsk(history, (event) => {
        if (event.type === "delta") {
          answer += event.text;
          setPartial(answer);
        }
        if (event.type === "done") finished = true;
        if (event.type === "error") {
          failed = true;
          if (event.discard) {
            allowRetry = false;
            answer = "";
            setPartial("");
          }
          setError(event.message);
        }
      });
      if (finished && !failed && answer.trim()) {
        setMessages([...history, { role: "assistant", content: answer }]);
        setPartial("");
      } else {
        setRetry(allowRetry ? history : null);
        if (!failed) setError("The answer was not completed. You can send an enquiry below.");
      }
    } catch (failure) {
      setError(
        failure instanceof Error
          ? failure.message
          : "The helper is unavailable. Send an enquiry below.",
      );
      setRetry(history);
    } finally {
      setBusy(false);
      lock.current = false;
    }
  };

  const updateField = (key: keyof typeof fields, value: string) =>
    setFields((current) => ({ ...current, [key]: value }));

  return (
    <section
      ref={ref}
      className={cn("rounded-md border bg-card", className)}
      aria-labelledby="coating-helper-title"
      {...props}
    >
      <div className="grid gap-6 border-b p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="flex items-center gap-4">
          <div className="size-16 shrink-0">
            <Photo name="logo" alt="" className="object-contain" />
          </div>
          <div className="min-w-0">
            <p className="eyebrow">Ask before you book</p>
            <h2 id="coating-helper-title" className="mt-1 text-4xl">
              Your coating helper
            </h2>
          </div>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          AI answers from our service information. For a quote or personal advice, send the shop an
          enquiry.
        </p>
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="min-w-0 border-b p-6 sm:p-8 lg:border-r lg:border-b-0">
          <Conversation className="h-96" aria-label="Coating conversation">
            <ConversationContent className="gap-6 p-0 pb-6">
              <Message from="assistant">
                <MessageContent>
                  <p className="text-base">
                    Hi! I’m the shop’s AI coating helper. Ask about our 1, 3 and 5 year coatings,
                    paint preparation, or aftercare.
                  </p>
                </MessageContent>
              </Message>
              {messages.map((message, index) => (
                <Message key={index} from={message.role}>
                  <MessageContent
                    className={
                      message.role === "user"
                        ? "bg-primary text-primary-foreground group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                        : "text-base"
                    }
                  >
                    <span className="sr-only">
                      {message.role === "user" ? "You: " : "Coating helper: "}
                    </span>
                    {message.role === "assistant" ? (
                      <MessageResponse>{message.content}</MessageResponse>
                    ) : (
                      <p className="whitespace-pre-wrap break-words">{message.content}</p>
                    )}
                  </MessageContent>
                </Message>
              ))}
              {partial ? (
                <Message from="assistant">
                  <MessageContent>
                    <MessageResponse isAnimating={busy}>{partial}</MessageResponse>
                    {!busy && error ? (
                      <p className="text-sm text-muted-foreground">Incomplete answer</p>
                    ) : null}
                  </MessageContent>
                </Message>
              ) : null}
              {busy && !partial ? (
                <div role="status">
                  <Shimmer className="motion-reduce:animate-none">
                    Checking our service information…
                  </Shimmer>
                </div>
              ) : null}
            </ConversationContent>
            <ConversationScrollButton aria-label="Scroll to latest answer" />
          </Conversation>
          {!messages.length ? (
            <div className="mb-5 flex flex-wrap gap-2">
              {SUGGESTIONS.map((suggestion) => (
                <Button
                  key={suggestion}
                  type="button"
                  variant="outline"
                  className="h-auto whitespace-normal py-2 text-left"
                  disabled={!hydrated || busy || sending}
                  onClick={() => void ask(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          ) : null}
          {error ? (
            <div className="mb-4 rounded-md border border-destructive p-3">
              <p role="alert" className="text-sm">
                {error}
              </p>
              {retry ? (
                <Button
                  type="button"
                  variant="link"
                  className="h-auto px-0 pt-2"
                  disabled={busy || sending}
                  onClick={() => void ask(retry.at(-1)?.content ?? "", retry)}
                >
                  Try this question again
                </Button>
              ) : null}
            </div>
          ) : null}
          <PromptInput onSubmit={({ text }) => ask(text)}>
            <PromptInputTextarea
              aria-label="Ask a coating question"
              placeholder="Ask about coating or aftercare…"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={4000}
              disabled={!hydrated || busy || sending}
            />
            <PromptInputFooter className="justify-between">
              <span className="text-xs text-muted-foreground">
                Enter to send · Shift + Enter for a new line
              </span>
              <PromptInputSubmit
                status={busy ? "submitted" : "ready"}
                disabled={!hydrated || busy || sending || !input.trim()}
                aria-label={busy ? "Answer in progress" : "Send question"}
              >
                {busy ? (
                  <LoaderCircle className="animate-spin motion-reduce:animate-none" />
                ) : (
                  <ArrowUp />
                )}
              </PromptInputSubmit>
            </PromptInputFooter>
          </PromptInput>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <Link
              to="/ceramic-coating/aftercare-instructions"
              className="text-primary-glow underline underline-offset-4 focus-visible:ring-1 focus-visible:ring-ring"
            >
              Read our aftercare guide
            </Link>
            {messages.length ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                disabled={busy || sending}
                onClick={() => {
                  setMessages([]);
                  setPartial("");
                  setError("");
                  setRetry(null);
                  setInput("");
                }}
              >
                Start new chat
              </Button>
            ) : null}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Questions are sent to AI Gateway to generate answers. Avoid sensitive information. AI
            can make mistakes; the shop confirms quotes and appointments. Your chat stays here until
            you choose to share it.
          </p>
        </div>
        <div className="min-w-0 p-6 sm:p-8">
          <p className="eyebrow">Let’s talk about your vehicle</p>
          <h3 className="mt-2 text-3xl">Send an enquiry</h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Send your details and question to the shop. This requests a follow-up, not a confirmed
            appointment.
          </p>
          {sent ? (
            <div role="status" className="mt-8 rounded-md border border-primary p-6">
              <Check aria-hidden="true" className="mb-3 size-6 text-primary-glow" />
              <h4 className="text-2xl">Your enquiry is with the shop</h4>
              <p className="mt-3 text-muted-foreground">
                Your contact details and enquiry have been saved for the shop to review. For
                immediate help, call the number above.
              </p>
            </div>
          ) : (
            <form
              className="mt-6 space-y-4"
              onSubmit={async (event) => {
                event.preventDefault();
                if (enquiryLock.current || lock.current) return;
                const parsed = enquirySchema.safeParse({
                  ...fields,
                  consent,
                  conversation: shareChat ? messages : [],
                });
                if (!parsed.success) {
                  setEnquiryError(
                    "Please add your name, a valid email, your vehicle and your enquiry, and agree to share them with the shop.",
                  );
                  return;
                }
                enquiryLock.current = true;
                setSending(true);
                setEnquiryError("");
                try {
                  const result = await onEnquire(parsed.data);
                  if (!result.ok) {
                    setEnquiryError(
                      "Your enquiry could not be saved. Please try again or call the shop.",
                    );
                    return;
                  }
                  setSent(true);
                } catch {
                  setEnquiryError(
                    "Your enquiry could not be confirmed. Your details are still here; please try again or call the shop.",
                  );
                } finally {
                  setSending(false);
                  enquiryLock.current = false;
                }
              }}
            >
              <fieldset disabled={!hydrated || sending || busy} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="coating-name">Name</Label>
                    <Input
                      id="coating-name"
                      autoComplete="name"
                      required
                      maxLength={100}
                      value={fields.name}
                      onChange={(event) => updateField("name", event.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="coating-email">Email</Label>
                    <Input
                      id="coating-email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={fields.email}
                      onChange={(event) => updateField("email", event.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coating-phone">Phone (optional)</Label>
                  <Input
                    id="coating-phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={40}
                    value={fields.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coating-vehicle">Vehicle</Label>
                  <Input
                    id="coating-vehicle"
                    placeholder="Year, make and model"
                    required
                    maxLength={200}
                    value={fields.vehicle}
                    onChange={(event) => updateField("vehicle", event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coating-enquiry">Your enquiry</Label>
                  <Textarea
                    id="coating-enquiry"
                    placeholder="Tell us what you’re looking for…"
                    required
                    maxLength={3000}
                    rows={4}
                    value={fields.message}
                    onChange={(event) => updateField("message", event.target.value)}
                  />
                </div>
                <div hidden aria-hidden="true">
                  <label htmlFor="coating-website">Leave this blank</label>
                  <input
                    id="coating-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.trap}
                    onChange={(event) => updateField("trap", event.target.value)}
                  />
                </div>
                {messages.length ? (
                  <label className="flex items-start gap-3 text-sm">
                    <input
                      type="checkbox"
                      className="mt-1 accent-primary focus-visible:ring-1 focus-visible:ring-ring"
                      checked={shareChat}
                      onChange={(event) => setShareChat(event.target.checked)}
                    />
                    Include my coating conversation with this enquiry
                  </label>
                ) : null}
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 accent-primary focus-visible:ring-1 focus-visible:ring-ring"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                  />
                  I agree to share these details with the shop so they can contact me about my
                  enquiry.
                </label>
                {enquiryError ? (
                  <p role="alert" className="text-sm text-destructive">
                    {enquiryError}
                  </p>
                ) : null}
                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={!hydrated || sending || busy || !consent}
                >
                  {sending ? "Sending enquiry…" : "Send enquiry to the shop"}
                </Button>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
});
