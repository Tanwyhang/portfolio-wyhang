import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { name, title, bio } = await request.json();

  if (!name || !title || !bio) {
    return NextResponse.json(
      { message: "Missing profile information" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPEN_ROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant that summarizes a user's profile.",
          },
          {
            role: "user",
            content: `Summarize this profile:\n\nName: ${name}\nTitle: ${title}\nBio: ${bio}`,
          },
        ],
      }),
    });

    const data = await response.json();
    const summary = data.choices[0].message.content;

    return NextResponse.json({ summary });
  } catch (error) {
    console.error("Error summarizing profile:", error);
    return NextResponse.json(
      { message: "Error summarizing profile" },
      { status: 500 }
    );
  }
}
