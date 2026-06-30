import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDb, ObjectId } from "./mongodb.server";

const AuthSchema = z.object({ password: z.string() });

export const adminLogin = createServerFn({ method: "POST" })
  .validator((d: unknown) => AuthSchema.parse(d))
  .handler(async ({ data }) => {
    const ok = data.password === process.env.ADMIN_PASSWORD;
    return { ok };
  });

// Admin-only: get all posts
export const adminGetPosts = createServerFn({ method: "POST" })
  .validator((d: unknown) => AuthSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const posts = await db.collection("blog_posts").find({}).sort({ publishedAt: -1 }).toArray();
    return posts.map((p: any) => { const { _id, ...r } = p; return { id: String(_id), ...r }; });
  });

export const adminCreatePost = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), post: z.any() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const slug = data.post.slug || data.post.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const result = await db.collection("blog_posts").insertOne({ ...data.post, slug, createdAt: new Date() });
    return { id: String(result.insertedId) };
  });

export const adminUpdatePost = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string(), post: z.any() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("blog_posts").updateOne({ _id: new ObjectId(data.id) }, { $set: data.post });
    return { ok: true };
  });

export const adminDeletePost = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("blog_posts").deleteOne({ _id: new ObjectId(data.id) });
    return { ok: true };
  });

// Admin-only: projects
export const adminGetProjects = createServerFn({ method: "POST" })
  .validator((d: unknown) => AuthSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const projects = await db.collection("projects").find({}).sort({ createdAt: -1 }).toArray();
    return projects.map((p: any) => { const { _id, ...r } = p; return { id: String(_id), ...r, createdAt: p.createdAt?.toISOString?.() ?? "" }; });
  });

export const adminCreateProject = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), project: z.any() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const result = await db.collection("projects").insertOne({ ...data.project, createdAt: new Date() });
    return { id: String(result.insertedId) };
  });

export const adminUpdateProject = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string(), project: z.any() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("projects").updateOne({ _id: new ObjectId(data.id) }, { $set: data.project });
    return { ok: true };
  });

export const adminDeleteProject = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("projects").deleteOne({ _id: new ObjectId(data.id) });
    return { ok: true };
  });

// Admin-only: comments
export const adminGetComments = createServerFn({ method: "POST" })
  .validator((d: unknown) => AuthSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const comments = await db.collection("comments").find({}).sort({ createdAt: -1 }).toArray();
    return comments.map((c: any) => { const { _id, ...r } = c; return { id: String(_id), ...r, createdAt: c.createdAt?.toISOString?.() ?? "" }; });
  });

export const adminApproveComment = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("comments").updateOne({ _id: new ObjectId(data.id) }, { $set: { approved: true } });
    return { ok: true };
  });

export const adminDeleteComment = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("comments").deleteOne({ _id: new ObjectId(data.id) });
    return { ok: true };
  });

// Admin-only: contacts/quotes
export const adminGetContacts = createServerFn({ method: "POST" })
  .validator((d: unknown) => AuthSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    const contacts = await db.collection("contacts").find({}).sort({ createdAt: -1 }).toArray();
    return contacts.map((c: any) => { const { _id, ...r } = c; return { id: String(_id), ...r, createdAt: c.createdAt?.toISOString?.() ?? "" }; });
  });

export const adminUpdateContactStatus = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ password: z.string(), id: z.string(), status: z.string() }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");
    const db = await getDb();
    await db.collection("contacts").updateOne({ _id: new ObjectId(data.id) }, { $set: { status: data.status } });
    return { ok: true };
  });
