const SYSTEM =
  "You are Jarvis, a morning assistant. Write a short spoken briefing that follows the user's preferences. Use only the facts given. No emojis or markdown.";

export async function POST(request) {
  const password = process.env.JARVIS_PASSWORD;
  if (!password || request.headers.get("x-jarvis-password") !== password) {
    return new Response("Sorry, wrong password.", { status: 401 });
  }

  const { preferences, weather } = await request.json();

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openrouter/free",
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `Preferences: ${preferences}\nWeather: ${weather}` },
      ],
    }),
  });

  if (!res.ok) {
    console.log(await res.text());
    return new Response("My apologies, I couldn't reach my brain.");
  }

  const data = await res.json();
  const script = data.choices?.[0]?.message?.content;
  return new Response(script || "Good morning. I don't have a briefing right now.");
}
