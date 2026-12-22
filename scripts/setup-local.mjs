import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

const secret = () => randomBytes(32).toString("hex");
const lines = [
  "DB_NAME=propexit", "DB_USER=propexit",
  "DB_PASSWORD=" + secret(), "DB_ROOT_PASSWORD=" + secret(),
  "ADMIN_EMAIL=admin@propexit.local", "ADMIN_PASSWORD=" + randomBytes(24).toString("hex"),
  "ADMIN_FULL_NAME=PropExit Administrator",
  "STAFF_JWT_SECRET=" + secret(), "STAFF_COOKIE_SECURE=false",
];
try {
  writeFileSync(".env", lines.join("\n") + "\n", { flag: "wx", mode: 0o600 });
  console.log("Created .env. Use ADMIN_EMAIL and ADMIN_PASSWORD for the first local administrator.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  const fs = await import("node:fs");
  const current = fs.readFileSync(".env", "utf8");
  const missing = [];
  if (!/^ADMIN_EMAIL=/m.test(current)) missing.push("ADMIN_EMAIL=admin@propexit.local");
  if (!/^ADMIN_PASSWORD=/m.test(current)) missing.push("ADMIN_PASSWORD=" + randomBytes(24).toString("hex"));
  if (!/^ADMIN_FULL_NAME=/m.test(current)) missing.push("ADMIN_FULL_NAME=PropExit Administrator");
  if (missing.length) fs.appendFileSync(".env", "\n" + missing.join("\n") + "\n", { mode: 0o600 });
  console.log("Using the existing .env." + (missing.length ? " Added first-admin credentials." : ""));
}
