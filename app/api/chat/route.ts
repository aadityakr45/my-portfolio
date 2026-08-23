import { createGoogleGenerativeAI } from "@ai-sdk/google";
import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  validateUIMessages,
} from "ai";
import { CHAT_SYSTEM_PROMPT } from "@/lib/resume";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const geminiApiKey =
    process.env.GOOGLE_GENERATIVE_AI_API_KEY || process.env.GEMINI_API_KEY;

  if (!geminiApiKey) {
    return Response.json(
      {
        error:
          "Chat is not configured. Add GOOGLE_GENERATIVE_AI_API_KEY or GEMINI_API_KEY to .env.local.",
      },
      { status: 500 }
    );
  }

  const body = await req.json().catch(() => null);

  if (!body || typeof body !== "object" || !("messages" in body)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  let messages;

  try {
    messages = await validateUIMessages({ messages: body.messages });
  } catch {
    return Response.json({ error: "Invalid messages." }, { status: 400 });
  }

  // ponytail: hard cap so a scripted client can't grow context unbounded
  if (messages.length > 40) {
    return Response.json({ error: "Conversation too long." }, { status: 400 });
  }

  const google = createGoogleGenerativeAI({ apiKey: geminiApiKey });
  const result = streamText({
    instructions: CHAT_SYSTEM_PROMPT,
    maxOutputTokens: 1024,
    messages: await convertToModelMessages(messages),
    model: google("gemini-2.5-flash"),
    onError: ({ error }) => {
      console.error("[chat] stream failed", error);
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ sendReasoning: true, stream: result.stream }),
  });
}
