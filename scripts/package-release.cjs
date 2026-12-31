const { execFileSync } = require("node:child_process");
const { accessSync, cpSync, rmSync } = require("node:fs");
const { join, relative, sep, basename } = require("node:path");

process.chdir(join(__dirname, ".."));

function packageApi() {
  const out = "apps/api/dist";
  accessSync(join(out, "main.js"));
  const modules = join(out, "node_modules");
  // Use npm's installed production graph, including platform-specific binaries.
  const paths = execFileSync(process.execPath, [
    process.env.npm_execpath, "ls", "--parseable", "--all", "--omit=dev",
    "-w", "@propexit/api", "-w", "@propexit/contracts",
  ], { encoding: "utf8" }).trim().split(/\r?\n/);
  rmSync(modules, { recursive: true, force: true });
  for (const source of paths) {
    const path = relative(process.cwd(), source).split(sep).join("/");
    if (["", "node_modules/@propexit/api", "node_modules/@propexit/contracts"].includes(path)) continue;
    // Preserve nested versions. Fail on unexpected workspace layouts.
    if (!path.startsWith("node_modules/")) throw Error("Unexpected dependency: " + path);
    cpSync(source, join(out, path), {
      recursive: true, dereference: true,
      filter: file => basename(file) !== "node_modules",
    });
  }
  const contracts = join(modules, "@propexit/contracts");
  for (const file of ["package.json", "dist"]) {
    cpSync(join("packages/contracts", file), join(contracts, file), { recursive: true });
  }
  accessSync(join(contracts, "dist/index.js"));
}

function packageWeb() {
  const out = "apps/web/.next/standalone/apps/web";
  accessSync(join(out, "server.js"));
  for (const folder of ["public", ".next/static"]) {
    cpSync(join("apps/web", folder), join(out, folder), { recursive: true });
  }
}

if (process.argv[2] === "api") packageApi();
else if (process.argv[2] === "web") packageWeb();
else throw Error("Expected api or web");
