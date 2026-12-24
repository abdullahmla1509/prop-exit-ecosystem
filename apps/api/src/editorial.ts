import { socialJpeg } from "./social-image";
import { socialImagePath } from "@propexit/contracts";
import { StreamableFile } from "@nestjs/common";
import { randomBytes } from "node:crypto";
import {
  kindOf,
  section,
  createSchema,
  serviceIds,
  pageSize,
  reservedPath,
} from "@propexit/contracts";
import { asMarkdown, renderBody } from "@propexit/contracts/dist/markdown";
import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  ForbiddenException,
  Get,
  Header,
  HttpException,
  NotFoundException,
  Param,
  Post,
  Query,
  Req,
  Res,
  ServiceUnavailableException,
  UseGuards,
} from "@nestjs/common";
import type { RowDataPacket } from "mysql2";
import {
  changeSchema,
  editorialCopy,
  editorialId,
  publicPath,
  publication,
  type Copy,
} from "@propexit/contracts";
import { Database } from "./database";
import { StaffGuard, type StaffRequest } from "./staff";

const decode = (value: unknown) =>
  editorialCopy.parse(typeof value === "string" ? JSON.parse(value) : value);
const iso = (s: string) => s.replace(" ", "T") + "Z";
function dubai(value: string) {
  if (value.endsWith("Z"))
    throw new BadRequestException("Enter Dubai local time");
  return new Date(value + "+04:00")
    .toISOString()
    .slice(0, 23)
    .replace("T", " ");
}
const parseId = (value: string) => {
  const id = editorialId.safeParse(value);
  if (!id.success) throw new NotFoundException();
  return id.data;
};
// A format-only conversion or placement change does not update dateModified.
const contentKey = (c: Copy) =>
  JSON.stringify([c.title, c.excerpt, c.author, asMarkdown(c), c.image]);

// All public surfaces resolve the same effective revision, including expiry.
const visible = `WITH effective AS (
 SELECT item,MAX(version) AS latest FROM editorial_revisions
 WHERE cancelled=0 AND starts<=UTC_TIMESTAMP(3) GROUP BY item
), live AS (
 SELECT r.item,r.path,r.copy,r.modified,r.starts,i.kind
 FROM effective e JOIN editorial_revisions r ON r.item=e.item AND r.version=e.latest
 JOIN editorial_items i ON i.id=r.item
 WHERE r.ends IS NULL OR r.ends>UTC_TIMESTAMP(3)
)`;
const summary =
  "JSON_REMOVE(l.copy,'$.markdown','$.sections','$.sources','$.image','$.author','$.seoTitle','$.description')";
