import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app";

async function main() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix("v1");
  app.enableShutdownHooks();
  await app.listen(Number(process.env.PORT ?? 3000), "0.0.0.0");
}

void main().catch(error => {
  console.error(error instanceof Error ? error.message : "API failed to start.");
  process.exitCode = 1;
});
