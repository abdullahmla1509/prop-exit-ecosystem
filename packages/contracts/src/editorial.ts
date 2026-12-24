import { z } from "zod";
const plain = (n: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(n)
    .regex(/^[^<>\x00-\x1f]+$/, "Use plain text without markup");
const slug = plain(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const https = z
  .string()
  .max(500)
  .regex(/^https:\/\/[^\s\\]+$/)
  .url()
  .refine((s) => {
    try {
      const u = new URL(s);
      return !u.username && !u.password;
    } catch {
      return false;
    }
  }, "Use an absolute HTTPS address without credentials");
export const editorialId = z
  .string()
  .regex(/^(grace|notice|article-[a-z0-9]{1,16})$/);
export const editorialCopy = z
  .strictObject({
    slug,
    title: plain(110),
    excerpt: plain(300),
    seoTitle: plain(90).optional(),
    description: plain(200).optional(),
    author: z.literal("PropExit"),
    displayDate: z.iso.date().optional(),
    image: z.strictObject({ url: https, alt: plain(120) }).optional(),
    sections: z
      .array(
        z.strictObject({
          anchor: slug,
          heading: plain(100),
          lines: z.array(plain(550)).min(1).max(8),
          list: z.boolean(),
        }),
      )
      .min(1)
      .max(6),
    sources: z
      .array(
        z.strictObject({
          label: plain(130),
          url: https,
          publisher: plain(100),
          type: z.enum(["official", "external"]),
          anchor: slug.optional(),
        }),
      )
      .max(8),
    featured: z.boolean(),
    service: z.boolean(),
    related: z.array(editorialId).max(1),
  })
  .superRefine((v, ctx) => {
    const ids = new Set(v.sections.map((s) => s.anchor));
    if (
      ids.size !== v.sections.length ||
      ids.has("main") ||
      v.sources.some((s) => s.anchor && !ids.has(s.anchor))
    )
      ctx.addIssue({
        code: "custom",
        message:
          "Use unique section IDs and attach each reference to an existing section",
      });
    if (new TextEncoder().encode(JSON.stringify(v)).length > 4200)
      ctx.addIssue({
        code: "custom",
        message: "Pilot copy exceeds 4200 bytes including fields",
      });
  });
export type Copy = z.infer<typeof editorialCopy>;
export const changeSchema = z.strictObject({
  version: z.number().int().nonnegative(),
  action: z.enum(["save", "publish", "schedule", "withdraw"]),
  copy: editorialCopy.optional(),
  start: z.iso.datetime({ local: true }).optional(),
  end: z.iso.datetime({ local: true }).optional(),
  approved: z.boolean().optional(),
});
export const publicRecord = z.strictObject({
  id: editorialId,
  copy: editorialCopy,
  path: z.string().regex(/^\/(guides|articles)\/[a-z0-9-]+$/),
  modified: z.iso.datetime().optional(),
});
export type PublicRecord = z.infer<typeof publicRecord>;
// Directory and reverse-link reads never carry other pages' bodies or sources.
const fields = editorialCopy.shape;
const summary = publicRecord.extend({
  copy: z.object({
    slug: fields.slug,
    title: fields.title,
    excerpt: fields.excerpt,
    displayDate: fields.displayDate,
    featured: fields.featured,
    service: fields.service,
    related: fields.related,
  }),
});
export type Summary = z.infer<typeof summary>;
export const publication = z.strictObject({
  detail: publicRecord.optional(),
  items: z.array(summary).max(21),
  redirect: z
    .string()
    .regex(/^\/(guides|articles)\/[a-z0-9-]+$/)
    .optional(),
});
export const publicPath = (id: string, name: string) =>
  (id === "grace" ? "/guides/" : "/articles/") + name;
export const pageSize = 10;
