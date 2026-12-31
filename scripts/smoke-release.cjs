const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { randomBytes } = require("node:crypto");
const { once } = require("node:events");
const { cpSync, mkdtempSync, readdirSync, rmSync } = require("node:fs");
const { createRequire } = require("node:module");
const { createServer } = require("node:net");
const { tmpdir } = require("node:os");
const { join, sep } = require("node:path");
const { setTimeout: sleep } = require("node:timers/promises");

const host = "127.0.0.1";
async function check(source, entry, route, verify) {
  const dir = mkdtempSync(join(tmpdir(), "propexit-"));
  let child;
  try {
    cpSync(source, dir, { recursive: true, verbatimSymlinks: true });
    for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      assert(!file.isSymbolicLink(), "Unexpected link: " + join(file.parentPath, file.name));
    }
    if (entry === "main.js") {
      const local = createRequire(join(dir, entry));
      for (const name of ["@propexit/contracts", "sharp"]) {
        assert(local.resolve(name).startsWith(dir + sep));
      }
    }
    const socket = createServer().listen(0, host);
    await once(socket, "listening");
    const port = socket.address().port;
    socket.close();
    await once(socket, "close");
    const origin = "http://" + host + ":" + port;
    child = spawn(process.execPath, ["--no-global-search-paths", entry], {
      cwd: dir, stdio: ["ignore", "ignore", "inherit"],
      env: {
        ...process.env, NODE_PATH: "", NODE_OPTIONS: "", NODE_ENV: "production",
        HOSTNAME: host, API_BIND_HOST: host, PORT: String(port),
        API_INTERNAL_URL: "http://127.0.0.1:65534/v1",
        STAFF_JWT_SECRET: randomBytes(48).toString("hex"),
      },
    });
    for (let i = 0; i < 100 && child.exitCode === null; i++) {
      await sleep(150);
      const response = await fetch(origin + route, { redirect: "manual", signal: AbortSignal.timeout(10000) })
        .catch(error => {
          if (error.cause?.code !== "ECONNREFUSED") throw error;
        });
      if (!response) continue;
      assert.equal(response.status, 200, route + " returned " + response.status);
      await verify(response, origin);
      console.log(entry, route, "200 OK");
      return;
    }
    throw Error(entry + " failed to start");
  } finally {
    if (child && child.exitCode === null && child.kill()) await once(child, "exit");
    rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
  }
}

async function smoke() {
  await check("apps/web/.next/standalone", "apps/web/server.js", "/", async (response, origin) => {
    const html = await response.text();
    assert.match(html, /<h1\b/i);
    const css = new Set(Array.from(html.matchAll(/href="(\/_next\/static\/[^"]+\.css[^"]*)"/g), m => m[1]));
    assert(css.size > 0);
    for (const path of [...css, "/propexit-brand.webp"]) {
      const asset = await fetch(origin + path, { redirect: "manual" });
      assert.equal(asset.status, 200);
      assert(asset.headers.get("content-type").startsWith(css.has(path) ? "text/css" : "image/webp"));
      const bytes = (await asset.arrayBuffer()).byteLength;
      assert(bytes > 0);
      console.log(path, bytes, "bytes");
    }
  });
  await check("apps/api/dist", "main.js", "/v1/health", async response => {
    assert.deepEqual(await response.json(), { status: "ok" });
  });
}
smoke().catch(error => { console.error(error); process.exitCode = 1; });
