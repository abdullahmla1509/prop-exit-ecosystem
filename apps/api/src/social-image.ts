import sharp from "sharp";
import { BadRequestException, PayloadTooLargeException } from "@nestjs/common";
import { socialImageLimit } from "@propexit/contracts";

export async function socialJpeg(input: AsyncIterable<Buffer>) {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const part of input) {
    size += part.length;
    if (size > socialImageLimit)
      throw new PayloadTooLargeException("Choose an image up to 5 MB.");
    chunks.push(part);
  }
  try {
    const image = sharp(Buffer.concat(chunks), {
      limitInputPixels: 25000000,
      failOn: "warning",
    });
    const meta = await image.metadata();
    if (
      !["jpeg", "png", "webp"].includes(meta.format) ||
      (meta.pages ?? 1) !== 1
    )
      throw Error();
    // Re-encode only decoded pixels. Strip original metadata and location data.
    return await image
      .rotate()
      .resize(1200, 630, { fit: "contain", background: "#ffffff" })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 88 })
      .toBuffer();
  } catch {
    throw new BadRequestException(
      "Choose a valid, still JPEG, PNG or WebP image up to 25 megapixels.",
    );
  }
}
