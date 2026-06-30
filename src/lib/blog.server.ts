import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDb, seedIfEmpty, ObjectId } from "./mongodb.server";

const PostSchema = z.object({
  title: z.string().min(1),
  slug: z.string().optional(),
  excerpt: z.string(),
  body: z.string(),
  author: z.string(),
  category: z.string(),
  publishedAt: z.string(),
  featured: z.boolean().default(false),
  imageUrl: z.string().optional(),
  videoUrl: z.string().optional(),
});

function toPlain(doc: any) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: String(_id), ...rest };
}

export const getPosts = createServerFn({ method: "GET" }).handler(async () => {
  await seedIfEmpty();
  const db = await getDb();
  const posts = await db.collection("blog_posts").find({}).sort({ publishedAt: -1 }).toArray();
  return posts.map(toPlain);
});

export const createPost = createServerFn({ method: "POST" })
  .validator((d: unknown) => PostSchema.parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const result = await db.collection("blog_posts").insertOne({ ...data, slug, createdAt: new Date() });
    return { id: String(result.insertedId) };
  });

export const updatePost = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string(), data: PostSchema }).parse(d))
  .handler(async ({ data: { id, data: update } }) => {
    const db = await getDb();
    await db.collection("blog_posts").updateOne({ _id: new ObjectId(id) }, { $set: update });
    return { ok: true };
  });

export const deletePost = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    await db.collection("blog_posts").deleteOne({ _id: new ObjectId(data.id) });
    return { ok: true };
  });
