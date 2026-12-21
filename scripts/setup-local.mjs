import { randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";

const secret = () => randomBytes(32).toString("hex");
const lines = [
  "DB_NAME=propexit", "DB_USER=propexit",
  "DB_PASSWORD=" + secret(), "DB_ROOT_PASSWORD=" + secret(),
  "STAFF_EMAIL=staff@propexit.local", "STAFF_PASSWORD=" + randomBytes(24).toString("hex"),
  "STAFF_JWT_SECRET=" + secret(), "STAFF_COOKIE_SECURE=false",
];
try {
  writeFileSync(".env", lines.join("\n") + "\n", { flag: "wx", mode: 0o600 });
  console.log("Created .env. Use STAFF_EMAIL and STAFF_PASSWORD to sign in locally.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.log("Using the existing .env.");
}
