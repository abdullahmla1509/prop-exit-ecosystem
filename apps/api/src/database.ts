import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { createPool } from "mysql2/promise";

@Injectable()
export class Database implements OnModuleDestroy {
  readonly pool = createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3308),
    database: process.env.DB_NAME ?? "propexit",
    user: process.env.DB_USER ?? "propexit",
    password: process.env.DB_PASSWORD,
    connectionLimit: 8,
    charset: "utf8mb4",
    timezone: "Z",
    dateStrings: true,
  });

  async onModuleDestroy() {
    await this.pool.end();
  }
}
