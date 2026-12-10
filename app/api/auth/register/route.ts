import { getDb, type AdminUser } from "@/lib/db";
import { EMAIL_RE, hashPassword, str } from "@/lib/auth";

/**
 * Creates an admin account. Only works while REGISTER_ENABLED=true in the environment.
 * After creating your account, set REGISTER_ENABLED=false and restart the server.
 */
export async function POST(req: Request) {
  if (process.env.REGISTER_ENABLED !== "true") {
    return Response.json({ error: "Registration is closed" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (!name || !EMAIL_RE.test(email)) return Response.json({ error: "Name and a valid email are required" }, { status: 400 });
  if (password.length < 8 || password.length > 200) {
    return Response.json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  const db = await getDb();
  const admins = db.collection<AdminUser>("admins");
  await admins.createIndex({ email: 1 }, { unique: true });

  try {
    await admins.insertOne({ name, email, passwordHash: await hashPassword(password), createdAt: new Date() });
  } catch (err) {
    if ((err as { code?: number }).code === 11000) {
      return Response.json({ error: "An account with this email already exists" }, { status: 409 });
    }
    throw err;
  }
  return Response.json({ ok: true, email }, { status: 201 });
}
