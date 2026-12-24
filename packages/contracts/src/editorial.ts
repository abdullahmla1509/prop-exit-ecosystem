import { z } from "zod";
export const socialImageLimit = 5 * 1024 * 1024;
export const socialImagePath = /^\/editorial-images\/[a-f0-9]{32}\.jpg$/;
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
  .regex(/^(grace|notice|(?:article|guide)-[a-z0-9]{1,16})$/);
export const editorialCopy = z
  .strictObject({
    slug,
    title: plain(110),
    excerpt: plain(800),
    markdown: z
      .string()
      .max(60000)
      .refine((value) => !!value.trim(), "Paste a Markdown body")
      .optional(),
    seoTitle: plain(90).optional(),
    description: plain(200).optional(),
    author: z.literal("PropExit"),
    displayDate: z.iso.date().optional(),
    image: z
      .strictObject({
        url: z.union([https, z.string().regex(socialImagePath)]),
        alt: plain(120),
      })
      .optional(),
    sections: z
      .array(
        z.strictObject({
          anchor: slug,
          heading: plain(100),
          lines: z.array(plain(550)).min(1).max(8),
          list: z.boolean(),
        }),
      )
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
    related: z.array(editorialId).max(12),
    services: z
      .array(z.enum(["sale-resale", "purchase", "payment-plan", "settlement"]))
      .max(4)
      .optional(),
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
    if (v.markdown ? v.sections.length || v.sources.length : !v.sections.length)
      ctx.addIssue({
        code: "custom",
        path: ["markdown"],
        message: "Use one Markdown body with inline links or legacy sections.",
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
    services: fields.services,
    related: fields.related,
  }),
});
export type Summary = z.infer<typeof summary>;
export const publication = z.strictObject({
  detail: publicRecord.optional(),
  items: z.array(summary).max(40),
  total: z.number().int().nonnegative(),
  registry: z
    .array(publicRecord.pick({ path: true, modified: true }))
    .max(44000)
    .optional(),
  redirect: z
    .string()
    .regex(/^\/(guides|articles)\/[a-z0-9-]+$/)
    .optional(),
});
export const publicPath = (id: string, name: string) =>
  (kindOf(id) === "guides" ? "/guides/" : "/articles/") + name;
export const pageSize = 10;

export const kindOf = (id: string) =>
  id === "grace" || id.startsWith("guide-") ? "guides" : "articles";
export const section = z.enum(["guides", "articles"]);
export type Section = z.infer<typeof section>;
export const createSchema = z.strictObject({
  key: z.uuid(),
  copy: editorialCopy,
});
export const reservedPath = (path: string) =>
  /^\/(articles|guides)\/(create|new|edit|preview|page|feed|admin|api|search)$/.test(
    path,
  ) ||
  [
    "/guides/sale-resale-consultation-checklist",
    "/guides/property-purchase-consultation-checklist",
    "/guides/revise-developer-payment-plan",
    "/guides/developer-payment-notice-checklist",
  ].includes(path);
