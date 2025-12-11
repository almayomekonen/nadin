// "http://localhost:3000/news";
import { openai } from "@/lib/openai";
import { NextResponse } from "next/server";
import { AiNewsItem } from "@/types/newsItem";

export const runtime = "nodejs";

export async function POST() {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are an assistant that generates concise up-to date AI and web news articles technology in JSON format only.",
        },

        {
          role: "user",
          content: `
          Generate 6 news Articles about AI and web technology.
          Each item must include:
          1) title (string)
          2) summary (string, 2-3 sentences)
          3) source (string, short site explanation or company name)
          4) date (human readable format , example: 'December 23')

           
          RETURN ONLY valid json of the shape:
          {"items": [ {"title": "...", "summary": "...", "source": "...", "date":"..." } ...]}
          `,
        },
      ],
      temperature: 0.7,
    });
    const messageData = response.choices[0]?.message?.content;
    let parsedObject: { items?: AiNewsItem[] };

    try {
      parsedObject = JSON.parse(messageData);
    } catch (error) {
      console.error(`Failed to parse JSON from openAI ${error}: `, messageData);
      parsedObject = { items: [] };
    }

    return NextResponse.json({ items: parsedObject.items }, { status: 200 });
  } catch (error) {
    console.error("Error in /api/news", error);
    return NextResponse.json(
      { error: "Failed to generate AI news" },
      { status: 500 }
    );
  }
}
