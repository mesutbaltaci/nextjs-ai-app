import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";
export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const result = streamText({ model: openai("gpt-4.1-nano"), prompt });

    result.usage.then((usage) => {
      console.log({
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        totalTokens: usage.totalTokens,
      });
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Error generating text", error);
    return new Response("Failed to generated text ", { status: 500 });
  }
}
