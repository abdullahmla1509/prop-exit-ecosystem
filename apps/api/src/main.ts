import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app";

async function main() {
  const app = await NestFactory.create(AppModule);
  app.use(["/v1/admin","/v1/staff","/v1/cases"], (_req:unknown,res:import("express").Response,next:()=>void)=>{
    res.setHeader("Cache-Control","private, no-store")
    res.setHeader("X-Robots-Tag","noindex")
    next()
  })
  const parseEditorial = require("express").json({ limit: "512kb" });
  app.use(
    "/v1/editorial",
    (req: unknown, res: import("express").Response, next: () => void) => {
      res.setHeader("Cache-Control", "private, no-store");
      parseEditorial(req, res, next);
    },
  );
  app.setGlobalPrefix("v1");
  app.enableShutdownHooks();
  await app.listen(
    Number(process.env.PORT ?? 3000),
    process.env.API_BIND_HOST ?? "0.0.0.0",
  );
}

void main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : "API failed to start.",
  );
  process.exitCode = 1;
});
