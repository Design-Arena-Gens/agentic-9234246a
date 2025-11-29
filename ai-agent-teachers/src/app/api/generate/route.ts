import { NextResponse } from "next/server";
import OpenAI from "openai";
import {
  buildFallbackContent,
  buildPrompt,
  generationSchema,
  type GenerationRequest,
} from "@/lib/prompts";

const openai =
  process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim().length > 0
    ? new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      })
    : null;

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = generationSchema.parse({
      ...json,
      creativity:
        typeof json?.creativity === "string"
          ? Number.parseFloat(json.creativity)
          : json?.creativity,
      chapters:
        typeof json?.chapters === "string"
          ? Number.parseInt(json.chapters, 10)
          : json?.chapters,
    }) satisfies GenerationRequest;

    const prompt = buildPrompt(parsed);

    if (!openai) {
      const content = buildFallbackContent(parsed);
      return NextResponse.json({ content, mode: parsed.mode, source: "mock" });
    }

    const result = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: parsed.creativity,
      messages: [
        {
          role: "system",
          content:
            "You specialise in designing delightful classroom-ready resources for Indian primary school teachers. Always format the result using Markdown.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content =
      result.choices[0]?.message?.content ??
      buildFallbackContent(parsed) +
        "\n\n> Generated using the built-in creative template.";

    return NextResponse.json({ content, mode: parsed.mode, source: "openai" });
  } catch (error) {
    console.error("[generate] error", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to generate content right now.",
      },
      { status: 400 },
    );
  }
}
