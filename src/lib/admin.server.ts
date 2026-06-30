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

export const adminSendEmail = createServerFn({ method: "POST" })
  .validator((d: unknown) => z.object({
    password: z.string(),
    contactId: z.string(),
    to: z.string(),
    toName: z.string(),
    subject: z.string(),
    message: z.string(),
  }).parse(d))
  .handler(async ({ data }) => {
    if (data.password !== process.env.ADMIN_PASSWORD) throw new Error("Unauthorized");

    const smtpUser = process.env.SMTP_USER;
    // Gmail app passwords are shown with spaces — strip them before use
    const smtpPass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpFrom = process.env.SMTP_FROM || smtpUser;

    if (!smtpUser || !smtpPass) {
      return { ok: false, error: "SMTP_USER or SMTP_PASS not set in .env — add your Gmail app password" };
    }

    // Build HTML body — each newline becomes a paragraph
    const htmlBody = data.message
      .split("\n")
      .map(line => line.trim() === ""
        ? `<tr><td style="height:12px;"></td></tr>`
        : `<tr><td style="font-size:15px;line-height:1.7;color:#c8c0b0;padding:0 0 4px;">${line}</td></tr>`)
      .join("");

    const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width"/></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Inter,'Helvetica Neue',Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:32px 16px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111710;border-radius:16px;overflow:hidden;">
      <tr><td style="background:#0d130b;padding:28px 40px;border-bottom:1px solid #2a3028;">
        <p style="margin:0;font-size:11px;letter-spacing:0.28em;text-transform:uppercase;color:#c7a76c;font-weight:600;">Panel Radiant</p>
        <p style="margin:3px 0 0;font-size:10px;letter-spacing:0.22em;text-transform:uppercase;color:#5a6b5a;">Invisible Climate</p>
      </td></tr>
      <tr><td style="padding:36px 40px;">
        <p style="margin:0 0 24px;font-size:13px;color:#9a8a6a;letter-spacing:0.12em;text-transform:uppercase;">Dear ${data.toName},</p>
        <table width="100%" cellpadding="0" cellspacing="0">${htmlBody}</table>
      </td></tr>
      <tr><td style="background:#0d130b;padding:24px 40px;border-top:1px solid #2a3028;">
        <p style="margin:0 0 3px;font-size:13px;font-weight:600;color:#c7a76c;">PanelRadient Team</p>
        <p style="margin:0;font-size:11px;color:#5a6b5a;line-height:1.9;">
          office@panouriradiantpa.ro &nbsp;·&nbsp; +40 744 956 730<br/>
          Str. Principatele Unite, Nr. 18, Oradea, Bihor, România
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;

    const { default: nodemailer } = await import("nodemailer");
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    try {
      await transporter.sendMail({
        from: `PanelRadient <${smtpFrom}>`,
        to: `${data.toName} <${data.to}>`,
        subject: data.subject,
        text: data.message,
        html,
      });
    } catch (err: any) {
      return { ok: false, error: err?.message ?? "SMTP error" };
    }

    // Save reply to MongoDB and mark quote as quoted
    const db = await getDb();
    await db.collection("contacts").updateOne(
      { _id: new ObjectId(data.contactId) },
      {
        $set: { status: "quoted" },
        $push: {
          replies: {
            subject: data.subject,
            message: data.message,
            sentAt: new Date().toISOString(),
          } as any,
        },
      }
    );

    return { ok: true };
  });
