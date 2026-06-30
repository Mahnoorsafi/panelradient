import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDb, seedIfEmpty, ObjectId } from "./mongodb.server";

const ProjectSchema = z.object({
  title: z.string().min(1),
  location: z.string(),
  area: z.string(),
  panels: z.number(),
  savings: z.string(),
  description: z.string(),
});

function toPlain(doc: any) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: String(_id), ...rest, createdAt: doc.createdAt?.toISOString?.() ?? "" };
}

export const getProjects = createServerFn({ method: "GET" }).handler(async () => {
  await seedIfEmpty();
  const db = await getDb();
  const projects = await db.collection("projects").find({}).sort({ createdAt: -1 }).toArray();
  return projects.map(toPlain);
});

export const createProject = createServerFn({ method: "POST" })
  .validator((d: unknown) => ProjectSchema.parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    const result = await db.collection("projects").insertOne({ ...data, createdAt: new Date() });
    return { id: String(result.insertedId) };
  });

export const updateProject = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string(), data: ProjectSchema }).parse(d))
  .handler(async ({ data: { id, data: update } }) => {
    const db = await getDb();
    await db.collection("projects").updateOne({ _id: new ObjectId(id) }, { $set: update });
    return { ok: true };
  });

export const deleteProject = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({ id: z.string() }).parse(d))
  .handler(async ({ data }) => {
    const db = await getDb();
    await db.collection("projects").deleteOne({ _id: new ObjectId(data.id) });
    return { ok: true };
  });
