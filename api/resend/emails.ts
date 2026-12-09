// Vercel Serverless Function: Server-side Resend proxy
// Reads process.env.RESEND_API_KEY securely without exposing it in frontend bundles.

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.status(503).json({ error: "Email service is not configured on the server." });
    return;
  }

  try {
    const { to, subject, html, from, reply_to } = req.body || {};
    if (!to || !subject || !html) {
      res.status(400).json({ error: "Missing required email fields: to, subject, html." });
      return;
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: from || "Rashtra Bharosa Group <noreply@rashtrabharosagroup.com>",
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        reply_to: reply_to || "info@rashtrabharosagroup.com",
      }),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || "Internal server error" });
  }
}
