import { getDb, type Submission } from "@/lib/db";
import { EMAIL_RE, str } from "@/lib/auth";

/** Public: saves a contact form submission. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  // honeypot: real people never fill this hidden field
  if (str(body.website, 200)) return Response.json({ ok: true });

  const doc: Submission = {
    intent: str(body.intent, 40) || "Free preview",
    services: Array.isArray(body.services)
      ? body.services.filter((s): s is string => typeof s === "string").map((s) => s.slice(0, 60)).slice(0, 20)
      : [],
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    company: str(body.company, 200),
    message: str(body.message, 5000),
    createdAt: new Date(),
    ip: (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || undefined,
    userAgent: req.headers.get("user-agent")?.slice(0, 300) || undefined,
  };

  if (!doc.name || !doc.message || !EMAIL_RE.test(doc.email)) {
    return Response.json({ error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  try {
    const db = await getDb();
    await db.collection<Submission>("submissions").insertOne(doc);
  } catch (err) {
    console.error("contact: save failed", err);
    return Response.json({ error: "Could not send right now. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
