import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDb, ObjectId } from "./mongodb.server";

const QuoteSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  projectType: z.string(),
  area: z.string().optional(),
  rooms: z.string().optional(),
  location: z.string().optional(),
  mode: z.string().optional(),
  timeline: z.string().optional(),
  hasDrawings: z.boolean().optional(),
  wantsSolar: z.boolean().optional(),
  message: z.string().optional(),
  budget: z.string().optional(),
  source: z.string().optional(),
});

function toPlain(doc: any) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: String(_id), ...rest, createdAt: doc.createdAt?.toISOString?.() ?? "" };
}

export const submitQuote = createServerFn({ method: "POST" })
  .validator((d: unknown) => QuoteSchema.parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    const result = await db.collection("contacts").insertOne({
      ...data,
      status: "new",
      createdAt: new Date(),
    });
    return { id: String(result.insertedId), ok: true };
  });

export const getContacts = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ adminPassword: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.adminPassword !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const contacts = await db.collection("contacts").find({}).sort({ createdAt: -1 }).toArray();
    return contacts.map(toPlain);
  });

export const updateContactStatus = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string(), status: z.string(), adminPassword: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.adminPassword !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("contacts").updateOne({ _id: new ObjectId(data.id) }, { $set: { status: data.status } });
    return { ok: true };
  });
