import { streamText } from "ai";
import { openrouter, SUMMARIZE_MODEL } from "@/lib/ai";
import { NextRequest } from "next/server";

export const runtime = "edge"; // use edge runtime for faster streaming

export async function POST(req: NextRequest) {
  // Get the article text sent from the browser extension
  const { text } = await req.json();

  // Send the text to the AI model and stream the response back
  // streamText returns the response word by word instead of waiting for the full response
  const result = streamText({
    model: openrouter(SUMMARIZE_MODEL),
    system: `You are a concise article summarizer. 
Given an article's text, write a clear and accurate summary in 3–5 sentences.
Focus on the key points and main argument. Do not add opinions. 
Respond only with the summary — no preamble, no labels.`,
    messages: [{ role: "user", content: text }],
    maxOutputTokens: 300,
  });

  // Stream the AI response back to the extension
  // The CORS header is required because the extension has a different origin than this server
  return result.toTextStreamResponse({
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  });
}

// Browser sends a preflight OPTIONS request before the actual POST
// We need to respond with CORS headers so the browser allows the request
export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}