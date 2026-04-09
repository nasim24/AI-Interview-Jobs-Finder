import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

export const openai = apiKey ? new OpenAI({ apiKey }) : null;

export async function generateJson<T>(prompt: string): Promise<T | null> {
  if (!openai) {
    return null;
  }

  const response = await openai.chat.completions.create({
    model,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "You are a structured extraction assistant. Return valid JSON only."
      },
      {
        role: "user",
        content: prompt
      }
    ]
  });

  const text = response.choices[0]?.message?.content;
  if (!text) {
    return null;
  }

  return JSON.parse(text) as T;
}

export async function generateText(prompt: string): Promise<string | null> {
  if (!openai) {
    return null;
  }

  const response = await openai.chat.completions.create({
    model,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  });

  return response.choices[0]?.message?.content || null;
}
