import { createOpenAI } from "@ai-sdk/openai";

export const openrouter = createOpenAI({
  baseURL: process.env.OPENROUTER_BASE_URL!,
  apiKey: process.env.OPENROUTER_API_KEY!,
});

// You can swap this model string to any model on OpenRouter
export const SUMMARIZE_MODEL = "anthropic/claude-3-haiku";