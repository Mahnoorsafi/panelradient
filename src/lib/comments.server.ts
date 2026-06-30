import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDb, ObjectId } from "./mongodb.server";

const CommentSchema = z.object({
  postId: z.string(),
  name: z.string().min(1),
  email: z.string().email(),
  text: z.string().min(1),
});

function toPlain(doc: any) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: String(_id), ...rest, createdAt: doc.createdAt?.toISOString?.() ?? "" };
}

export const getComments = createServerFn({ method: "GET" }).handler(async () => {
  const db = await getDb();
  const comments = await db.collection("comments").find({}).sort({ createdAt: -1 }).toArray();
  return comments.map(toPlain);
});

export const getApprovedComments = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ postId: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    const comments = await db.collection("comments")
      .find({ postId: data.postId, approved: true })
      .sort({ createdAt: -1 })
      .toArray();
    return comments.map(toPlain);
  });

export const submitComment = createServerFn({ method: "POST" })
  .validator((d: unknown) => CommentSchema.parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    const result = await db.collection("comments").insertOne({
      ...data,
      approved: false,
      createdAt: new Date(),
    });
    return { id: String(result.insertedId) };
  });

export const approveComment = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string(), adminPassword: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.adminPassword !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("comments").updateOne({ _id: new ObjectId(data.id) }, { $set: { approved: true } });
    return { ok: true };
  });

export const deleteComment = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string(), adminPassword: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.adminPassword !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("comments").deleteOne({ _id: new ObjectId(data.id) });
    return { ok: true };
  });
