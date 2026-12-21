import { BadRequestException } from "@nestjs/common";
import type { ZodType } from "zod";

export function validate<T>(schema: ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  throw new BadRequestException({
    message: "Check the information you entered.",
    fields: Object.fromEntries(result.error.issues.map(issue => [issue.path.join("."), issue.message])),
  });
}
