// Chat assistant: takes the conversation from the widget, asks Groq and returns
// the reply. The key stays on the server (GROQ_API_KEY in .env.local, and in the
// Vercel project settings for the live site).
import { chatbot, chatLimits } from "@/data/chatbot";
import { systemPrompt } from "./prompt";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// THE MODEL NAMES LIVE HERE. To change the model without editing code, set
// GROQ_MODEL in .env.local and in the Vercel project settings.
// The fallback is used if Groq says the first model is gone.
const DEFAULT_MODEL = "openai/gpt-oss-120b";
const FALLBACK_MODEL = "openai/gpt-oss-20b";

// First the chosen model, then one different model to retry with.
function modelsToTry() {
  const chosen = process.env.GROQ_MODEL?.trim() || DEFAULT_MODEL;
  return [...new Set([chosen, FALLBACK_MODEL, DEFAULT_MODEL])].slice(0, 2);
}

// These models think before answering: keep that short and out of the reply.
// Each family takes different settings, and others reject them.
function thinkingSettings(model: string) {
  if (model.startsWith("openai/gpt-oss")) {
    return { reasoning_effort: "low", include_reasoning: false };
  }
  return model.startsWith("qwen/") ? { reasoning_effort: "none" } : {};
}

// Error codes Groq sends when a model cannot be used.
const MODEL_GONE = [
  "model_not_found",
  "model_decommissioned",
  "model_permission_blocked_org",
  "model_permission_blocked_project",
];

type ChatMessage = { role: "user" | "assistant"; content: string };

type GroqAnswer = {
  choices?: { message?: { content?: string | null } }[];
  error?: { code?: string };
};

async function askGroq(model: string, key: string, messages: ChatMessage[]) {
  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      ...thinkingSettings(model),
      max_completion_tokens: 700,
      temperature: 0.4,
    }),
    signal: AbortSignal.timeout(20_000),
  });
  const data: GroqAnswer = await response.json().catch(() => ({}));
  return { response, data };
}

const fail = (error: string, status: number) =>
  Response.json({ error }, { status });

// Slows down anyone sending many messages. The count lives in memory, so on
// Vercel it is per server copy: a basic guard, not a strict limit.
const PER_MINUTE = 10;
const recentByVisitor = new Map<string, number[]>();

function tooMany(visitor: string) {
  const now = Date.now();
  const recent = (recentByVisitor.get(visitor) ?? []).filter(
    (time) => now - time < 60_000,
  );
  if (recent.length >= PER_MINUTE) return true;
  // never let the list grow without end
  if (recentByVisitor.size > 1000) recentByVisitor.clear();
  recentByVisitor.set(visitor, [...recent, now]);
  return false;
}

// Returns the recent messages, or null if the request is not a valid chat.
// "system" messages from the browser are refused.
function readMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object" || !("messages" in body)) return null;
  if (!Array.isArray(body.messages)) return null;

  const messages: ChatMessage[] = [];
  for (const item of body.messages.slice(-chatLimits.history)) {
    const { role, content } = (item ?? {}) as Record<string, unknown>;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    const text = content.trim();
    if (role === "user" && text.length > chatLimits.userChars) return null;
    messages.push({ role, content: text.slice(0, chatLimits.replyChars) });
  }
  return messages.at(-1)?.role === "user" ? messages : null;
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const messages = readMessages(body);
  if (!messages) return fail("That message could not be read.", 400);

  const visitor =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(visitor)) {
    return fail("That is a lot of messages. Please wait a minute.", 429);
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    console.error("Chat: GROQ_API_KEY is not set.");
    return fail(chatbot.errorText, 503);
  }

  try {
    const [first, second] = modelsToTry();
    let { response, data } = await askGroq(first, key, messages);

    // one retry, only when the model itself is the problem
    if (!response.ok && MODEL_GONE.includes(data.error?.code ?? "")) {
      console.error(
        `Chat: model ${first} is not available (${data.error?.code}). Trying ${second}.`,
      );
      ({ response, data } = await askGroq(second, key, messages));
    }

    if (!response.ok) {
      console.error(
        `Chat: Groq answered with status ${response.status} (${data.error?.code ?? "no code"}).`,
      );
      return response.status === 429
        ? fail("I'm busy right now. Please try again in a minute.", 429)
        : fail(chatbot.errorText, 502);
    }

    const reply = data.choices?.[0]?.message?.content
      // the widget shows plain text, and the site uses no long dashes
      ?.replace(/\*\*/g, "")
      .replace(/\s*—\s*|\s+–\s+/g, ", ")
      .trim();

    if (!reply) {
      console.error("Chat: Groq sent an empty reply.");
      return fail(chatbot.errorText, 502);
    }
    return Response.json({ reply });
  } catch (error) {
    console.error(
      `Chat: request to Groq failed (${error instanceof Error ? error.name : "unknown"}).`,
    );
    return fail(chatbot.errorText, 502);
  }
}