const fromJson = (v: unknown) => (typeof v === "string" ? JSON.parse(v) : v);
function pageIndex(p: string) {
  if (!/^[1-9]\d{0,5}$/.test(p)) throw new NotFoundException();
  return Number(p);
}
function typed(key: string, kind?: string) {
  const id = parseId(key);
  if (kind !== undefined && kind !== kindOf(id)) throw new NotFoundException();
  return id;
}
@Controller("editorial")
export class EditorialController {
  constructor(private readonly db: Database) {}
  @Get("public")
  @Header("Cache-Control", "private, no-store")
  async publicRead(
    @Res({ passthrough: true }) response: import("express").Response,
    @Query("path") path?: string,
    @Query("view") view = "articles",
    @Query("page") p = "1",
  ) {
    try {
      const page = pageIndex(p);
      const query = async (sql: string, params: string[] = []) => {
        const [rows] = await this.db.pool.execute<RowDataPacket[]>(
          { sql: visible + sql, timeout: 2500 },
          params,
        );
        return rows;
      };
      if (view === "sitemap") {
        const rows = await query(
          " SELECT path,modified FROM live ORDER BY path LIMIT 44001",
        );
        return publication.parse({
          items: [],
          total: rows.length,
          registry: rows.map((r) => ({
            path: r.path,
            modified: r.modified ? iso(r.modified) : undefined,
          })),
        });
      }
      let rows: RowDataPacket[];
      if (path) {
        rows = await query(
          `, target AS (
 SELECT * FROM live WHERE item IN (SELECT item FROM editorial_revisions WHERE path=? AND cancelled=0 AND starts<=UTC_TIMESTAMP(3))
 )
 SELECT l.item,l.path,l.modified,l.item=t.item AS selected,
 IF(l.item=t.item,l.copy,${summary}) AS payload
 FROM target t JOIN live l ON l.item=t.item
 OR JSON_CONTAINS(l.copy,JSON_QUOTE(t.item),'$.related')
 OR JSON_CONTAINS(t.copy,JSON_QUOTE(l.item),'$.related')
 ORDER BY selected DESC,l.starts DESC,l.item LIMIT 41`,
          [path],
        );
        if (!rows.length) throw new NotFoundException();
        if (rows[0].path !== path)
          return publication.parse({
            items: [],
            total: 0,
            redirect: rows[0].path,
          });
      } else {
        const directory = section.safeParse(view).success;
        const featured = view === "featured";
        const service = serviceIds.find((id) => id === view && id !== "unsure");
        if (!directory && !featured && !service) throw new NotFoundException();
        const condition = directory
          ? "l.kind=?"
          : featured
            ? "JSON_VALUE(l.copy,'$.featured')=1"
            : service === "grace-period"
              ? "JSON_VALUE(l.copy,'$.service')=1"
              : "JSON_CONTAINS(l.copy,JSON_QUOTE(?),'$.services')";
        const limit = directory ? pageSize : featured ? 3 : 12;
        rows = await query(
          ` SELECT l.item,l.path,l.modified,${summary} AS payload,COUNT(*) OVER() AS total
 FROM live l WHERE ${condition} ORDER BY l.starts DESC,l.item LIMIT ${limit} OFFSET ${(page - 1) * limit}`,
          directory || (service && service !== "grace-period") ? [view] : [],
        );
        if (page > 1 && !rows.length) throw new NotFoundException();
      }
      const entries = rows.map((r) => {
        const copy = fromJson(r.payload);
        if (publicPath(r.item, copy.slug) !== r.path)
          throw Error("Path mismatch");
        copy.related = copy.related.filter((id: string) =>
          rows.some((other) => other.item === id),
        );
        return {
          id: r.item,
          path: r.path,
          copy,
          modified: r.modified ? iso(r.modified) : undefined,
        };
      });
      return publication.parse({
        items: path ? entries.slice(1) : entries,
        detail: path ? entries[0] : undefined,
        total: Number(rows[0]?.total ?? entries.length),
      });
    } catch (e) {
      if (e instanceof HttpException) throw e;
      response.setHeader("Retry-After", "60");
      throw new ServiceUnavailableException();
    }
  }
  private async authorize(req: StaffRequest) {
    const actor = req.staff.accountId;
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT account_id FROM editorial_editors WHERE account_id=?",
      [actor],
    );
    if (!rows.length) throw new ForbiddenException();
    return actor;
  }

  @Post("images/upload")
  @UseGuards(StaffGuard)
  async uploadImage(@Req() req: StaffRequest) {
    const actor = await this.authorize(req);
    if (!req.is("application/octet-stream"))
      throw new BadRequestException("Choose an image file.");
    const jpeg = await socialJpeg(req);
    const name = randomBytes(16).toString("hex") + ".jpg";
    await this.db.pool.execute(
      "INSERT INTO editorial_images(name,uploaded_by,uploaded_at,jpeg) VALUES(?,?,UTC_TIMESTAMP(3),?)",
      [name, actor, jpeg],
    );
    return { url: "/editorial-images/" + name };
  }
  @Get("preview-images/:name")
  @UseGuards(StaffGuard)
  async previewImage(@Req() req: StaffRequest, @Param("name") name: string) {
    await this.authorize(req);
    return this.image(name, true);
  }
  @Get("images/:name")
  async publicImage(@Param("name") name: string) {
    return this.image(name, false);
  }
  private async image(name: string, preview: boolean) {
    const path = "/editorial-images/" + name;
    if (!socialImagePath.test(path)) throw new NotFoundException();
    const sql = preview
      ? "SELECT jpeg FROM editorial_images WHERE name=?"
      : visible +
        " SELECT jpeg FROM editorial_images WHERE name=? AND EXISTS(SELECT 1 FROM live WHERE JSON_VALUE(copy,'$.image.url')=?)";
    const [[row]] = await this.db.pool.execute<RowDataPacket[]>(
      { sql, timeout: 2500 },
      preview ? [name] : [name, path],
    );
    if (!row) throw new NotFoundException();
    return new StreamableFile(row.jpeg, { type: "image/jpeg" });
  }
  @Get("access/check")
  @UseGuards(StaffGuard)
  async access(@Req() req: StaffRequest) {
    await this.authorize(req);
    return { editor: true };
  }

  @Get("section/:kind")
  @UseGuards(StaffGuard)
  async list(
    @Req() req: StaffRequest,
    @Param("kind") kind: string,
    @Query("page") p = "1",
    @Query("q") search = "",
  ) {
    await this.authorize(req);
    if (
      !section.safeParse(kind).success ||
      typeof search !== "string" ||
      search.length > 110
    )
      throw new BadRequestException();
    const page = pageIndex(p);
    const [rows] = await this.db.pool.execute<RowDataPacket[]>(
      `SELECT i.id,JSON_VALUE(i.draft,'$.title') AS title,JSON_VALUE(i.draft,'$.slug') AS slug, r.path AS currentPath,
 CASE WHEN r.version IS NULL THEN 'Draft' WHEN r.ends IS NULL OR r.ends>UTC_TIMESTAMP(3) THEN 'Published'
 ELSE 'Offline' END AS status,
 EXISTS(SELECT 1 FROM editorial_revisions WHERE item=i.id AND cancelled=0 AND starts>UTC_TIMESTAMP(3)) AS scheduled,
 (SELECT operation FROM editorial_audit WHERE item=i.id ORDER BY version DESC LIMIT 1) AS lastAction
 FROM editorial_items i LEFT JOIN editorial_revisions r ON r.item=i.id AND r.version=(
 SELECT MAX(version) FROM editorial_revisions WHERE item=i.id AND cancelled=0 AND starts<=UTC_TIMESTAMP(3))
 WHERE i.kind=? AND LOCATE(LOWER(?),LOWER(JSON_VALUE(i.draft,'$.title')))>0 ORDER BY i.id LIMIT 21 OFFSET ${(page - 1) * 20}`,
      [kind, search],
    );
    return { items: rows.slice(0, 20), more: rows.length > 20 };
  }
  private async validateCopy(
    conn: import("mysql2/promise").PoolConnection,
    id: string,
    copy: Copy,
  ) {
    if (copy.displayDate && kindOf(id) !== "articles")
      throw new BadRequestException(
        "displayDate: Only articles have a displayed publication date.",
      );
    if (copy.image && socialImagePath.test(copy.image.url)) {
      const [[found]] = await conn.execute<RowDataPacket[]>(
        "SELECT name FROM editorial_images WHERE name=?",
        [copy.image.url.slice("/editorial-images/".length)],
      );
      if (!found)
        throw new BadRequestException("image: Choose an uploaded image.");
    }
    if (copy.markdown) {
      try {
        renderBody(copy.markdown);
      } catch (e) {
        throw new BadRequestException(
          "markdown: " + (e instanceof Error ? e.message : "Invalid body"),
        );
      }
    } else if (!["grace", "notice"].includes(id))
      throw new BadRequestException("markdown: Paste a body.");
    if (copy.related.length) {
      const [matches] = await conn.query<RowDataPacket[]>(
        "SELECT id FROM editorial_items WHERE id IN (?) AND id<>?",
        [copy.related, id],
      );
      if (matches.length !== copy.related.length)
        throw new BadRequestException(
          "related: Choose distinct existing records.",
        );
    }
    const path = publicPath(id, copy.slug);
    if (reservedPath(path))
      throw new ConflictException("slug: This public path is reserved.");
    await conn.execute(
      "INSERT INTO editorial_paths(path,owner) VALUES(?,?) ON DUPLICATE KEY UPDATE path=VALUES(path)",
      [path, id],
    );
    const [[alias]] = await conn.execute<RowDataPacket[]>(
      "SELECT owner FROM editorial_paths WHERE path=?",
      [path],
    );
    if (alias.owner !== id)
      throw new ConflictException(
        "slug: That address is reserved by another record.",
      );
  }
  @Post("section/:kind")
  @UseGuards(StaffGuard)
  async create(
    @Req() req: StaffRequest,
    @Param("kind") kind: string,
    @Body() body: unknown,
  ) {
    const actor = await this.authorize(req);
    const parsed = createSchema.safeParse(body);
    if (!section.safeParse(kind).success || !parsed.success)
      throw new BadRequestException(
        parsed.success
          ? "Invalid section"
          : parsed.error.issues
              .map((i) => i.path.join(".") + ": " + i.message)
              .join(", "),
      );
    const { key, copy } = parsed.data;
    if (!copy.markdown)
      throw new BadRequestException("markdown: Paste a Markdown body.");
    const id = kind.slice(0, -1) + "-" + randomBytes(8).toString("hex");
    const conn = await this.db.pool.getConnection();
    try {
      await conn.beginTransaction();
      const json = JSON.stringify(copy);
      await conn.execute(
        "INSERT INTO editorial_items(id,draft,creation_key) VALUES(?,?,?) ON DUPLICATE KEY UPDATE id=id",
        [id, json, key],
      );
      const [[saved]] = await conn.execute<RowDataPacket[]>(
        "SELECT id FROM editorial_items WHERE creation_key=? FOR UPDATE",
        [key],
      );
      if (saved?.id === id) {
        await this.validateCopy(conn, id, copy);
        await conn.execute(
          "INSERT INTO editorial_audit(item,version,actor,operation,recorded,payload) VALUES(?,0,?,'create',UTC_TIMESTAMP(3),?)",
          [id, actor, json],
        );
      } else {
        const [[original]] = await conn.execute<RowDataPacket[]>(
          "SELECT actor,payload FROM editorial_audit WHERE item=? AND version=0",
          [saved?.id ?? ""],
        );
        if (
          !original ||
          original.actor !== actor ||
          kindOf(saved.id) !== kind ||
          JSON.stringify(decode(original.payload)) !== json
        )
          throw new ConflictException(
            "This form was submitted already. Reopen the saved draft.",
          );
      }
      await conn.commit();
      return { id: saved.id };
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }
  @Get([":id", "section/:kind/:id"])
  @UseGuards(StaffGuard)
  @Header("Cache-Control", "private, no-store")
  @Header("X-Robots-Tag", "noindex")
  async preview(
    @Req() req: StaffRequest,
    @Param("kind") kind: string,
    @Param("id") key: string,
  ) {
    await this.authorize(req);
    const id = typed(key, kind);
    const [[item]] = await this.db.pool.execute<RowDataPacket[]>(
      `SELECT version,draft,
 (SELECT MIN(starts) FROM editorial_revisions WHERE item=? AND cancelled=0 AND starts<=UTC_TIMESTAMP(3)) AS firstRelease
 FROM editorial_items WHERE id=?`,
      [id, id],
    );
    if (!item) throw new NotFoundException();
    const [history] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT operation,actor,recorded,version FROM editorial_audit WHERE item=? ORDER BY version DESC LIMIT 20",
      [id],
    );
    const [releases] = await this.db.pool.execute<RowDataPacket[]>(
      "SELECT path,starts,ends FROM editorial_revisions WHERE item=? AND cancelled=0 ORDER BY version DESC LIMIT 2",
      [id],
    );
    return {
      version: item.version,
      copy: decode(item.draft),
      firstRelease: item.firstRelease,
      history,
      releases,
    };
  }

  @Post([":id", "section/:kind/:id"])
  @UseGuards(StaffGuard)
  @Header("Cache-Control", "private, no-store")
  async write(
    @Req() req: StaffRequest,
    @Param("kind") kind: string,
    @Param("id") key: string,
    @Body() body: unknown,
  ) {
    const actor = await this.authorize(req);
    const id = typed(key, kind);
    const parsed = changeSchema.safeParse(body);
    if (!parsed.success)
      throw new BadRequestException(
        parsed.error.issues
          .map((i) => i.path.join(".") + " " + i.message)
          .join(", "),
      );
    const { action, version, copy, start, end, approved } = parsed.data;
    const next = version + 1;
    const conn = await this.db.pool.getConnection();
    try {
      await conn.beginTransaction();
      const [[row]] = await conn.execute<RowDataPacket[]>(
        "SELECT version,draft FROM editorial_items WHERE id=? FOR UPDATE",
        [id],
      );
      if (!row) throw new NotFoundException();
      if (row.version !== version)
        throw new ConflictException("Version changed. Reload before editing.");
      const [[clock]] = await conn.query<RowDataPacket[]>(
        "SELECT UTC_TIMESTAMP(3) AS stamp",
      );
      const now: string = clock.stamp;
      if (action !== "withdraw") {
        if (!copy || copy.related.includes(id))
          throw new BadRequestException("Provide a draft without self-links.");
        await this.validateCopy(conn, id, copy);
      }
      if (action !== "save") {
        if (!approved)
          throw new BadRequestException("Confirm the release or withdrawal");
        await conn.execute(
          "UPDATE editorial_revisions SET cancelled=1 WHERE item=? AND starts>? AND cancelled=0",
          [id, now],
        );
        if (action === "withdraw") {
          await conn.execute(
            "UPDATE editorial_revisions SET ends=? WHERE item=? AND starts<=? AND (ends IS NULL OR ends>?) AND cancelled=0",
            [now, id, now, now],
          );
        } else if (copy) {
          const when = action === "schedule" && start ? dubai(start) : now;
          const until = end ? dubai(end) : null;
          if (
            (action === "schedule" && when <= now) ||
            (until && until <= when)
          )
            throw new BadRequestException(
              "Schedule in the future and expire after release.",
            );
          const day = new Date(Date.parse(iso(when)) + 14400000)
            .toISOString()
            .slice(0, 10);
          if (kindOf(id) === "articles") copy.displayDate ??= day;
          if (copy.displayDate && copy.displayDate > day)
            throw new BadRequestException(
              "Displayed date must be on or before release.",
            );
          const [[previous]] = await conn.execute<RowDataPacket[]>(
            "SELECT copy,modified FROM editorial_revisions WHERE item=? AND cancelled=0 ORDER BY version DESC LIMIT 1",
            [id],
          );
          const modified =
            previous && contentKey(decode(previous.copy)) !== contentKey(copy)
              ? when
              : (previous?.modified ?? null);
          await conn.execute(
            "INSERT INTO editorial_revisions(item,version,path,copy,starts,ends,modified) VALUES(?,?,?,?,?,?,?)",
            [
              id,
              next,
              publicPath(id, copy.slug),
              JSON.stringify(copy),
              when,
              until,
              modified,
            ],
          );
        }
      }
      await conn.execute(
        "UPDATE editorial_items SET version=?, draft=? WHERE id=?",
        [
          next,
          action === "withdraw"
            ? JSON.stringify(decode(row.draft))
            : JSON.stringify(copy),
          id,
        ],
      );
      await conn.execute(
        "INSERT INTO editorial_audit(item,version,actor,operation,recorded,payload) VALUES(?,?,?,?,?,?)",
        [id, next, actor, action, now, JSON.stringify(parsed.data)],
      );
      await conn.commit();
      console.info(
        "Editorial commit visible on next uncached read",
        id,
        next,
        action,
      );
      return { version: next };
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }
}
