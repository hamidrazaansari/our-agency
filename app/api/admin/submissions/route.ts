import { ObjectId } from "mongodb";
import { getDb, type Submission } from "@/lib/db";
import { getSession } from "@/lib/auth";

/** Admin only: every contact form submission, newest first. */
export async function GET() {
  const session = await getSession();
  if (!session) return Response.json({ error: "Not signed in" }, { status: 401 });

  const db = await getDb();
  const rows = await db.collection<Submission>("submissions").find().sort({ createdAt: -1 }).limit(1000).toArray();
  return Response.json({
    admin: { name: session.name, email: session.email },
    submissions: rows.map(({ _id, ...r }) => ({ id: _id.toString(), ...r })),
  });
}

/** Admin only: delete one submission by id (?id=...). */
export async function DELETE(req: Request) {
  const session = await getSession();
  if (!session) return Response.json({ error: "Not signed in" }, { status: 401 });

  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!ObjectId.isValid(id)) return Response.json({ error: "Invalid id" }, { status: 400 });

  const db = await getDb();
  await db.collection("submissions").deleteOne({ _id: new ObjectId(id) });
  return Response.json({ ok: true });
}
