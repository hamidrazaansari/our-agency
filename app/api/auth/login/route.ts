import { getDb, type AdminUser } from "@/lib/db";
import { startSession, str, verifyPassword } from "@/lib/auth";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = str(body.email, 200).toLowerCase();
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
  if (!email || !password) return Response.json({ error: "Email and password are required" }, { status: 400 });

  const db = await getDb();
  const user = await db.collection<AdminUser>("admins").findOne({ email });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return Response.json({ error: "Wrong email or password" }, { status: 401 });
  }

  await startSession(user.email, user.name);
  return Response.json({ ok: true, name: user.name, email: user.email });
}
