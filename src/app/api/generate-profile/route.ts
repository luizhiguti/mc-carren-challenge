// src/app/api/generate-profile/route.ts

import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { url } = await req.json();
  if (!url) {
    return NextResponse.json({ error: "Missing 'url' field" }, { status: 400 });
  }

  const prompt = `Generate a JSON profile for the company website: ${url}
Return:
- company_name
- company_description
- service_lines: an array of objects { name, tier1_keywords (array), tier2_keywords (array) }
- tier1_keywords
- tier2_keywords`;

  try {
    const resp = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });
    const result = resp.choices[0]?.message?.content;
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "OpenAI request failed" },
      { status: 500 }
    );
  }
}
