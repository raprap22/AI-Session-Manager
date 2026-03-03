import { streamChat } from "@/infrastructure/gemini/GeminiClient";
import * as Sentry from "@sentry/nextjs";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    await new Promise((res) => setTimeout(res, 1500));

    if (Math.random() < 0.2) {
      throw new Error("Simulated AI Failure");
    }

    const stream = await streamChat(message);

    return new Response(stream as any);
  } catch (error) {
    Sentry.captureException(error);
    return new Response(`AI Error: ${error}`, { status: 500 });
  }
}