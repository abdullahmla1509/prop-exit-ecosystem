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
const contentKey = ({ slug, featured, service, related, ...copy }: Copy) =>
  JSON.stringify(copy);

// A later release permanently supersedes earlier versions, even after expiry.
const visible = `WITH released AS (
 SELECT item, MAX(version) AS latest, MAX(path=?) AS matchesPath
 FROM editorial_revisions WHERE cancelled=0 AND starts<=UTC_TIMESTAMP(3) GROUP BY item
)
SELECT r.item,r.path,r.copy,r.modified,h.matchesPath FROM released h
JOIN editorial_revisions r ON r.item=h.item AND r.version=h.latest
WHERE r.ends IS NULL OR r.ends>UTC_TIMESTAMP(3)
ORDER BY r.starts DESC,r.item LIMIT 22`;

@Controller("editorial")
export class EditorialController {
  constructor(private readonly db: Database) {}
  @Get("public")
  @Header("Cache-Control", "private, no-store")
  async publicRead(
    @Res({ passthrough: true }) response: import("express").Response,
    @Query("path") path?: string,
  ) {
    try {
      const [rows] = await this.db.pool.execute<RowDataPacket[]>(
        { sql: visible, timeout: 2500 },
        [path || ""],
      );
      const target = rows.find((r) => r.matchesPath);
      if (path && !target) throw new NotFoundException();
      const items = rows.map((r) => {
        const copy = decode(r.copy);
        copy.related = copy.related.filter((id) =>
          rows.some((other) => other.item === id),
        );
        if (publicPath(r.item, copy.slug) !== r.path)
          throw Error("Invalid public path");
        return {
          id: r.item,
          path: r.path,
          copy,
          modified: r.modified ? iso(r.modified) : undefined,
        };
      });
      return publication.parse({
        items,
        detail: items.find((item) => item.path === path),
        redirect: target && target.path !== path ? target.path : undefined,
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

  @Get(":id")
  @UseGuards(StaffGuard)
  @Header("Cache-Control", "private, no-store")
  @Header("X-Robots-Tag", "noindex")
  async preview(@Req() req: StaffRequest, @Param("id") key: string) {
    await this.authorize(req);
    const id = parseId(key);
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

  @Post(":id")
  @UseGuards(StaffGuard)
  @Header("Cache-Control", "private, no-store")
  async write(
    @Req() req: StaffRequest,
    @Param("id") key: string,
    @Body() body: unknown,
  ) {
    const actor = await this.authorize(req);
    const id = parseId(key);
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
      if (!row || row.version !== version)
        throw new ConflictException("Version changed. Reload before editing.");
      const [[clock]] = await conn.query<RowDataPacket[]>(
        "SELECT UTC_TIMESTAMP(3) AS stamp",
      );
      const now: string = clock.stamp;
      if (action !== "withdraw") {
        if (!copy || copy.related.includes(id))
          throw new BadRequestException("Provide a draft without self-links.");
        const path = publicPath(id, copy.slug);
        if (
          [
            "/guides/sale-resale-consultation-checklist",
            "/guides/property-purchase-consultation-checklist",
            "/guides/revise-developer-payment-plan",
            "/guides/developer-payment-notice-checklist",
          ].includes(path)
        )
          throw new ConflictException("Reserved guide path");
        await conn.execute(
          "INSERT INTO editorial_paths(path,owner) VALUES(?,?) ON DUPLICATE KEY UPDATE path=VALUES(path)",
          [path, id],
        );
        const [[alias]] = await conn.execute<RowDataPacket[]>(
          "SELECT owner FROM editorial_paths WHERE path=?",
          [path],
        );
        if (alias.owner !== id)
          throw new ConflictException("Path already reserved");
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
          if (id !== "grace") copy.displayDate ??= day;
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
