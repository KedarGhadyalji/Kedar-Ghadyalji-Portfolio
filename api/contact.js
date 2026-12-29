/**
 * What: serverless function behind the contact form. It checks the message and
 * forwards it to Discord, so the webhook address never reaches the browser.
 * Data from: DISCORD_WEBHOOK_URL, set in Vercel (and in .env for local dev).
 * Used by: src/pages/Contact.jsx (POST /api/contact); vite.config.js runs the
 * same handler during `npm run dev`.
 */
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 3;
// Best effort only: each serverless instance keeps its own memory.
const recent = new Map();

const clean = (value, max) =>
  typeof value === "string" && value.trim().length <= max ? value.trim() : "";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(500).json({ error: "Contact form is not configured" });
  }

  let body;
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    body = null;
  }
  const name = clean(body?.name, 80);
  const email = clean(body?.email, 120);
  const message = clean(body?.message, 1000);
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Check your name, email and message" });
  }

  const ip = String(req.headers["x-forwarded-for"] || "local").split(",")[0];
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    return res.status(429).json({ error: "Too many messages" });
  }
  recent.set(ip, [...hits, now]);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        // Stops a message from pinging @everyone in the channel.
        allowed_mentions: { parse: [] },
        embeds: [
          {
            title: "New portfolio message",
            color: 0x5ce1e6,
            fields: [
              { name: "Name", value: name, inline: true },
              { name: "Email", value: email, inline: true },
              { name: "Message", value: message },
            ],
            timestamp: new Date(now).toISOString(),
          },
        ],
      }),
    });
    if (!response.ok) throw new Error("Discord rejected the message");
  } catch {
    return res.status(502).json({ error: "Message could not be delivered" });
  }
  return res.status(200).json({ ok: true });
}
